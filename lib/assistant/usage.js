// Member assistant usage: one assistant_usage row per member per calendar
// month (UTC), holding tokens, messages and today's message count.
// Migration: supabase/migrations/20261027_assistant_usage.sql.
//
// Reads go through the service-role client; writes go through the
// assistant_usage_record() function, which only the service role may call,
// so increments are atomic and members can't edit their own counts.
//
// Fail closed: any error reading usage (table missing, query failed) comes
// back as { error }, and the routes answer 503 rather than allowing
// unmetered use.
import { DAILY_MESSAGE_CAP, MONTHLY_TOKEN_CAP } from "./limits.js"

export const BREAK_MESSAGE = "The assistant is taking a break. Try again shortly."

export const monthKey = (date = new Date()) => date.toISOString().slice(0, 7)
export const dayKey = (date = new Date()) => date.toISOString().slice(0, 10)

export async function readUsage(service, userId, now = new Date()) {
  try {
    const { data, error } = await service
      .from("assistant_usage")
      .select("input_tokens, output_tokens, messages, day, day_messages, last_message_at")
      .eq("user_id", userId)
      .eq("month", monthKey(now))
      .maybeSingle()
    if (error) return { error }
    const input = Number(data?.input_tokens) || 0
    const output = Number(data?.output_tokens) || 0
    return {
      month: monthKey(now),
      input,
      output,
      monthUsed: input + output,
      monthCap: MONTHLY_TOKEN_CAP,
      messages: Number(data?.messages) || 0,
      messagesToday: data?.day === dayKey(now) ? Number(data?.day_messages) || 0 : 0,
      dailyCap: DAILY_MESSAGE_CAP,
      lastMessageAt: data?.last_message_at || null,
    }
  } catch (error) {
    return { error }
  }
}

// Adds one message and its tokens. Returns { error } on failure; the caller
// has already served the answer, so it logs rather than failing the reply.
export async function recordUsage(service, userId, { input = 0, output = 0 }, now = new Date()) {
  try {
    const { error } = await service.rpc("assistant_usage_record", {
      p_user_id: userId,
      p_month: monthKey(now),
      p_day: dayKey(now),
      p_input: Math.max(0, Math.round(input)),
      p_output: Math.max(0, Math.round(output)),
    })
    return error ? { error } : { ok: true }
  } catch (error) {
    return { error }
  }
}

export const DAILY_CAP_MESSAGE = `You've asked ${DAILY_MESSAGE_CAP} questions today, the daily limit. It resets at midnight UTC.`
export const MONTHLY_CAP_MESSAGE = "You've used this month's assistant allowance. It resets on the 1st (UTC)."

// The pre-check every model call makes (Ask and the home map read): read
// this month's usage, refuse at either cap, and refuse when the model key is
// missing. `label` names the caller in the server log only.
//
// Returns { usage } (readUsage's shape) when the call may go ahead, or
// { status, error } for the route to send: 503 when usage can't be read or
// ANTHROPIC_API_KEY is unset (fail closed), 429 at the daily or monthly cap.
export async function checkCaps(service, userId, { label = "Assistant", now = new Date() } = {}) {
  const usage = await readUsage(service, userId, now)
  if (usage.error) {
    console.error(`${label} usage lookup failed:`, JSON.stringify(usage.error))
    return { status: 503, error: BREAK_MESSAGE }
  }
  if (usage.messagesToday >= DAILY_MESSAGE_CAP) return { status: 429, error: DAILY_CAP_MESSAGE }
  if (usage.monthUsed >= MONTHLY_TOKEN_CAP) return { status: 429, error: MONTHLY_CAP_MESSAGE }
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error(`${label}: ANTHROPIC_API_KEY is not set`)
    return { status: 503, error: BREAK_MESSAGE }
  }
  return { usage }
}
