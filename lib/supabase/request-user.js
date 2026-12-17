// Who is making this API request? One answer for every route that acts for a
// signed-in user (policies/save, ir-plan/save-plan, ir-plan/save-exercise
// and the member assistant through lib/assistant/auth.js). Server-only.
//
// Order: the cookie session first (the browser's normal path), then an
// `Authorization: Bearer <access token>` header, which Supabase verifies; the
// token is never decoded here. Routes then read and write through the
// service-role client returned alongside, and force user_id from userId,
// never from the request body.
//
// Returns { userId, service }:
//   userId   the user's id, or null when the request carries neither a
//            session nor a token Supabase accepts
//   service  a service-role client, or null when NEXT_PUBLIC_SUPABASE_URL or
//            SUPABASE_SERVICE_ROLE_KEY is missing. Then userId reflects the
//            cookie session only, and the route decides what to answer.
import { createClient as createServiceClient } from "@supabase/supabase-js"
import { createClient } from "./server.js"

function bearerToken(request) {
  const header = request.headers.get("authorization")
  if (!header) return null
  return header.replace(/^Bearer\s+/i, "").trim() || null
}

export async function getRequestUser(request) {
  let userId = null
  try {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    if (data?.user?.id) userId = data.user.id
  } catch {
    // No usable session cookie: fall through to the bearer token.
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return { userId, service: null }

  const service = createServiceClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  if (!userId) {
    const token = bearerToken(request)
    if (token) {
      try {
        const { data } = await service.auth.getUser(token)
        if (data?.user?.id) userId = data.user.id
      } catch {
        // Treated as signed out.
      }
    }
  }

  return { userId, service }
}
