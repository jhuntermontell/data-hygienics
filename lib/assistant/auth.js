// Who is asking, and may they use the member assistant? Server-only.
//
// Resolves the user with getRequestUser (lib/supabase/request-user.js: cookie
// session first, bearer token fallback, service-role client for lookups),
// then asks loadUserAccess (lib/stripe/user-access.js) for
// canAccessAssistant, the same resolution the UI and the other member routes
// use: a valid promo, else a paid subscription within its period, plus
// one-time purchases and the admin flag.
//
// Returns { userId, service } on success, or { status, error } for the route
// to send: 401 signed out, 403 not a member, 503 when a lookup fails (fail
// closed: an outage never grants access, and never tells a paying member to
// upgrade either).
import { getRequestUser } from "../supabase/request-user.js"
import { loadUserAccess } from "../stripe/user-access.js"
import { BREAK_MESSAGE } from "./usage.js"

export const NOT_MEMBER_MESSAGE = "Ask Data Hygienics is for members. See /pricing."

const SIGNED_OUT_MESSAGE = "Sign in to use the assistant."

export async function resolveMember(request) {
  const { userId, service } = await getRequestUser(request)

  if (!service) {
    return { status: userId ? 503 : 401, error: userId ? BREAK_MESSAGE : SIGNED_OUT_MESSAGE }
  }

  if (!userId) return { status: 401, error: SIGNED_OUT_MESSAGE }

  const { access, error } = await loadUserAccess(service, userId)
  if (error) {
    console.error("Assistant entitlement lookup failed:", JSON.stringify(error))
    return { status: 503, error: BREAK_MESSAGE }
  }

  if (!access.canAccessAssistant) {
    return { status: 403, error: NOT_MEMBER_MESSAGE, pricing: "/pricing" }
  }

  return { userId, service }
}
