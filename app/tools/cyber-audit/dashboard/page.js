"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { createClient } from "@/lib/supabase/client"
import { getQuestionsForIndustry, RETIRED_INDUSTRIES } from "@/lib/questions"
import { getSubscription, clearSubscriptionCache } from "@/lib/stripe/subscription"
import { clearAccountPaths } from "@/lib/path/storage"
import { MEMBERSHIP } from "@/lib/content/membership"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import ScoreTimeline from "../components/ScoreTimeline"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Shield,
  ArrowRight,
  LogOut,
  CheckCircle2,
  Building2,
  Newspaper,
  Lock,
  FileText,
  AlertTriangle,
  CreditCard,
  Sparkles,
  X,
  MessageCircle,
  Download,
  Trash2,
  ShieldCheck,
} from "lucide-react"

const PLAN_LABELS = {
  free: "Free",
  // Current catalog
  member_home: "Membership (Home)",
  member_business: "Membership (Business)",
  protection: "Ongoing Protection",
  // Legacy catalog (grandfathered, no longer sold)
  starter: "Starter (Legacy)",
  professional: "Professional (Legacy)",
  msp: "IT Provider / Advisor (Legacy)",
  agency: "Agency Plan (Legacy)",
}

const PLAN_FEATURES = {
  member_home: MEMBERSHIP.pricing.home.includes,
  member_business: MEMBERSHIP.pricing.business.includes,
  protection: [
    "Full assessment, reports, all 9 policies, and IR plan",
    "Quarterly reassessment with new AI-era questions",
    "Policy review and update workflow",
  ],
  // Legacy feature bullets so grandfathered subscribers still see an
  // accurate summary of what their existing plan includes. The retired
  // Agency and MSP plans grant the same access as Ongoing Protection and
  // Professional respectively (see lib/stripe/access.js).
  starter: ["Full cybersecurity assessment & reports", "Industry news feed", "2 customizable policies"],
  professional: ["Unlimited assessments & reports", "All 9 policies", "Score tracking over time"],
  msp: ["Everything in Professional", "Grandfathered: your access continues unchanged"],
  agency: ["Everything in Ongoing Protection", "Grandfathered: your access continues unchanged"],
}

const fmt = (n) => Number(n || 0).toLocaleString("en-US")

// "Export my path" and "Delete my data" open the Path's own Export and
// Start over controls (PathView's Manage row, #manage-path). Home members go
// to the home path; everyone else here to the business path.
// The status chip on each tool card. "Active" only when the member's access
// includes the tool (lib/stripe/access.js), so a Home member or a free
// account isn't told the Business tools are theirs. Otherwise a quiet label
// says what is free.
function ToolBadge({ on, offLabel }) {
  return on ? (
    <span className="text-[10px] font-semibold text-[#059669] bg-[#ECFDF5] px-1.5 py-0.5 rounded">Active</span>
  ) : (
    <span className="text-[10px] font-semibold text-[#475569] bg-[#F1F5F9] px-1.5 py-0.5 rounded">{offLabel}</span>
  )
}

function pathFor(plan) {
  return plan === "member_home" ? "/path/home" : "/path/business"
}

function getFirstName(profile, user) {
  if (profile?.full_name) return profile.full_name.split(" ")[0]
  if (user?.user_metadata?.full_name) return user.user_metadata.full_name.split(" ")[0]
  return "there"
}

// The Documentation Pack is a one-time purchase, so its owners stay on plan
// "free". The welcome banner and plan card describe the purchase instead.
const DOCS_PACK_LABEL = "Documentation Pack"
const DOCS_PACK_FEATURES = [
  "Full assessment with downloadable reports",
  "All 9 policies",
  "Incident response plan",
]

const hasDocsPack = (purchases) =>
  (purchases || []).some((p) => p.purchase_type === "docs_pack")

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#1D4ED8]/30 border-t-[#1D4ED8] rounded-full animate-spin" />
      </div>
    }>
      <DashboardContent />
    </Suspense>
  )
}

function DashboardContent() {
  const searchParams = useSearchParams()
  const supabase = createClient()
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [assessment, setAssessment] = useState(null)
  const [allAssessments, setAllAssessments] = useState([])
  const [responseCount, setResponseCount] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [news, setNews] = useState([])
  const [policies, setPolicies] = useState([])
  const [irPlan, setIrPlan] = useState(null)
  const [sub, setSub] = useState({ plan: "free", access: { canAccessNewsFeed: false }, subscription: null, purchases: [] })
  const [loading, setLoading] = useState(true)
  const [showWelcome, setShowWelcome] = useState(false)
  // True while we're polling Supabase for the post-checkout webhook to land.
  // The dashboard shows an "Activating your subscription..." overlay during
  // this window so the user does not see locked-state UI before the webhook
  // catches up.
  const [pendingSync, setPendingSync] = useState(false)
  // User-visible error surfaced when the Stripe billing portal cannot be
  // opened. Without this, clicking "Manage Billing" silently did nothing
  // on failure and the user had no idea why.
  const [portalError, setPortalError] = useState("")
  // This month's Ask numbers, for members (GET /api/assistant/usage).
  const [askUsage, setAskUsage] = useState(null)

  const plan = sub.plan
  const access = sub.access
  const subscription = sub.subscription
  const purchases = sub.purchases
  const isPaid = plan !== "free"
  const isPromo = sub.isPromo
  const ownsDocsPack = !isPaid && hasDocsPack(purchases)
  const planLabel = ownsDocsPack ? DOCS_PACK_LABEL : PLAN_LABELS[plan]
  const planFeatures = ownsDocsPack ? DOCS_PACK_FEATURES : PLAN_FEATURES[plan]

  useEffect(() => {
    // Lifecycle flag + tracked timeout id so the welcome polling loop can
    // be torn down cleanly when the dashboard unmounts mid-poll.
    let cancelled = false
    let pollTimeoutId = null

    async function load() {
      // Get session directly
      const { data: { session } } = await supabase.auth.getSession()
      if (cancelled) return
      if (!session) {
        window.location.href = "/tools/cyber-audit/login"
        return
      }

      const currentUser = session.user
      setUser(currentUser)

      // After returning from Stripe checkout, the cached subscription may
      // still reflect the previous (free) state. Drop the cache before
      // fetching so we always read the freshest entitlement.
      if (searchParams.get("welcome") === "true") {
        clearSubscriptionCache()
      }

      try {
        // Load everything in parallel
        const [profileResult, assessmentResult, policyResult, irPlanResult, subData] = await Promise.all([
          supabase.from("profiles").select("*").eq("id", currentUser.id).maybeSingle(),
          supabase.from("assessments").select("*").eq("user_id", currentUser.id)
            .order("created_at", { ascending: false }),
          supabase.from("generated_policies").select("policy_type, company_name, updated_at")
            .eq("user_id", currentUser.id).order("updated_at", { ascending: false }),
          supabase.from("ir_plans").select("id, updated_at, last_tested_at")
            .eq("user_id", currentUser.id).maybeSingle(),
          getSubscription(currentUser.id),
        ])

        setProfile(profileResult.data)
        setSub(subData)
        if (subData.access?.canAccessAssistant) loadAskUsage(session.access_token)
        setPolicies(policyResult.data || [])
        setIrPlan(irPlanResult.data || null)

        const assessments = assessmentResult.data
        setAllAssessments(assessments || [])
        if (assessments?.length > 0) {
          const latest = assessments[0]
          setAssessment(latest)

          if (latest.industry) {
            const sections = getQuestionsForIndustry(latest.industry)
            setTotalQuestions(sections.reduce((sum, s) => sum + s.questions.length, 0))
          }

          if (latest.status === "in_progress") {
            const { count } = await supabase.from("responses")
              .select("*", { count: "exact", head: true }).eq("assessment_id", latest.id)
            setResponseCount(count || 0)
          }

          if (latest.industry) {
            const { data: newsData } = await supabase.from("news_cache")
              // Retired tracks read the feed of the track that replaced them.
              .select("*").eq("industry", RETIRED_INDUSTRIES[latest.industry] ?? latest.industry)
              .order("cached_at", { ascending: false }).limit(5)
            setNews(newsData || [])
          }
        }

        // What the checkout webhook grants. A subscription moves the plan
        // off "free"; a one-time Documentation Pack (checkout=payment)
        // leaves the plan at "free" and adds a docs_pack purchase instead.
        const isWelcome = searchParams.get("welcome") === "true"
        const checkoutLanded = (s) =>
          searchParams.get("checkout") === "payment"
            ? hasDocsPack(s.purchases)
            : s.plan !== "free"

        // Show welcome banner if returning from payment
        if (isWelcome && checkoutLanded(subData)) {
          setShowWelcome(true)
        }

        // Welcome flow but the purchase isn't visible yet → the webhook
        // hasn't landed. Poll Supabase (bypassing the cache) until it is
        // or until we hit a 20-second cap. Tracked via cancelled +
        // pollTimeoutId so unmount cleanly stops the loop.
        if (isWelcome && !checkoutLanded(subData) && !subData.entitlementUnknown) {
          setPendingSync(true)
          let attempts = 0
          const maxAttempts = 10
          const intervalMs = 2000
          const poll = async () => {
            if (cancelled) return
            attempts += 1
            const fresh = await getSubscription(currentUser.id, {
              skipCache: true,
            })
            if (cancelled) return
            if (checkoutLanded(fresh)) {
              // The initial load cached the pre-webhook state; drop it so
              // the assessment, policy and IR pages read the new access.
              clearSubscriptionCache()
              setSub(fresh)
              if (fresh.access?.canAccessAssistant) loadAskUsage(session.access_token)
              setShowWelcome(true)
              setPendingSync(false)
              return
            }
            if (attempts < maxAttempts) {
              pollTimeoutId = setTimeout(poll, intervalMs)
            } else {
              // Webhook hasn't landed in 20 seconds. Clear the cache so a
              // later focus event or refresh does a fresh read instead of
              // reusing whatever the previous (pre-webhook) state was, and
              // stop polling.
              clearSubscriptionCache()
              setPendingSync(false)
            }
          }
          pollTimeoutId = setTimeout(poll, intervalMs)
        }
      } catch (err) {
        console.error("Dashboard load error:", err)
      }

      setLoading(false)
    }
    // The meter is a nicety: if it can't be read, the Ask row just links.
    async function loadAskUsage(token) {
      try {
        const res = await fetch("/api/assistant/usage", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          cache: "no-store",
        })
        if (!res.ok || cancelled) return
        const data = await res.json()
        if (!cancelled) setAskUsage(data)
      } catch {
        // Leave the row without numbers.
      }
    }

    load()

    return () => {
      cancelled = true
      if (pollTimeoutId) clearTimeout(pollTimeoutId)
    }
  }, [])

  const handleSignOut = async () => {
    clearSubscriptionCache()
    clearAccountPaths()
    await supabase.auth.signOut()
    window.location.href = "/"
  }

  async function handleManageBilling() {
    setPortalError("")
    try {
      const res = await fetch("/api/stripe/create-portal-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
        return
      }
      setPortalError(
        data.error || "Could not open the billing portal. Please try again."
      )
    } catch (err) {
      console.error("Portal error:", err)
      setPortalError(
        "Could not reach the billing portal. Check your connection and try again."
      )
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#1D4ED8]/30 border-t-[#1D4ED8] rounded-full animate-spin" />
      </div>
    )
  }

  const industry = assessment?.industry
  const firstName = getFirstName(profile, user)
  const progress = assessment && totalQuestions > 0
    ? Math.round((responseCount / totalQuestions) * 100) : 0

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />
      <div className="flex-1 max-w-4xl mx-auto px-6 pt-28 pb-20 w-full">
        {/* Activating subscription overlay (shown while polling for the
            post-checkout webhook to land) */}
        {pendingSync && (
          <div className="mb-6 rounded-xl border border-[#1D4ED8]/20 bg-[#EFF6FF] p-5 flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-[#1D4ED8]/30 border-t-[#1D4ED8] rounded-full animate-spin shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">
                Activating your purchase...
              </p>
              <p className="text-xs text-[#475569]">
                Stripe is processing your payment. This usually takes just a few seconds.
              </p>
            </div>
          </div>
        )}

        {/* Welcome Banner */}
        <AnimatePresence>
          {showWelcome && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 rounded-xl border border-[#1D4ED8]/20 bg-[#EFF6FF] p-5 relative"
            >
              <button
                onClick={() => setShowWelcome(false)}
                className="absolute top-3 right-3 text-[#94A3B8] hover:text-[#475569]"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A] mb-2">
                    Welcome to {planLabel || "your plan"}!
                  </h3>
                  <p className="text-xs text-[#475569] mb-2">Here&apos;s what you can do now:</p>
                  <ul className="space-y-1">
                    {(planFeatures || []).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-[#475569]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A]">
              Welcome back, {firstName}
            </h1>
            {industry && (
              <div className="flex items-center gap-2 mt-1.5">
                <Building2 className="w-4 h-4 text-[#94A3B8]" />
                <span className="text-[#475569] text-sm">{industry}</span>
              </div>
            )}
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-[#94A3B8] hover:text-[#475569] transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </motion.div>

        {/* Quick Stats */}
        {assessment?.status === "completed" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm p-5 text-center">
              <p className="text-3xl font-black text-[#0F172A]">{assessment.score}</p>
              <p className="text-[#94A3B8] text-xs mt-1">Security Score</p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm p-5 text-center">
              <p className="text-lg font-bold text-[#475569] truncate">{industry || "N/A"}</p>
              <p className="text-[#94A3B8] text-xs mt-1">Industry</p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm p-5 text-center">
              <p className="text-lg font-bold text-[#475569]">
                {new Date(assessment.completed_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </p>
              <p className="text-[#94A3B8] text-xs mt-1">Last Assessment</p>
            </div>
          </motion.div>
        )}

        {/* Score over time */}
        {allAssessments.some((a) => a.status === "completed" && a.score != null) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mb-8"
          >
            <ScoreTimeline assessments={allAssessments} />
          </motion.div>
        )}

        {/* Your Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.07 }}
          className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm p-6 mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#EFF6FF] flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-[#1D4ED8]" />
            </div>
            <h2 className="text-lg font-bold text-[#0F172A]">Your Plan</h2>
          </div>

          {isPaid ? (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {PLAN_LABELS[plan]}
                    {isPromo ? (
                      <span className="ml-2 text-[10px] font-semibold text-[#0F766E] bg-[#F0FDFA] border border-[#0F766E]/20 px-2 py-0.5 rounded-full">
                        Beta Access
                      </span>
                    ) : (
                      <span className="ml-2 text-[10px] font-semibold text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded-full">
                        Active
                      </span>
                    )}
                  </p>
                  {!isPromo && subscription?.current_period_end && (
                    <p className="text-xs text-[#94A3B8] mt-1">
                      Renews {new Date(subscription.current_period_end).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </p>
                  )}
                  {isPromo && (
                    <p className="text-xs text-[#94A3B8] mt-1">
                      Access granted via beta tester code
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : ownsDocsPack ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  {DOCS_PACK_LABEL}
                  <span className="ml-2 text-[10px] font-semibold text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded-full">
                    Owned
                  </span>
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">
                  One-time purchase, no renewal
                </p>
              </div>
              <Link href="/pricing">
                <Button size="sm" variant="outline">
                  <span className="flex items-center gap-2">
                    Add Business membership <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">You&apos;re on the free plan</p>
                {purchases.length > 0 && (
                  <p className="text-xs text-[#94A3B8] mt-1">
                    {purchases.length} one-time purchase{purchases.length > 1 ? "s" : ""}
                  </p>
                )}
              </div>
              <Link href="/pricing">
                <Button size="sm">
                  <span className="flex items-center gap-2">
                    Upgrade <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Button>
              </Link>
            </div>
          )}

          {/* Account: who, billing, and your data */}
          <div className="mt-5 border-t border-[#E2E8F0] pt-4">
            {user?.email && (
              <p className="text-xs text-[#94A3B8] mb-3">
                Signed in as <span className="font-semibold text-[#475569] break-all">{user.email}</span>
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {isPaid && !isPromo && (
                <Button size="sm" variant="outline" onClick={handleManageBilling}>
                  <span className="flex items-center gap-2">
                    <CreditCard className="w-3.5 h-3.5" /> Manage billing
                  </span>
                </Button>
              )}
              <Link
                href={`${pathFor(plan)}#manage-path`}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <Download className="w-4 h-4" /> Export my path
              </Link>
              <Link
                href={`${pathFor(plan)}#manage-path`}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#475569] hover:bg-[#F1F5F9] hover:text-[#B91C1C]"
              >
                <Trash2 className="w-4 h-4" /> Delete my data
              </Link>
            </div>
            {portalError && (
              <p
                role="alert"
                className="mt-3 text-xs text-[#DC2626] bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg px-3 py-2"
              >
                {portalError}
              </p>
            )}
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#475569]">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#0F766E]" />
              <span>
                Questions you ask the assistant are processed by Anthropic to produce the answer and are not stored by us.
              </span>
            </p>
          </div>
        </motion.div>

        {/* Your Tools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-lg font-bold text-[#0F172A] mb-4">Your Tools</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#1D4ED8]/30 bg-white shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#EFF6FF] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#1D4ED8]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Cyber Audit</h3>
                  <ToolBadge on={access.canTakeAssessment} offLabel="Quick check free" />
                </div>
              </div>
              <p className="text-[#475569] text-xs mb-4">
                Industry-tailored security assessment, including how your team uses AI, with scored results and downloadable reports.
              </p>
              {!assessment && (
                <Link href="/tools/cyber-audit/assessment">
                  <Button size="sm">
                    <span className="flex items-center gap-2">
                      Start Assessment <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Button>
                </Link>
              )}
              {assessment?.status === "in_progress" && (
                <>
                  {totalQuestions > 0 && (
                    <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full mb-3 overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                  )}
                  <Link href="/tools/cyber-audit/assessment">
                    <Button size="sm">
                      <span className="flex items-center gap-2">
                        Continue <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Button>
                  </Link>
                </>
              )}
              {assessment?.status === "completed" && (
                <div className="flex gap-2">
                  <Link href="/tools/cyber-audit/results"><Button size="sm">View Results</Button></Link>
                  <Link href="/tools/cyber-audit/assessment"><Button size="sm" variant="outline">Retake</Button></Link>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#0F766E]/20 bg-white shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#0F766E]/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#0F766E]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Policy Library</h3>
                  <ToolBadge on={access.canAccessPolicies} offLabel="Free to start" />
                </div>
              </div>
              <p className="text-[#475569] text-xs mb-4">
                Generate 9 security policies, including an AI Acceptable Use Policy, customized for your organization.
              </p>
              <Link href="/tools/policies">
                <Button size="sm" variant="outline">
                  <span className="flex items-center gap-2">
                    {policies.length > 0 ? `${policies.length} of 9 done` : "Get started"} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Button>
              </Link>
            </div>

            {/* Incident Response Planner */}
            <div className="rounded-2xl border border-[#DC2626]/20 bg-white shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEE2E2] border border-[#DC2626]/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Incident Response Planner</h3>
                  <ToolBadge on={access.canAccessIRPlan} offLabel="Not in your plan" />
                </div>
              </div>
              <p className="text-[#475569] text-xs mb-4">
                Build, test, and activate your incident response plan, including deepfake fraud and AI data-leak scenarios.
              </p>
              {irPlan ? (
                <div className="mb-3 flex items-center gap-1.5 text-[11px] text-[#059669] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Plan created
                  {irPlan.updated_at && (
                    <span className="text-[#94A3B8] font-normal ml-1">
                      &middot; Updated {new Date(irPlan.updated_at).toLocaleDateString()}
                    </span>
                  )}
                </div>
              ) : null}
              <Link href="/tools/ir-plan">
                <Button size="sm" variant="outline">
                  <span className="flex items-center gap-2">
                    {irPlan ? "Open plan" : "Get started"} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>
          <Link
            href="/tools/ask"
            className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-3.5 shadow-sm hover:border-[#1D4ED8]/40 transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-[#1D4ED8] shrink-0" />
            <span className="text-sm text-[#475569] flex-1">
              <span className="font-bold text-[#0F172A]">Ask Data Hygienics</span>
              {access.canAccessAssistant ? (
                askUsage ? (
                  <>
                    <span className="block text-xs text-[#475569] mt-0.5">
                      {fmt(askUsage.messagesToday)} of {fmt(askUsage.dailyCap)} questions today
                      <span aria-hidden="true"> · </span>
                      <span className="sr-only">, </span>
                      {fmt(askUsage.monthUsed)} of {fmt(askUsage.monthCap)} tokens this month
                    </span>
                  </>
                ) : (
                  ": questions answered from our research."
                )
              ) : (
                ": questions answered from our research, for members."
              )}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
          </Link>
        </motion.div>

        {/* Your Reports */}
        {assessment?.status === "completed" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm p-6 mb-8"
          >
            <h2 className="text-lg font-bold text-[#0F172A] mb-4">Your Reports</h2>
            <div className="grid gap-3">
              <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#1D4ED8]" />
                  <div>
                    <p className="text-sm text-[#0F172A]">Summary Report</p>
                    <p className="text-xs text-[#94A3B8]">{new Date(assessment.completed_at).toLocaleDateString()}</p>
                  </div>
                </div>
                <Link href="/tools/cyber-audit/results">
                  <Button size="sm" variant="outline">
                    {access.canDownloadReports ? "Download" : <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Unlock</span>}
                  </Button>
                </Link>
              </div>
              <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-purple-500" />
                  <div>
                    <p className="text-sm text-[#0F172A]">Remediation Report</p>
                    <p className="text-xs text-[#94A3B8]">{new Date(assessment.completed_at).toLocaleDateString()}</p>
                  </div>
                </div>
                <Link href="/tools/cyber-audit/results">
                  <Button size="sm" variant="outline">
                    {access.canDownloadReports ? "Download" : <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Unlock</span>}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* My Policies */}
        {policies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="bg-white rounded-xl border border-[#E2E8F0] p-6 mb-8 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#0F172A]">My Policies</h2>
              <Link href="/tools/policies" className="text-[#1D4ED8] text-xs font-semibold hover:text-[#1E40AF]">
                View all
              </Link>
            </div>
            <div className="grid gap-3">
              {policies.slice(0, 4).map((p) => (
                <div key={p.policy_type} className="flex items-center justify-between px-4 py-3 rounded-lg bg-[#F8FAFC] border border-[#F1F5F9]">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#1D4ED8]" />
                    <div>
                      <p className="text-sm text-[#0F172A] font-medium capitalize">{p.policy_type.replace(/-/g, " ")}</p>
                      <p className="text-xs text-[#94A3B8]">{new Date(p.updated_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <Link href={`/tools/policies/${p.policy_type}`}
                    className="text-[#1D4ED8] text-xs font-semibold hover:text-[#1E40AF]">
                    Edit
                  </Link>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Industry News */}
        {industry && news.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center">
                <Newspaper className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Trending in {industry} Cybersecurity
                </h2>
                <p className="text-[#94A3B8] text-xs">Updated daily</p>
              </div>
            </div>

            <div className="border-b border-[#E2E8F0] pb-3 mb-3">
              <h3 className="text-sm font-semibold text-[#0F172A] mb-1">{news[0].title}</h3>
              <p className="text-xs text-[#475569] leading-relaxed">{news[0].summary}</p>
            </div>

            {access.canAccessNewsFeed ? (
              <div className="grid gap-3">
                {news.slice(1).map((item) => (
                  <div key={item.id} className="border-b border-[#E2E8F0] pb-3 last:border-0 last:pb-0">
                    <h3 className="text-sm font-semibold text-[#0F172A] mb-1">{item.title}</h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative">
                <div className="filter blur-sm pointer-events-none select-none">
                  {news.slice(1, 3).map((item) => (
                    <div key={item.id} className="border-b border-[#E2E8F0] pb-3 mb-3">
                      <h3 className="text-sm font-semibold text-[#475569] mb-1">{item.title}</h3>
                      <p className="text-xs text-[#94A3B8]">{item.summary}</p>
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Link
                    href="/pricing"
                    className="flex items-center gap-2 bg-white/80 border border-[#E2E8F0] rounded-xl px-5 py-3 text-sm font-semibold text-[#1D4ED8] hover:border-[#1D4ED8]/40 transition-colors shadow-sm"
                  >
                    <Lock className="w-4 h-4" />
                    Subscribe to unlock your industry news feed
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
      <Footer />
    </div>
  )
}
