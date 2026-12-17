import { NextResponse } from "next/server"
import { getRequestUser } from "@/lib/supabase/request-user"
import { createRateLimiter } from "@/lib/rate-limit"

// POST /api/promo/redeem { code }: redeem a promo code for the signed-in
// user. The user comes from the session (getRequestUser); every read and
// write goes through the service-role client, so promo_codes and
// promo_redemptions need no browser-facing write or list policies.
//
// Order of work:
//   1. Find the code: an exact, case-insensitive match (LIKE wildcards in
//      the input are escaped, and the row's code is compared again here).
//   2. Expired or used up: say so.
//   3. Already redeemed by this user: answer ok with alreadyRedeemed.
//   4. Reserve one use with a compare-and-set update (only if current_uses
//      still holds the value read, and is below max_uses). If another
//      redemption won the race, re-read once and try again, then give up.
//   5. Insert the redemption. If that fails, give the reserved use back.
// Failure modes lean towards counting a use that wasn't granted, never
// granting a use that wasn't counted.

// About ten tries per ten minutes per user, in one server instance's memory:
// a brake on guessing codes, not an exact quota.
const take = createRateLimiter({ limit: 10, windowMs: 10 * 60 * 1000 })

const MAX_CODE_LENGTH = 64
const PROMO_COLUMNS = "id, code, plan, max_uses, current_uses, expires_at"

// Escape LIKE metacharacters so the input only ever matches itself.
function escapeLike(value) {
  return value.replace(/[\\%_]/g, (ch) => `\\${ch}`)
}

const usesOf = (promo) => Number(promo.current_uses) || 0
const isExpired = (promo) =>
  Boolean(promo.expires_at) && new Date(promo.expires_at).getTime() < Date.now()
const isExhausted = (promo) =>
  promo.max_uses !== null && promo.max_uses !== undefined && usesOf(promo) >= promo.max_uses

// Returns { promo } (null when no code matches) or { error }.
async function findPromo(service, input) {
  const { data, error } = await service
    .from("promo_codes")
    .select(PROMO_COLUMNS)
    .ilike("code", escapeLike(input))
    .limit(2)
  if (error) return { error }
  const wanted = input.toLowerCase()
  const matches = (data || []).filter(
    (row) => typeof row.code === "string" && row.code.toLowerCase() === wanted
  )
  // Codes are unique as typed, so two rows can differ only by case: prefer
  // the one typed exactly, and refuse to guess between the others.
  const promo = matches.find((row) => row.code === input) || (matches.length === 1 ? matches[0] : null)
  return { promo }
}

// Compare-and-set: add one use only if nobody else has since the read.
// Returns { ok } or { error }.
async function casUses(service, promo, next) {
  let query = service.from("promo_codes").update({ current_uses: next }).eq("id", promo.id)
  query = promo.current_uses === null ? query.is("current_uses", null) : query.eq("current_uses", promo.current_uses)
  if (next > usesOf(promo) && promo.max_uses !== null && promo.current_uses !== null) {
    query = query.lt("current_uses", promo.max_uses)
  }
  const { data, error } = await query.select("id")
  if (error) return { error }
  return { ok: Array.isArray(data) && data.length > 0 }
}

// Reserve one use. Returns { promo } (the row as read before the update),
// { status, body } to send, or { error }.
async function reserveUse(service, promo) {
  const first = await casUses(service, promo, usesOf(promo) + 1)
  if (first.error) return { error: first.error }
  if (first.ok) return { promo }

  // Lost the race: re-read once and try again.
  const { data: fresh, error } = await service
    .from("promo_codes")
    .select(PROMO_COLUMNS)
    .eq("id", promo.id)
    .maybeSingle()
  if (error) return { error }
  if (!fresh) return { status: 404, body: { error: "invalid" } }
  if (isExpired(fresh)) return { status: 400, body: { error: "expired" } }
  if (isExhausted(fresh)) return { status: 400, body: { error: "exhausted" } }

  const second = await casUses(service, fresh, usesOf(fresh) + 1)
  if (second.error) return { error: second.error }
  if (second.ok) return { promo: fresh }
  return { status: 409, body: { error: "busy" } }
}

// Give back a reserved use after the redemption insert failed. Best effort,
// with the same compare-and-set and one retry. Returns true when done.
async function releaseUse(service, promoId) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const { data: row, error } = await service
      .from("promo_codes")
      .select("id, max_uses, current_uses")
      .eq("id", promoId)
      .maybeSingle()
    if (error || !row || usesOf(row) <= 0) return false
    const result = await casUses(service, row, usesOf(row) - 1)
    if (result.ok) return true
    if (result.error) return false
  }
  return false
}

export async function POST(request) {
  try {
    const { userId, service } = await getRequestUser(request)
    if (!service) {
      console.error("Promo redeem: Supabase service role is not configured")
      return NextResponse.json({ error: "server_error" }, { status: 500 })
    }
    if (!userId) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 })
    }

    const limit = take(userId)
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "rate_limited" },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
      )
    }

    const body = await request.json().catch(() => ({}))
    const trimmed = typeof body?.code === "string" ? body.code.trim() : ""
    // PostgREST reads "*" in a LIKE pattern as "%", and no real code has one.
    if (!trimmed || trimmed.length > MAX_CODE_LENGTH || trimmed.includes("*")) {
      return NextResponse.json({ error: "invalid" }, { status: 400 })
    }

    const { promo, error: lookupErr } = await findPromo(service, trimmed)
    if (lookupErr) {
      console.error("Promo lookup failed:", JSON.stringify(lookupErr))
      return NextResponse.json({ error: "server_error" }, { status: 500 })
    }
    if (!promo) {
      return NextResponse.json({ error: "invalid" }, { status: 404 })
    }

    if (isExpired(promo)) {
      return NextResponse.json({ error: "expired" }, { status: 400 })
    }
    if (isExhausted(promo)) {
      return NextResponse.json({ error: "exhausted" }, { status: 400 })
    }

    // Already redeemed: no second use is counted.
    const { data: existing, error: existingErr } = await service
      .from("promo_redemptions")
      .select("id")
      .eq("user_id", userId)
      .eq("promo_code_id", promo.id)
      .maybeSingle()
    if (existingErr) {
      console.error("Promo redemption lookup failed:", JSON.stringify(existingErr))
      return NextResponse.json({ error: "server_error" }, { status: 500 })
    }
    if (existing) {
      return NextResponse.json({ ok: true, plan: promo.plan, alreadyRedeemed: true })
    }

    const reserved = await reserveUse(service, promo)
    if (reserved.error) {
      console.error("Promo use reservation failed:", JSON.stringify(reserved.error))
      return NextResponse.json({ error: "server_error" }, { status: 500 })
    }
    if (reserved.status) {
      return NextResponse.json(reserved.body, { status: reserved.status })
    }

    // UNIQUE(user_id, promo_code_id) still stops a double redemption that
    // raced past the check above.
    const { error: insertErr } = await service
      .from("promo_redemptions")
      .insert({ user_id: userId, promo_code_id: promo.id })

    if (insertErr) {
      const released = await releaseUse(service, promo.id)
      if (!released) {
        console.error("Promo use not given back after a failed redemption:", { promoId: promo.id })
      }
      // 23505 = unique_violation (already redeemed by this user)
      if (insertErr.code === "23505") {
        return NextResponse.json({ ok: true, plan: promo.plan, alreadyRedeemed: true })
      }
      console.error("Promo redemption insert failed:", JSON.stringify(insertErr))
      return NextResponse.json({ error: "redeem_failed" }, { status: 500 })
    }

    return NextResponse.json({ ok: true, plan: promo.plan })
  } catch (err) {
    console.error("Promo redeem error:", err)
    return NextResponse.json({ error: "server_error" }, { status: 500 })
  }
}
