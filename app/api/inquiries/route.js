import { NextResponse, after } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { createRateLimiter } from "@/lib/email-check/rate-limit"
import { botReason, validateInquiry } from "@/lib/intake/validate"
import { deliverInquiry, emailConfig } from "@/lib/intake/email"

// POST /api/inquiries: the studio intake (/start-a-project, kind "project")
// and the short form on /urgent (kind "urgent"). Studio plan 5.2.
//
// Environment variables:
//   RESEND_API_KEY             Resend API key. Unset in development: both
//                              emails are written to the server console and
//                              count as sent. Unset in production: the email
//                              counts as failed, so the database must take
//                              the inquiry.
//   INQUIRY_TO_EMAIL           Where Hunter's notification goes. Defaults to
//                              CONTACT.email in lib/content/studio.js.
//   INQUIRY_FROM_EMAIL         The sender on both emails, on a domain
//                              verified in Resend, for example
//                              "Hunter Montell <hunter@datahygienics.com>".
//                              Defaults to that, built from lib/content/studio.js.
//   NEXT_PUBLIC_CAL_LINK_20    The Cal.com 20-minute call, as "user/event" or
//                              "https://cal.com/user/event". Used here for the
//                              auto-reply's booking link and on the thank-you
//                              page for the embed. Unset: no calendar, and
//                              the plain "reply by the end of the next
//                              business day" promise instead.
//   NEXT_PUBLIC_CAL_LINK_45    The 45-minute project call, offered for
//                              website or AI work. Unset: the 20-minute call.
//   NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (existing): the
//                              service-role client that writes the row.
//
// Order of work, on purpose (a lost inquiry is the worst failure here):
//   1. Read and validate (lib/intake/validate.js). A filled honeypot or an
//      impossibly fast form gets { ok: true }, and nothing is stored or sent.
//   2. Rate-limit, in the email-check route's style.
//   3. deliverInquiry() in lib/intake/email.js: email Hunter first, then
//      insert the row with the service-role client whatever the email did,
//      then (after the response) the auto-reply. It succeeds if either the
//      email or the row worked and logs loudly when one failed. If the
//      database doesn't have the ref, heard_from and sensitive_data columns
//      yet (supabase/migrations/20261216_project_inquiries_ref.sql), the row
//      is stored without them and a warning names the migration to run.
//   4. Only when both failed does the visitor get an error (503). The form
//      then shows Hunter's plain email address and keeps their answers.
//
// Logs carry the reference id and the failure, never the visitor's answers.

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 30

const MAX_BODY_BYTES = 16 * 1024
const DB_TIMEOUT_MS = 8000
const NO_STORE = { "Cache-Control": "no-store" }

// About five inquiries per ten minutes per IP address, in one server
// instance's memory: a brake on scripted use, not an exact quota.
const take = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })

function clientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return request.headers.get("x-real-ip") || "unknown"
}

function reply(body, status = 200, headers = {}) {
  return NextResponse.json(body, { status, headers: { ...NO_STORE, ...headers } })
}

function timeoutFetch(input, init = {}) {
  return fetch(input, { ...init, signal: init.signal || AbortSignal.timeout(DB_TIMEOUT_MS) })
}

// Returns { ok: true } or { ok: false, error, code }. Never throws. `code` is
// PostgREST's or Postgres's error code, so deliverInquiry() can tell a
// missing column (a database older than the latest migration) from any other
// failure and retry without the newest columns.
async function insertRow(row) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return { ok: false, error: `Supabase env vars missing: url=${Boolean(url)}, key=${Boolean(key)}` }
  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: timeoutFetch },
    })
    const { error } = await supabase.from("project_inquiries").insert(row)
    if (error) return { ok: false, error: `${error.code || "error"}: ${error.message}`, code: error.code || null }
    return { ok: true }
  } catch (error) {
    return { ok: false, error: error?.name === "TimeoutError" ? "Supabase did not answer in time" : error?.message || String(error) }
  }
}

export async function POST(request) {
  let body
  try {
    const text = await request.text()
    if (text.length > MAX_BODY_BYTES) {
      return reply({ error: "too_large", message: "That's more than the form can send. Shorten the last box and try again." }, 413)
    }
    body = JSON.parse(text || "{}")
  } catch {
    return reply({ error: "invalid", message: "The form didn't send properly. Try again." }, 400)
  }

  // A bot gets the same answer a person does, and nothing happens.
  const bot = botReason(body)
  if (bot) {
    console.info(`[inquiries] dropped a submission that looked automated (${bot})`)
    return reply({ ok: true })
  }

  const checked = validateInquiry(body)
  if (!checked.ok) {
    return reply({ error: "invalid", message: "Some answers need a second look.", fields: checked.errors }, 400)
  }
  const inquiry = checked.value

  const limit = take(clientKey(request))
  if (!limit.allowed) {
    return reply(
      { error: "rate_limited", message: "This form has been used a lot from your connection in the last few minutes." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) }
    )
  }

  const result = await deliverInquiry(inquiry, {
    id: crypto.randomUUID(),
    config: emailConfig(),
    insertRow,
    defer: after,
  })
  if (!result.ok) {
    return reply({ error: "not_delivered", message: "Your message didn't reach Hunter. Your answers are still here." }, 503)
  }
  return reply({ ok: true })
}
