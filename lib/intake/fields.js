// The studio intake (/start-a-project) and the urgent route's short form
// (/urgent): every question, its exact wording, its choices and the key each
// choice is stored as in project_inquiries (studio plan of Dec 15, 2026,
// section 5.1, and the research report's intake tables). The form, the API
// route (app/api/inquiries), the emails and the thank-you page all read this
// file, so a wording change happens once.
//
// Choice `value`s are stored keys: never rename one. Add a choice by adding
// a value; the database has no CHECK on these columns, so a new choice can't
// break an insert (supabase/migrations/20261216_project_inquiries.sql).
//
// Relative imports only, so lib/intake/validate.js and a plain `node` script
// can load this file. Ranges read as words ("11 to 25"), never a dash, and
// dollar figures come from formatUsd() in lib/studio.js.
import { LOGIN_BANDS, QUOTE_ABOVE_LOGINS } from "../content/studio.js"
import { formatUsd } from "../studio.js"

// ── Step 1: What you need ────────────────────────────────────────────────
// `phrase` restates the choice in the visitor's terms for the thank-you page
// and both emails ("You said you need help with: ..."). Keep phrases free of
// commas where you can: joinWords() switches the whole list to semicolons
// when one has a comma. `urgent` is never submitted by the form: choosing it
// sends the visitor to /urgent at once.
export const NEEDS = [
  {
    value: "accounts",
    label: "Make sure we own and control our accounts",
    phrase: "owning and controlling your accounts",
  },
  {
    value: "scams",
    label: "Stop fake emails and gift-card or payment scams",
    phrase: "stopping fake emails and gift-card or payment scams",
  },
  {
    value: "website",
    label: "Fix or replace our website",
    phrase: "fixing or replacing your website",
  },
  {
    value: "payments",
    label: "Set up online giving, payments or event sign-ups",
    phrase: "setting up online giving and payments",
  },
  {
    value: "ai",
    label: "Set ground rules for how we use AI",
    phrase: "setting ground rules for AI",
  },
  {
    value: "urgent",
    label: "Something is wrong right now (locked out, hacked, money sent)",
    phrase: "something that is wrong right now",
    routesTo: "/urgent",
  },
  {
    value: "not_sure",
    // Labels never end with a period (house rule), so the report's wording
    // loses its last one.
    label: "Not sure. Help me figure it out",
    phrase: "figuring out what you need",
  },
]

export const ORG_TYPES = [
  { value: "church", label: "Church or ministry" },
  { value: "nonprofit", label: "Nonprofit" },
  { value: "business", label: "Business" },
  { value: "other", label: "Other" },
]

// ── Step 2: About your organization ──────────────────────────────────────
// The three priced bands share their keys and labels with LOGIN_BANDS in
// lib/content/studio.js, so a stored band and its wording line up with the
// price table ("Up to 10", "11 to 25", "26 to 40").
export const LOGINS = [
  ...LOGIN_BANDS.map((band) => ({ value: band.key, label: band.label })),
  { value: "more_than_40", label: `More than ${QUOTE_ABOVE_LOGINS}` },
  { value: "not_sure", label: "Not sure" },
]

export const EMAIL_HOSTS = [
  { value: "google", label: "Google (Gmail with our own address)" },
  { value: "microsoft", label: "Microsoft 365 or Outlook" },
  { value: "other", label: "Something else" },
  { value: "not_sure", label: "Not sure" },
]

export const TIMELINES = [
  { value: "asap", label: "As soon as possible" },
  { value: "1_3_months", label: "In the next 1 to 3 months" },
  { value: "later_this_year", label: "Later this year" },
  { value: "just_looking", label: "Just looking for now" },
]

export const BUDGETS = [
  { value: "under_1000", label: `Under ${formatUsd(1000)}` },
  { value: "1000_2500", label: `${formatUsd(1000)} to ${formatUsd(2500)}` },
  { value: "2500_5000", label: `${formatUsd(2500)} to ${formatUsd(5000)}` },
  { value: "5000_10000", label: `${formatUsd(5000)} to ${formatUsd(10000)}` },
  { value: "over_10000", label: `More than ${formatUsd(10000)}` },
  { value: "not_sure", label: "Not sure yet" },
]

export const APPROVERS = [
  { value: "just_me", label: "Just me" },
  { value: "board", label: "A board, committee or pastor" },
  { value: "partner", label: "A business partner" },
  { value: "not_sure", label: "Not sure" },
]

// Patient health information or card numbers (owner's decision of Dec 16,
// 2026, memo section 5, item 6). Either one changes what the work covers:
// the Business Tune-Up's "Not included" list (lib/content/office-tune-up.js)
// names any system that holds health records covered by HIPAA. "Cards" means
// card numbers the organization takes itself (by phone, on paper, on its own
// terminal or system), not payments on a processor's own checkout page.
export const SENSITIVE_DATA = [
  { value: "health", label: "Patient health information" },
  { value: "cards", label: "Card numbers we take ourselves" },
  { value: "both", label: "Both" },
  { value: "neither", label: "Neither" },
  { value: "not_sure", label: "Not sure" },
]

// ── Step 3: How to reach you ─────────────────────────────────────────────
export const REACH_BY = [
  { value: "email", label: "Email" },
  { value: "call", label: "Phone call" },
  { value: "text", label: "Text" },
]

// How the visitor heard about Hunter (same decision). Together with `ref`
// below, this says which channel brings inquiries.
export const HEARD_FROM = [
  { value: "linkedin", label: "LinkedIn" },
  { value: "referral", label: "A friend or colleague" },
  { value: "search", label: "A search engine" },
  { value: "church_network", label: "Our church or ministry network" },
  { value: "event", label: "An event or talk" },
  { value: "other", label: "Other" },
]

// Every question, in form order. `kind`: "multi" (pick any), "single" (pick
// one), "text" (a typed answer). `step` is the form step it sits on.
// `required` drives both the "Required"/"Optional" words and validation.
// `short`, where present, names the question in Hunter's email and the
// "Copy my answers" text instead of the full label.
export const QUESTIONS = {
  needs: { step: 1, kind: "multi", required: true, label: "What do you need help with?", hint: "Pick as many as fit.", choices: NEEDS },
  org_type: { step: 1, kind: "single", required: true, label: "What kind of organization is it?", choices: ORG_TYPES },
  logins_band: {
    step: 2,
    kind: "single",
    required: true,
    label: "About how many people have a login?",
    hint: "Count staff, volunteers and contractors. A rough guess is fine.",
    choices: LOGINS,
  },
  email_host: { step: 2, kind: "single", required: false, label: "What do you use for email?", choices: EMAIL_HOSTS },
  sensitive_data: {
    step: 2,
    kind: "single",
    required: false,
    label: "Does your organization keep patient health information or take card numbers itself?",
    short: "Patient health information or card numbers",
    hint: "We ask because either one changes what the work covers. The Business Tune-Up leaves out any system that holds health records covered by HIPAA (the federal health privacy law). Card payments made on a payment company's own checkout page, such as online giving, don't count.",
    choices: SENSITIVE_DATA,
  },
  timeline: { step: 2, kind: "single", required: true, label: "When would you like this done?", choices: TIMELINES },
  budget_band: { step: 2, kind: "single", required: false, label: "Do you have a budget in mind?", choices: BUDGETS },
  approvers: { step: 2, kind: "single", required: false, label: "Who else needs to say yes?", choices: APPROVERS },
  name: { step: 3, kind: "text", required: true, label: "What's your name?", max: 120 },
  org_name: { step: 3, kind: "text", required: true, label: "What's your organization called?", max: 160 },
  email: { step: 3, kind: "text", required: true, label: "What's your email address?", max: 254 },
  domain: {
    step: 3,
    kind: "text",
    required: false,
    label: "What's your website or email domain?",
    hint: "For example yourchurch.org or yourbusiness.com. With it, we can run a quick check from the outside before we talk.",
    max: 253,
  },
  phone: {
    step: 3,
    kind: "text",
    required: false,
    label: "What's a good phone number?",
    hint: "Only if you'd rather talk or text. We never share it.",
    max: 40,
  },
  reach_by: { step: 3, kind: "single", required: false, label: "How should we reach you?", choices: REACH_BY },
  heard_from: { step: 3, kind: "single", required: false, label: "How did you hear about us?", choices: HEARD_FROM },
  notes: { step: 3, kind: "text", required: false, label: "Anything else we should know?", max: 2000 },
}

export const STEPS = [
  { number: 1, label: "1 of 3: What you need", fields: ["needs", "org_type"] },
  {
    number: 2,
    label: "2 of 3: About your organization",
    fields: ["logins_band", "email_host", "sensitive_data", "timeline", "budget_band", "approvers"],
  },
  {
    number: 3,
    label: "3 of 3: How to reach you",
    fields: ["name", "org_name", "email", "domain", "phone", "reach_by", "heard_from", "notes"],
  },
]

// The urgent route's three fields (plan section 6, block 7). `contact` is
// stored as `email` or `phone`, whichever it looks like; `what_happened`
// is stored in `notes`.
export const URGENT_QUESTIONS = {
  name: { kind: "text", required: true, label: "What's your name?", max: 120 },
  contact: {
    kind: "text",
    required: true,
    label: "How should we reach you?",
    hint: "An email address or a phone number, whichever you'd rather we use.",
    max: 254,
  },
  what_happened: {
    kind: "text",
    required: true,
    label: "What happened?",
    hint: "One line is enough.",
    max: 500,
  },
}

// The budget question shows only where the price isn't already published:
// website, AI and "not sure" needs, or an organization type of Other.
export function showsBudget({ needs = [], org_type } = {}) {
  return needs.some((need) => need === "website" || need === "ai" || need === "not_sure") || org_type === "other"
}

// Website or AI needs without accounts or scams get the longer project call
// (plan 5.1 routing); every other inquiry gets the 20-minute call.
export function callLength(needs = []) {
  const longer = needs.some((need) => need === "website" || need === "ai")
  const tuneUp = needs.some((need) => need === "accounts" || need === "scams")
  return longer && !tuneUp ? "45" : "20"
}

// ── Where the visitor came from ──────────────────────────────────────────
// `?for=` on /start-a-project pre-selects an answer and is stored as
// `source`. Only these values are accepted; anything else counts as
// "direct". `source` matches the intake_started prop in lib/analytics.js.
// Never put personal data in this parameter.
export const FOR_PRESETS = {
  ministry: { source: "ministry", org_type: "church" },
  office: { source: "office", org_type: "business" },
  services: { source: "services" },
  website: { source: "services", needs: ["website"] },
  ai: { source: "services", needs: ["ai"] },
  home: { source: "home" },
  tool: { source: "tool" },
  // The next-step block at the end of a library page for organizations
  // (app/components/studio/StudioNextStep.jsx), so an inquiry shows which
  // landing pages lead to calls.
  library: { source: "library" },
}

export const SOURCES = ["ministry", "office", "services", "home", "tool", "library", "direct"]

// Returns { source, org_type?, needs? } for a raw ?for= value.
export function presetFor(raw) {
  const key = typeof raw === "string" ? raw.trim().toLowerCase() : ""
  if (!Object.hasOwn(FOR_PRESETS, key)) return { source: "direct" }
  const preset = FOR_PRESETS[key]
  return { ...preset, ...(preset.needs ? { needs: [...preset.needs] } : {}) }
}

// `?ref=` on any page is a short tag on the link that brought the visitor,
// such as ?ref=li-page (the LinkedIn company page) or ?ref=li-hunter
// (Hunter's own profile). It is stored as `ref`, separate from `source`.
// app/components/RefCapture.jsx (mounted once in app/layout.js) keeps the
// first one a tab lands with in sessionStorage; the form sends it, and the
// API route checks it again here. Only lowercase letters, digits and hyphens,
// at most 32 characters; anything else is ignored, never stored. The tag is
// never shown on the page. RefCapture.jsx holds a copy of this pattern, so
// the shared shell doesn't load this file: change both together.
export const REF_PATTERN = /^[a-z0-9-]{1,32}$/

// The tag, or null when the value isn't a safe one.
export function cleanRef(raw) {
  return typeof raw === "string" && REF_PATTERN.test(raw) ? raw : null
}

// ── Lookups for emails and the thank-you page ────────────────────────────
const LABELS = Object.fromEntries(
  Object.entries(QUESTIONS)
    .filter(([, question]) => question.choices)
    .map(([key, question]) => [key, Object.fromEntries(question.choices.map((choice) => [choice.value, choice.label]))])
)

export function choiceLabel(field, value) {
  return LABELS[field]?.[value] ?? null
}

// "a, b and c", for the needs line. When any item has a comma of its own,
// the list is joined with semicolons instead ("a; b, c or d; and e"), so the
// reader can still see where each item ends.
export function joinWords(items) {
  if (items.length <= 1) return items.join("")
  const last = items[items.length - 1]
  if (items.some((item) => item.includes(","))) return `${items.slice(0, -1).join("; ")}; and ${last}`
  return `${items.slice(0, -1).join(", ")} and ${last}`
}

// The visitor's needs, restated: "owning and controlling your accounts and
// using AI safely". Unknown keys are skipped.
export function needsPhrase(needs = []) {
  const phrases = NEEDS.filter((need) => needs.includes(need.value)).map((need) => need.phrase)
  return joinWords(phrases)
}

// Every answer as [question, answer] pairs, in form order, skipping blanks.
// Used for Hunter's notification email and for the "Copy my answers" button
// the form shows when a send fails. `answers` uses the stored keys.
export function answerLines(answers = {}) {
  const lines = []
  for (const [field, question] of Object.entries(QUESTIONS)) {
    const raw = answers[field]
    let text = null
    if (question.kind === "multi") {
      const list = Array.isArray(raw) ? raw : []
      text = question.choices.filter((choice) => list.includes(choice.value)).map((choice) => choice.label).join("; ") || null
    } else if (question.kind === "single") {
      text = choiceLabel(field, raw)
    } else if (typeof raw === "string" && raw.trim()) {
      text = raw.trim()
    }
    if (text) lines.push([question.short || question.label.split(",")[0], text])
  }
  return lines
}

// ── Calendar ─────────────────────────────────────────────────────────────
// NEXT_PUBLIC_CAL_LINK_20 and NEXT_PUBLIC_CAL_LINK_45 hold a Cal.com booking
// link, written either as the path ("hunter/20min") or the full address
// ("https://cal.com/hunter/20min"). Returns { calLink, url } or null when
// the value is unset or isn't a cal.com link.
export const CAL_ORIGIN = "https://cal.com"
const CAL_PATH = /^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/

export function parseCalLink(value) {
  if (typeof value !== "string") return null
  let path = value.trim()
  if (!path) return null
  if (/^https?:\/\//i.test(path)) {
    let url
    try {
      url = new URL(path)
    } catch {
      return null
    }
    if (url.protocol !== "https:" || !["cal.com", "www.cal.com", "app.cal.com"].includes(url.hostname)) return null
    path = url.pathname
  }
  path = path.replace(/^\/+|\/+$/g, "")
  if (!CAL_PATH.test(path)) return null
  return { calLink: path, url: `${CAL_ORIGIN}/${path}` }
}

// The call to offer for an inquiry, given the parsed links
// ({ 20: parseCalLink(...), 45: parseCalLink(...) }): the 45-minute project
// call for website or AI work when that link exists, otherwise the 20-minute
// call. Returns { length, calLink, url }, or null when there is no calendar.
export function bookingFor(needs, cal) {
  if (callLength(needs) === "45" && cal?.[45]) return { length: "45", ...cal[45] }
  if (cal?.[20]) return { length: "20", ...cal[20] }
  return null
}

// ── The hand-off from the form to the thank-you page ─────────────────────
// The form writes this to sessionStorage on success and the thank-you page
// reads it once, then removes it. Nothing personal goes in a URL.
export const HANDOFF_KEY = "dh.intake.thanks"
