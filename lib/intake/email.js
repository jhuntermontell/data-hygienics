// The two emails an inquiry sends, and the one function that sends them
// through Resend's HTTP API (no SDK, no new dependency).
//
//   1. The notification to Hunter: every answer (how they heard about him
//      and the patient health or card data answer among them), the domain on
//      its own line so the pre-call check is one paste away, the page and
//      link tag that brought them, and Reply-To set to the visitor so a reply
//      goes straight to them. For the project form the subject is
//      "New inquiry: {org name} ({needs})"; for the urgent route it starts
//      "URGENT ROUTE".
//   2. The auto-reply to the visitor (plan 5.4): first person, signed by
//      Hunter, under 150 words, with the order of steps from here (the call,
//      then a fixed price in writing, then nothing until they sign), the
//      outside check when they gave a domain, and the line that he never
//      asks for a password by email or text. It reads correctly with or
//      without a calendar link. The urgent route sends a shorter one, only
//      when the visitor left an email address.
//
// deliverInquiry() at the bottom runs the whole order of work for one
// inquiry (email Hunter, then the row, then the auto-reply) with the database
// insert passed in, so the failure handling can be tested in plain Node.
//
// Plain text only. The plan's small signature photo waits for the portrait
// (PERSON.portrait in lib/content/studio.js) and an HTML version.
//
// Relative imports only, so a plain `node` script can test this file.
import { CONTACT, PERSON, RESPONSE, STUDIO } from "../content/studio.js"
import { normalizeDomain } from "../email-check/domain.js"
import { answerLines, bookingFor, callLength, needsPhrase, parseCalLink } from "./fields.js"
import { ADDED_COLUMNS, ADDED_COLUMNS_MIGRATION, firstName, inquiryRow, isMissingColumn, oneLine, rowWithoutAddedColumns } from "./validate.js"

export const RESEND_ENDPOINT = "https://api.resend.com/emails"
export const SEND_TIMEOUT_MS = 10000
const SITE_HOST = "datahygienics.com"

// Short names for the notification subject line.
const NEED_SHORT = {
  accounts: "accounts",
  scams: "scams",
  website: "website",
  payments: "payments",
  ai: "AI",
  urgent: "urgent",
  not_sure: "not sure",
}

// Where the emails go and come from. The defaults are Hunter's public
// address; the sending domain must be verified in Resend either way.
export function emailConfig(env = process.env) {
  return {
    apiKey: env.RESEND_API_KEY || null,
    to: env.INQUIRY_TO_EMAIL || CONTACT.email,
    from: env.INQUIRY_FROM_EMAIL || `${PERSON.name} <${CONTACT.email}>`,
    production: env.NODE_ENV === "production",
    cal: {
      20: parseCalLink(env.NEXT_PUBLIC_CAL_LINK_20),
      45: parseCalLink(env.NEXT_PUBLIC_CAL_LINK_45),
    },
  }
}

// Subjects are built from what a visitor typed: one line, capped.
function subjectText(text, max = 120) {
  const line = oneLine(text)
  return line.length > max ? `${line.slice(0, max - 3).trimEnd()}...` : line
}

function signature() {
  return [PERSON.name, `${STUDIO.name} · ${STUDIO.place}`, [CONTACT.phone, SITE_HOST].filter(Boolean).join(" · ")].join("\n")
}

// ── 1. The notification to Hunter ─────────────────────────────────────────
export function buildNotification(inquiry, { id, receivedAt = new Date(), cal } = {}) {
  const when = receivedAt.toISOString()

  if (inquiry.kind === "urgent") {
    const contact = inquiry.email || inquiry.phone
    return {
      subject: subjectText(`URGENT ROUTE: ${inquiry.name}: ${inquiry.notes}`),
      replyTo: inquiry.email || null,
      text: [
        "Someone used the form on /urgent, the page that points people to their bank, insurer and IT provider first.",
        "",
        "Name",
        inquiry.name,
        "",
        inquiry.email ? "Email" : "Phone",
        contact,
        "",
        "What happened",
        inquiry.notes,
        "",
        ...(inquiry.ref ? ["Link tag", inquiry.ref, ""] : []),
        `Received ${when}`,
        `Reference ${id}`,
        "",
        inquiry.email ? `Reply to this email to answer ${inquiry.name} directly.` : "They left a phone number, not an email address.",
      ].join("\n"),
    }
  }

  const needs = (inquiry.needs || []).map((need) => NEED_SHORT[need] || need).join(", ")
  const booking = bookingFor(inquiry.needs, cal)
  const sections = answerLines(inquiry).map(([question, answer]) => `${question}\n${answer}`)
  return {
    subject: subjectText(`New inquiry: ${inquiry.org_name} (${needs})`),
    replyTo: inquiry.email || null,
    text: [
      `New inquiry from ${inquiry.name}, ${inquiry.org_name}.`,
      "",
      "Domain for the outside check",
      inquiry.domain || "(none given)",
      "",
      sections.join("\n\n"),
      "",
      "Came from",
      inquiry.source || "direct",
      "",
      // The ?ref= tag on the link they followed, such as li-page or li-hunter.
      "Link tag",
      inquiry.ref || "(none)",
      "",
      "Call offered on the thank-you page",
      booking ? `${booking.length} minutes` : "None (no calendar link is set)",
      "",
      `Received ${when}`,
      `Reference ${id}`,
      "",
      `Reply to this email to answer ${inquiry.name} directly.`,
    ].join("\n"),
  }
}

// ── 2. The auto-reply to the visitor ──────────────────────────────────────
export function buildAutoReply(inquiry, { cal } = {}) {
  if (!inquiry.email) return null
  const first = firstName(inquiry.name)
  const hi = first ? `Hi ${first},` : "Hi,"

  if (inquiry.kind === "urgent") {
    return {
      subject: first ? `Got it, ${first}. I'll reply ${RESPONSE.phrase}` : `Got it. I'll reply ${RESPONSE.phrase}`,
      text: [
        hi,
        "",
        `I have your message. I'm one person with a day job, so I can't respond today, but I'll reply ${RESPONSE.phrase}.`,
        "",
        "In the meantime, if money was sent, call your bank now on the number printed on your card or statement, then report it at ic3.gov. If you have cyber insurance, call the claims number on your policy before you change anything else.",
        "",
        "I will never ask for a password by email or text. If a message like that shows up with my name on it, it isn't from me.",
        "",
        signature(),
      ].join("\n"),
    }
  }

  const booking = bookingFor(inquiry.needs, cal)
  // The order of steps from here. The call's length follows the booking link
  // offered, or, with no calendar, the plan's routing (callLength: 45 minutes
  // for website or AI work). This line is where the email first names the
  // call, so it says it's free. The calendar link, when there is one, follows
  // straight after it.
  const minutes = booking?.length || callLength(inquiry.needs)
  const call = booking
    ? `We'll start with a free ${minutes}-minute call. If you haven't picked a time, my calendar is here: ${booking.url}`
    : `We'll start with a free ${minutes}-minute call.`
  const after = `After the call, you'll have a fixed price in writing ${RESPONSE.phrase}. Nothing starts until you sign.`
  // Only a domain that reads as one is repeated back.
  const domain = normalizeDomain(inquiry.domain || "")
  // Under 150 words of body even with every need ticked, a domain and a
  // calendar link: keep it that way when adding a line.
  return {
    subject: first ? `Got it, ${first}. Here's what happens next` : "Got it. Here's what happens next",
    text: [
      hi,
      "",
      `Thanks for writing. You asked for help with ${needsPhrase(inquiry.needs)}. I read every message myself and reply ${RESPONSE.phrase}.`,
      "",
      call,
      "",
      after,
      ...(domain.ok ? ["", `Before we talk, I'll run a quick outside check on ${domain.domain}.`] : []),
      "",
      "You don't need to prepare anything or know anything technical.",
      "",
      "I will never ask for a password by email or text. If a message like that shows up with my name on it, it isn't from me.",
      "",
      signature(),
    ].join("\n"),
  }
}

// ── Sending ──────────────────────────────────────────────────────────────
// Returns { ok: true, id } or { ok: false, error }. Never throws.
//
// With RESEND_API_KEY unset outside production, the email is written to the
// server console and counts as sent, so the form works in local
// development. In production an unset key is a failure, so the database row
// has to carry the inquiry.
//
// `idempotencyKey` stops Resend sending the same email twice if a request is
// retried.
export async function sendEmail(message, config = emailConfig(), { fetchImpl = fetch, idempotencyKey } = {}) {
  const { to, subject, text, replyTo } = message
  if (!config.apiKey) {
    if (!config.production) {
      console.info(
        `[inquiries] RESEND_API_KEY is unset, so this email was logged, not sent.\nFrom: ${config.from}\nTo: ${to}${replyTo ? `\nReply-To: ${replyTo}` : ""}\nSubject: ${subject}\n\n${text}\n[inquiries] end of email`
      )
      return { ok: true, id: null, logged: true }
    }
    return { ok: false, error: "RESEND_API_KEY is not set" }
  }

  try {
    const response = await fetchImpl(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from: config.from,
        to: [to],
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })
    if (!response.ok) {
      const detail = await response.text().catch(() => "")
      return { ok: false, error: `Resend answered ${response.status}: ${detail.slice(0, 300)}` }
    }
    const data = await response.json().catch(() => null)
    return { ok: true, id: data?.id || null }
  } catch (error) {
    return { ok: false, error: error?.name === "TimeoutError" ? "Resend did not answer in time" : error?.message || String(error) }
  }
}

// ── The order of work ────────────────────────────────────────────────────
// For one validated inquiry (a lost inquiry is the worst failure here):
//   1. Email Hunter first. The email is the record of last resort, so a
//      paused or unreachable database never loses a lead.
//   2. Write the row, whatever step 1 did. `notified` records step 1.
//   3. Succeed if either worked, and log loudly when one failed. Only when
//      both fail is the result { ok: false }, and the form then shows
//      Hunter's plain email address with the visitor's answers kept.
//   4. Hand the auto-reply to `defer` (the route passes next/server's
//      after(), so it goes once the response is sent). It goes only when the
//      inquiry was recorded somewhere, and its failure is logged, never shown.
//
// `insertRow(row)` returns { ok } or { ok: false, error, code? }; a throw
// counts as a failure. If the insert fails because a column doesn't exist
// (the database is older than 20261216_project_inquiries_ref.sql), the row
// is tried once more without ref, heard_from and sensitive_data, and that is
// logged; Hunter's email already carries those answers. Logs carry the kind,
// the reference id and the failure, never the visitor's answers.
async function tryInsert(insertRow, row) {
  let result
  try {
    result = await insertRow(row)
  } catch (error) {
    result = { ok: false, error: error?.message || String(error) }
  }
  if (!result || typeof result.ok !== "boolean") result = { ok: false, error: "insert returned no result" }
  return result
}

export async function deliverInquiry(inquiry, { id, config, insertRow, send = sendEmail, defer = (task) => task(), log = console }) {
  const notification = buildNotification(inquiry, { id, cal: config.cal })
  const notified = await send({ ...notification, to: config.to }, config, { idempotencyKey: `inquiry-${id}-notify` })

  const row = inquiryRow(inquiry, { id, notified: notified.ok })
  let stored = await tryInsert(insertRow, row)
  if (isMissingColumn(stored)) {
    const first = stored.error
    stored = await tryInsert(insertRow, rowWithoutAddedColumns(row))
    log.warn(
      `[inquiries] project_inquiries is missing a column (${inquiry.kind}, ref ${id}): ${first}. ` +
        (stored.ok
          ? `Stored the row without ${ADDED_COLUMNS.join(", ")}; Hunter's email has those answers. `
          : "The retry without them failed too. ") +
        `Run ${ADDED_COLUMNS_MIGRATION}.`
    )
  }

  const ref = `${inquiry.kind}, ref ${id}`
  if (!notified.ok && !stored.ok) {
    log.error(
      `[inquiries] INQUIRY NOT RECORDED (${ref}): the email and the database both failed, so the visitor was shown the plain email address. ` +
        `Email: ${notified.error}. Database: ${stored.error}`
    )
    return { ok: false, notified, stored, autoReply: false }
  }
  if (!stored.ok) {
    log.error(
      `[inquiries] INQUIRY NOT STORED (${ref}): Hunter's notification email went, but the row did not. ` +
        `Add it to project_inquiries by hand from the email. Database: ${stored.error}`
    )
  }
  if (!notified.ok) {
    log.error(
      `[inquiries] INQUIRY EMAIL FAILED (${ref}): the row is stored with notified = false, but Hunter was not emailed. ` +
        `Check project_inquiries. Email: ${notified.error}`
    )
  }

  const autoReply = buildAutoReply(inquiry, { cal: config.cal })
  if (autoReply) {
    defer(async () => {
      const sent = await send({ ...autoReply, to: inquiry.email }, config, { idempotencyKey: `inquiry-${id}-reply` })
      if (!sent.ok) log.error(`[inquiries] auto-reply failed (${ref}): ${sent.error}`)
    })
  }
  return { ok: true, notified, stored, autoReply: Boolean(autoReply) }
}
