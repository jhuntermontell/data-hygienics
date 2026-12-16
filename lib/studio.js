// Formatting and token filling for the studio pages. Prices and contact
// details live in lib/content/studio.js; copy names them by token and this
// file swaps the tokens in:
//
//   fill("Care plans start at {careMinistryFrom} a month.")
//   // "Care plans start at $150 a month."
//
// Relative imports only, so scripts/validate-content.mjs can load this file
// in plain Node and check every token used in studio copy.
import { CONTACT, FOUNDING, OFFERS, TERMS } from "./content/studio.js"

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

// Whole US dollars: 1100 becomes "$1,100".
export function formatUsd(amount) {
  return usd.format(amount)
}

// "$2,500 to $4,500". Ranges read as words, never a dash.
export function formatUsdRange({ from, to }) {
  return `${usd.format(from)} to ${usd.format(to)}`
}

// A tel: link for a phone number written however it should read. Ten US
// digits get the +1 country code.
export function telHref(phone) {
  const digits = String(phone || "").replace(/\D/g, "")
  if (digits.length === 10) return `tel:+1${digits}`
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`
  return `tel:${digits}`
}

const { ministryTuneUp: ministry, officeTuneUp: office, carePlan: care, websites, aiGroundRules: ai } = OFFERS
const lowest = (rows) => Math.min(...rows.map((row) => row.amount))
const highest = (rows) => Math.max(...rows.map((row) => row.amount))

// Every price copy may name, as a whole-dollar amount. Add a token here
// before using it in copy; the validator warns on any token it can't find.
export const PRICE_TOKENS = Object.freeze({
  // Tech & Security Tune-Up, by login band
  ministryFrom: lowest(ministry.tiers),
  ministryTier1: ministry.tiers[0].amount,
  ministryTier2: ministry.tiers[1].amount,
  ministryTier3: ministry.tiers[2].amount,
  officeFrom: lowest(office.tiers),
  officeTier1: office.tiers[0].amount,
  officeTier2: office.tiers[1].amount,
  officeTier3: office.tiers[2].amount,
  // Keep the Keys care plan, a month
  careFrom: Math.min(lowest(care.ministry), lowest(care.office)),
  careMinistryFrom: lowest(care.ministry),
  careMinistryTo: highest(care.ministry),
  careOfficeFrom: lowest(care.office),
  careOfficeTo: highest(care.office),
  // Website rescue and setup
  rescueFrom: websites.rescue.from,
  rescueTo: websites.rescue.to,
  roadmapFrom: websites.roadmap.from,
  roadmapTo: websites.roadmap.to,
  buildFrom: websites.customBuild.from,
  buildTo: websites.customBuild.to,
  siteCareFrom: websites.care.from,
  siteCareTo: websites.care.to,
  // AI Ground Rules
  aiAddOnFrom: ai.addOn.from,
  aiAddOnTo: ai.addOn.to,
  aiAloneFrom: ai.standalone.from,
  aiAloneTo: ai.standalone.to,
  // Payment terms: a fixed fee under this is paid in full when signed
  paidInFullUnder: TERMS.paidInFullUnder,
})

// Tokens that aren't dollar amounts. {founding} is the only way a percentage
// reaches studio copy. {phone} exists only once CONTACT.phone is set, so copy
// that names it must sit behind the same check ContactPaths makes.
export const TEXT_TOKENS = Object.freeze({
  founding: `${FOUNDING.percent}%`,
  email: CONTACT.email,
  ...(CONTACT.phone ? { phone: CONTACT.phone } : {}),
})

// Every token fill() knows, plus {phone} while the number is still to come.
export const TOKEN_NAMES = Object.freeze([...new Set([...Object.keys(PRICE_TOKENS), ...Object.keys(TEXT_TOKENS), "phone"])])

export const TOKEN = /\{([A-Za-z][A-Za-z0-9]*)\}/g

// Swaps every known {token} in a string. `extra` adds tokens for one call,
// such as a visitor's first name on the thank-you page. An unknown token is
// left as written, so it shows up in review instead of vanishing.
export function fill(text, extra = {}) {
  if (typeof text !== "string") return text
  return text.replace(TOKEN, (match, name) => {
    if (Object.hasOwn(extra, name)) return String(extra[name])
    if (Object.hasOwn(TEXT_TOKENS, name)) return TEXT_TOKENS[name]
    if (Object.hasOwn(PRICE_TOKENS, name)) return usd.format(PRICE_TOKENS[name])
    return match
  })
}

// fill() over every string in a content object, returning a copy. Pages call
// it once on their content module and render the result.
export function fillDeep(value, extra = {}) {
  if (typeof value === "string") return fill(value, extra)
  if (Array.isArray(value)) return value.map((item) => fillDeep(item, extra))
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fillDeep(item, extra)]))
  }
  return value
}
