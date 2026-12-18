// Checks an inquiry against lib/intake/fields.js and shapes the row for
// project_inquiries. The form runs validateStep() before each Next, and the
// API route runs validateInquiry() on everything it receives, so the server
// never trusts the browser. Error messages are plain words, shown beside the
// field they belong to.
//
// Relative imports only, so a plain `node` script can test it.
import { normalizeDomain } from "../email-check/domain.js"
import { QUESTIONS, STEPS, URGENT_QUESTIONS, SOURCES, cleanRef, showsBudget } from "./fields.js"

export const KINDS = ["project", "urgent"]

// Below these times from the form opening to the send, no person could have
// filled it in, so the submission is treated as automated. The form sends
// `elapsed_ms`; a missing value is allowed, so an odd browser never loses a
// real inquiry (the honeypot and the rate limit still apply).
export const MIN_FILL_MS = { project: 3000, urgent: 2000 }

// The hidden field a person never sees. Named so no browser autofills it.
export const HONEYPOT_FIELD = "leave_blank"

export const MESSAGES = {
  needs: "Pick at least one. If nothing fits, \"Not sure\" is a fine answer.",
  org_type: "Pick the closest one. \"Other\" is fine too.",
  logins_band: "Pick the closest range, or \"Not sure\".",
  timeline: "Pick one. \"Just looking for now\" is a fine answer.",
  choice: "Pick one of these.",
  name: "Add your name so we know who we're talking to.",
  org_name: "Add your organization's name.",
  email: "Add your email address so we can write back.",
  emailInvalid: "That email address doesn't look right. It should look like name@example.org.",
  phoneInvalid: "That number looks too short. Check it, or leave this box empty.",
  phoneNeeded: "Add a phone number, or choose Email below and we'll write instead.",
  contact: "Add an email address or a phone number so we can reach you.",
  what_happened: "Add a line about what happened.",
  tooLong: (max) => `That's more than this box holds. Keep it under ${max} characters.`,
}

// The HTML standard's own pattern for an email address, with a dot required
// in the domain. No spaces, commas or angle brackets get through, so an
// address can never turn into a list of recipients.
const EMAIL =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g

// One line of text: control characters and line breaks become spaces.
export function oneLine(value) {
  if (typeof value !== "string") return ""
  return value.replace(CONTROL, " ").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim()
}

// A text box: line breaks kept, other control characters dropped.
export function multiLine(value) {
  if (typeof value !== "string") return ""
  return value.replace(/\r\n?/g, "\n").replace(CONTROL, "").replace(/\n{3,}/g, "\n\n").trim()
}

export function isEmail(value) {
  return typeof value === "string" && value.length <= 254 && EMAIL.test(value)
}

// Any format is accepted; it only needs enough digits to dial.
export function phoneDigits(value) {
  return String(value || "").replace(/\D/g, "").length
}

function choiceValues(field) {
  return QUESTIONS[field].choices.map((choice) => choice.value)
}

function checkChoice(field, value, errors) {
  const question = QUESTIONS[field]
  if (value === undefined || value === null || value === "") {
    if (question.required) errors[field] = MESSAGES[field] || MESSAGES.choice
    return null
  }
  if (typeof value !== "string" || !choiceValues(field).includes(value)) {
    errors[field] = MESSAGES[field] || MESSAGES.choice
    return null
  }
  return value
}

function checkText(field, value, errors, { multi = false, questions = QUESTIONS } = {}) {
  const question = questions[field]
  const text = multi ? multiLine(value) : oneLine(value)
  if (!text) {
    if (question.required) errors[field] = MESSAGES[field] || MESSAGES.choice
    return null
  }
  if (text.length > question.max) {
    errors[field] = MESSAGES.tooLong(question.max)
    return null
  }
  return text
}

// Needs in the order the form lists them, known values only, no repeats.
function checkNeeds(value, errors) {
  const list = Array.isArray(value) ? value : []
  const known = choiceValues("needs")
  const needs = known.filter((need) => list.includes(need))
  if (needs.length === 0 || list.some((need) => !known.includes(need))) {
    errors.needs = MESSAGES.needs
    return []
  }
  return needs
}

// The domain is optional and only helps Hunter prepare, so it never blocks a
// send: a clean domain is stored when one can be read, otherwise what the
// visitor typed.
function checkDomain(value, errors) {
  const text = checkText("domain", value, errors)
  if (!text) return null
  const domain = normalizeDomain(text)
  return domain.ok ? domain.domain : text
}

// The project form, all fields or one step's. Returns { field: message }.
function projectErrors(answers, fields) {
  const errors = {}
  const value = {}
  const wanted = new Set(fields)
  const a = answers && typeof answers === "object" ? answers : {}

  if (wanted.has("needs")) value.needs = checkNeeds(a.needs, errors)
  for (const field of ["org_type", "logins_band", "email_host", "sensitive_data", "timeline", "approvers", "reach_by", "heard_from"]) {
    if (wanted.has(field)) value[field] = checkChoice(field, a[field], errors)
  }
  if (wanted.has("budget_band")) {
    // Asked only where it's shown; dropped everywhere else.
    value.budget_band = showsBudget({ needs: Array.isArray(a.needs) ? a.needs : [], org_type: a.org_type })
      ? checkChoice("budget_band", a.budget_band, errors)
      : null
  }
  if (wanted.has("name")) value.name = checkText("name", a.name, errors)
  if (wanted.has("org_name")) value.org_name = checkText("org_name", a.org_name, errors)
  if (wanted.has("email")) {
    const email = checkText("email", a.email, errors)
    if (email && !isEmail(email)) errors.email = MESSAGES.emailInvalid
    value.email = errors.email ? null : email
  }
  if (wanted.has("domain")) value.domain = checkDomain(a.domain, errors)
  if (wanted.has("phone")) {
    const phone = checkText("phone", a.phone, errors)
    if (phone && phoneDigits(phone) < 7) errors.phone = MESSAGES.phoneInvalid
    value.phone = errors.phone ? null : phone
    if (wanted.has("reach_by") && !phone && !errors.phone && (a.reach_by === "call" || a.reach_by === "text")) {
      errors.phone = MESSAGES.phoneNeeded
    }
  }
  if (wanted.has("notes")) value.notes = checkText("notes", a.notes, errors, { multi: true })
  return { errors, value }
}

// Errors for one form step (1, 2 or 3), for the form's Next button.
export function validateStep(answers, step) {
  const fields = STEPS.find((s) => s.number === step)?.fields || []
  return projectErrors(answers, fields).errors
}

// The first step that holds an error, so the form can go back to it.
export function stepWithError(errors) {
  for (const step of STEPS) {
    if (step.fields.some((field) => errors[field])) return step.number
  }
  return null
}

function validateUrgent(body) {
  const errors = {}
  const name = checkText("name", body.name, errors, { questions: URGENT_QUESTIONS })
  const contactText = checkText("contact", body.contact, errors, { questions: URGENT_QUESTIONS })
  const notes = checkText("what_happened", body.what_happened, errors, { questions: URGENT_QUESTIONS })
  let email = null
  let phone = null
  if (contactText) {
    if (contactText.includes("@")) {
      if (isEmail(contactText)) email = contactText
      else errors.contact = MESSAGES.emailInvalid
    } else if (phoneDigits(contactText) >= 7) {
      phone = contactText
    } else {
      errors.contact = MESSAGES.contact
    }
  } else if (!errors.contact) {
    errors.contact = MESSAGES.contact
  }
  if (Object.keys(errors).length) return { ok: false, errors }
  return {
    ok: true,
    value: {
      kind: "urgent",
      source: "direct",
      // The /urgent form doesn't send a tag today; one that arrives is kept.
      ref: cleanRef(body.ref),
      needs: ["urgent"],
      name,
      email,
      phone,
      reach_by: email ? "email" : "call",
      notes,
    },
  }
}

// The whole submission, as the API route receives it. Returns
// { ok: true, value } with clean, known values only, or { ok: false, errors }.
// A `ref` that isn't a safe tag (cleanRef in fields.js) is dropped, never an
// error: the visitor didn't type it and can't fix it.
export function validateInquiry(body) {
  const b = body && typeof body === "object" && !Array.isArray(body) ? body : {}
  const kind = b.kind === undefined ? "project" : b.kind
  if (!KINDS.includes(kind)) return { ok: false, errors: { form: "Unknown form." } }
  if (kind === "urgent") return validateUrgent(b)

  const { errors, value } = projectErrors(b, STEPS.flatMap((step) => step.fields))
  if (Object.keys(errors).length) return { ok: false, errors }
  const source = typeof b.source === "string" && SOURCES.includes(b.source) ? b.source : "direct"
  return { ok: true, value: { kind: "project", source, ref: cleanRef(b.ref), ...value } }
}

// Signs of an automated submission: the hidden field filled in, or a form
// finished faster than a person could. Returns the reason, or null.
export function botReason(body) {
  const b = body && typeof body === "object" ? body : {}
  const trap = b[HONEYPOT_FIELD]
  if (typeof trap === "string" ? trap.trim() !== "" : trap !== undefined && trap !== null) return "honeypot"
  const kind = b.kind === "urgent" ? "urgent" : "project"
  const elapsed = Number(b.elapsed_ms)
  if (b.elapsed_ms !== undefined && b.elapsed_ms !== null && Number.isFinite(elapsed) && elapsed >= 0 && elapsed < MIN_FILL_MS[kind]) {
    return "too_fast"
  }
  return null
}

// The row for project_inquiries. `id` is made by the route so the
// notification email and the row carry the same reference. `notified`
// records whether Hunter's notification went out, so a row whose email
// failed can be found in the table editor.
export function inquiryRow(value, { id, notified }) {
  return {
    id,
    kind: value.kind,
    source: value.source || "direct",
    ref: value.ref ?? null,
    needs: value.needs || [],
    org_type: value.org_type ?? null,
    logins_band: value.logins_band ?? null,
    email_host: value.email_host ?? null,
    sensitive_data: value.sensitive_data ?? null,
    timeline: value.timeline ?? null,
    budget_band: value.budget_band ?? null,
    approvers: value.approvers ?? null,
    name: value.name,
    org_name: value.org_name ?? null,
    email: value.email ?? null,
    domain: value.domain ?? null,
    phone: value.phone ?? null,
    reach_by: value.reach_by ?? null,
    heard_from: value.heard_from ?? null,
    notes: value.notes ?? null,
    notified: Boolean(notified),
  }
}

// The columns added by supabase/migrations/20261216_project_inquiries_ref.sql.
// Until the owner runs that migration, an insert that names them fails, so
// deliverInquiry() (lib/intake/email.js) tries once more with the row from
// rowWithoutAddedColumns(). Hunter's email still carries all three answers.
// Once the migration has run everywhere, this fallback can go.
export const ADDED_COLUMNS = ["ref", "heard_from", "sensitive_data"]
export const ADDED_COLUMNS_MIGRATION = "supabase/migrations/20261216_project_inquiries_ref.sql"

export function rowWithoutAddedColumns(row) {
  return Object.fromEntries(Object.entries(row).filter(([key]) => !ADDED_COLUMNS.includes(key)))
}

// Whether a failed insert failed because a column doesn't exist: PostgREST's
// PGRST204 ("Could not find the 'ref' column of 'project_inquiries' in the
// schema cache") or Postgres's 42703 ("column ... does not exist"). `result`
// is what insertRow() returned: { ok: false, error, code? }.
export function isMissingColumn(result) {
  if (!result || result.ok) return false
  if (result.code === "PGRST204" || result.code === "42703") return true
  return /could not find the '[^']*' column|column "?[^"\s]*"? (of relation "?[^"\s]*"? )?does not exist/i.test(
    String(result.error || "")
  )
}

// The visitor's first name for a greeting, or null when the name doesn't
// start with something that reads as one.
export function firstName(name) {
  const first = oneLine(name).split(" ")[0] || ""
  return /^\p{L}[\p{L}\p{M}'’.-]{0,39}$/u.test(first) ? first : null
}
