import { NextResponse } from "next/server"
import { getRequestUser } from "@/lib/supabase/request-user"
import { loadUserAccess } from "@/lib/stripe/user-access"

const ALLOWED_FIELDS = new Set([
  "plan_id",
  "scenario_type",
  "participants",
  "started_at",
  "completed_at",
  "decisions",
  "score",
  "findings",
  "summary_text",
])

/**
 * Server-side tabletop exercise save. Validates entitlement, verifies the
 * referenced plan belongs to the authenticated user, then inserts the
 * exercise. Also bumps last_tested_at on the plan as a non-blocking step.
 */
export async function POST(request) {
  try {
    // Resolve user from cookie session, falling back to bearer token
    // (lib/supabase/request-user.js).
    const { userId, service } = await getRequestUser(request)
    if (!service) {
      console.error("Exercise save: Supabase service role is not configured")
      return NextResponse.json({ error: "Server error" }, { status: 500 })
    }

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    // Entitlement. Same resolution the IR plan UI uses: paid plan or promo,
    // one-time purchases (Documentation Pack) and the admin flag.
    const { access, error: accessError } = await loadUserAccess(service, userId)
    if (accessError) {
      console.error("Exercise entitlement lookup failed:", JSON.stringify(accessError))
      return NextResponse.json(
        { error: "Could not verify access. Please try again." },
        { status: 500 }
      )
    }

    if (!access.canAccessIRPlan) {
      return NextResponse.json({ error: "Subscription required" }, { status: 403 })
    }

    // Parse + whitelist exercise data
    const body = await request.json().catch(() => ({}))
    const incoming = body.exerciseData || {}
    if (!incoming.plan_id || !incoming.scenario_type) {
      return NextResponse.json({ error: "Invalid exercise data" }, { status: 400 })
    }

    // Verify the plan belongs to the authenticated user. A failed lookup is
    // a 500, not "not owned": an outage must not read as a 403.
    const { data: planRow, error: planError } = await service
      .from("ir_plans")
      .select("id")
      .eq("id", incoming.plan_id)
      .eq("user_id", userId)
      .maybeSingle()
    if (planError) {
      console.error("Exercise plan lookup failed:", JSON.stringify(planError))
      return NextResponse.json(
        { error: "Could not verify the plan. Please try again." },
        { status: 500 }
      )
    }
    if (!planRow) {
      return NextResponse.json(
        { error: "Plan not found or not owned by user" },
        { status: 403 }
      )
    }

    const sanitized = {}
    for (const key of Object.keys(incoming)) {
      if (ALLOWED_FIELDS.has(key)) sanitized[key] = incoming[key]
    }
    sanitized.user_id = userId

    const { data, error } = await service
      .from("ir_exercises")
      .insert(sanitized)
      .select()
      .single()

    if (error) {
      console.error("Exercise save error:", error)
      return NextResponse.json({ error: "Failed to save exercise" }, { status: 500 })
    }

    // Non-blocking: bump last_tested_at on the plan
    const { error: updateError } = await service
      .from("ir_plans")
      .update({ last_tested_at: new Date().toISOString() })
      .eq("id", sanitized.plan_id)
      .eq("user_id", userId)
    if (updateError) {
      console.error("Failed to update last_tested_at:", updateError)
    }

    return NextResponse.json({ exercise: data })
  } catch (err) {
    console.error("Exercise save route error:", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
