// The studio's shared facts: the offers and prices, how to reach us, the
// response-time promise, the access rules and the facts about him
// that the About, Work and homepage copy draw on (the studio plan of
// Dec 15, 2026, sections 1, 3 and 5; section and decision numbers below
// refer to it).
//
// Pure data, import-free, so scripts/validate-content.mjs can load it in
// plain Node. Every price on the site lives here and nowhere else. Copy names
// a price by token ("From {ministryFrom}") and renders through fill() in
// lib/studio.js, which also lists every token. Never type a dollar figure
// into copy or JSX. Change a price here, in the offer sheet and in the
// engagement letter together.
//
// The studio pages carry no sources, so they carry no statistics.

export const STUDIO = {
  name: "Data Hygienics",
  legalName: "Data Hygienics, LLC",
  // The footer's opening words. Public copy speaks as "we"; the homepage bio
  // and /about say that "we" is Hunter Montell (owner decision, Dec 17, 2026).
  kicker: "Tech and security help",
  place: "Fort Lauderdale, Florida",
  serviceArea: {
    onSite: "On site in Broward, Miami-Dade and Palm Beach counties",
    remote: "By video call elsewhere in the US",
  },
  // One line the owner edits as his load changes (open decision 6). The
  // pilot takes one project at a time until two are timed (section 9 and the
  // strategy decision of Dec 16, 2026); after that, no more than two
  // (section 7).
  capacity: "Taking on one project at a time",
  // Section 1: say what AI does, what it never does, and who signs.
  ai: {
    short: "AI drafts the paperwork. We make every change ourselves and put our name on it.",
    long: "I use AI to draft account maps, change logs, policies and training notes, and to write code faster. That's how I can offer a fixed price at this size. AI never signs in to your accounts and never decides what gets changed. I do both. My name is on the engagement letter, and when something I set up breaks, I'm the one who answers for it.",
  },
  independence: "Our clients pay us, and nobody else does. We don't take referral fees, use affiliate links or accept sponsors.",
  independenceReadout: "Paid by clients, never by vendors",
}

// How to reach Hunter. `phone` stays null until the owner has a number that
// takes calls and texts; while it is null, ContactPaths hides the
// "Call or text" path everywhere. When it arrives, write it as it should
// read, for example "(954) 555-0100"; lib/studio.js telHref() builds the link.
export const CONTACT = {
  email: "hunter@datahygienics.com",
  phone: null,
  formPath: "/start-a-project",
  urgentPath: "/urgent",
  messagePath: "/contact",
}

// The only response promise the site makes. Never "same day", "urgent",
// "24/7" or "right away" (the validator's Studio section fails on them).
export const RESPONSE = {
  phrase: "by the end of the next business day",
  we: "We reply by the end of the next business day.",
  firstPerson: "I reply by the end of the next business day.",
  readout: "A reply by the end of the next business day",
  notEmergency: "Not an emergency line",
}

// Login bands shared by the Tune-Up and care plan prices. The intake form
// (plan 5.1) can store these keys as `logins_band`, plus its own "more than
// 40" and "not sure" answers. More than 40 gets a written quote.
export const LOGIN_BANDS = [
  { key: "1-10", label: "Up to 10" },
  { key: "11-25", label: "11 to 25" },
  { key: "26-40", label: "26 to 40" },
]
export const QUOTE_ABOVE_LOGINS = 40

// The founding-partner rate (strategy decision of Dec 16, 2026). It is for a
// feedback call, not a review. Copy says, in the same words on /services
// and both Tune-Up pages: "Our founding-partner rate is {founding} off for
// the first three ministries and the first three businesses that take part
// in a 30-minute feedback call after the work. A public review is optional
// and won't affect your price. If you choose to share one, it will say you
// received this rate." Never make a review,
// Google or otherwise, part of the deal. The rate closes when all six places
// are taken or on Jun 30, 2027, whichever comes first. Copy names it as
// {founding}.
export const FOUNDING = {
  percent: 25,
  slots: 3,
  offers: ["ministryTuneUp", "officeTuneUp"],
}

// Payment terms (plan 5.7). Shares are whole numbers out of 100, for
// documents; page copy says "half" rather than printing a percentage.
export const TERMS = {
  paidInFullUnder: 1000,
  halfAndHalfUpTo: 5000,
  customBuildSchedule: [
    { at: "acceptance", share: 40 },
    { at: "design approval", share: 30 },
    { at: "launch", share: 30 },
  ],
  roadmapCreditDays: 60,
  careNoticeDays: 30,
  carePrepaidYearMonths: 10,
}

// The offers, in the order most organizations need them (plan 3.2). Object
// order is the rank: iterate OFFERS to list them. `intakeHref` pre-selects
// the organization type on the form. `imperative` and `audience` are the
// card lines from the homepage outline (plan 3.1). Amounts are whole US
// dollars; `cadence: "month"` marks a monthly price.
export const OFFERS = {
  ministryTuneUp: {
    key: "ministryTuneUp",
    name: "Ministry Tech & Security Tune-Up",
    shortName: "Ministry Tune-Up",
    slug: "ministries",
    path: "/ministries",
    intakeFor: "ministry",
    intakeHref: "/start-a-project?for=ministry",
    imperative: "Keep the keys to your ministry",
    audience: "Churches, ministries and small nonprofits",
    tiers: [
      { band: "1-10", label: "Up to 10", amount: 750 },
      { band: "11-25", label: "11 to 25", amount: 1100 },
      { band: "26-40", label: "26 to 40", amount: 1500 },
    ],
  },
  // Shown as the Business Tune-Up. The key, slug, path and intake value keep
  // "office": they are stored values and public URLs.
  officeTuneUp: {
    key: "officeTuneUp",
    name: "Business Tech & Security Tune-Up",
    shortName: "Business Tune-Up",
    slug: "offices",
    path: "/offices",
    intakeFor: "office",
    intakeHref: "/start-a-project?for=office",
    imperative: "Keep the keys to your business",
    audience: "Small businesses, up to 40 people with logins",
    tiers: [
      { band: "1-10", label: "Up to 10", amount: 1500 },
      { band: "11-25", label: "11 to 25", amount: 2500 },
      { band: "26-40", label: "26 to 40", amount: 3500 },
    ],
  },
  carePlan: {
    key: "carePlan",
    name: "Keep the Keys care plan",
    shortName: "Keep the Keys",
    slug: "keep-the-keys",
    path: "/services#keep-the-keys",
    imperative: "Have us check every month",
    audience: "Organizations that have had a Tune-Up",
    cadence: "month",
    // Priced by the same login bands, one rule, no haggling (open decision 4).
    ministry: [
      { band: "1-10", label: "Up to 10", amount: 150 },
      { band: "11-25", label: "11 to 25", amount: 200 },
      { band: "26-40", label: "26 to 40", amount: 250 },
    ],
    office: [
      { band: "1-10", label: "Up to 10", amount: 300 },
      { band: "11-25", label: "11 to 25", amount: 400 },
      { band: "26-40", label: "26 to 40", amount: 500 },
    ],
  },
  websites: {
    key: "websites",
    name: "Website rescue and setup",
    shortName: "Websites",
    slug: "websites",
    path: "/services#websites",
    imperative: "Move it somewhere you own",
    rescue: { from: 2500, to: 4500 },
    // A paid roadmap starts every custom build, credited to the build if the
    // client goes ahead within TERMS.roadmapCreditDays.
    roadmap: { from: 750, to: 1500 },
    customBuild: { from: 6000, to: 15000 },
    care: { from: 75, to: 150, cadence: "month" },
  },
  aiGroundRules: {
    key: "aiGroundRules",
    name: "AI Ground Rules",
    shortName: "AI Ground Rules",
    slug: "ai-ground-rules",
    path: "/services#ai-ground-rules",
    imperative: "Decide what stays out of AI",
    addOn: { from: 500, to: 900 },
    // On its own, for a business.
    standalone: { from: 1500, to: 2500 },
  },
}

// How client access is handled, generalized from the ministry page for the
// homepage and other studio pages (plan 3.1, section 4). The Tune-Up pages
// keep their own wording for their audience, and the About page tells the
// same rules in the first person (lib/content/about.js): change all four
// together. The care-plan rule (strategy decision of Dec 16, 2026) follows
// the one about removing access, because it is the exception to it.
export const ACCESS_RULES = {
  heading: "You keep the keys",
  items: [
    "We never touch money, card numbers or bank details.",
    "Only your point person can change where deposits and payments go.",
    "We sign in with an account in our own name, or with your point person sitting beside us.",
    "We will never ask for a password by email or text. If a message like that shows up with our name on it, it isn't from us.",
    "If a change could take email or the website down for a while, your point person hears about it first and picks the time.",
    "When the work is done, we remove our own access and confirm it in writing.",
    "If you keep the care plan, the account in our name stays on your map, and you can remove it any time.",
  ],
  // The line under the rules on the homepage and /about. True of the
  // Tune-Up engagement letter, section 5.
  note: "The same rules are written into the engagement letter you sign.",
  passwordLine: "We will never ask for a password by email or text.",
}

// Facts about Hunter for the About, Work and homepage copy. Every line waits
// on the owner's line-by-line confirmation (plan section 9, input 4); pages
// should not show the background lines until `factsConfirmed` is true.
// Past employers are described, never named, and the current employer is
// never named anywhere.
//
// `portrait` is the headshot Hunter supplied on Dec 16, 2026 (his original
// photo, center-cropped to square at 1254x1254; it replaced the Dec 15 file).
// `aspect` and the `focusX`/`focusY` point crop it to 4:5 in CSS, a little left of
// center, so the stucco pillar on the photo's right edge falls outside the
// frame and his face stays centered. Set `aspect` to null to show the whole
// square. Portrait.jsx renders nothing if `portrait` is null.
export const PERSON = {
  name: "Hunter Montell",
  firstName: "Hunter",
  jobTitle: "Founder",
  place: "Fort Lauderdale, Florida",
  portrait: {
    src: "/images/hunter/headshot-2026-12-16.webp",
    alt: "Hunter Montell, founder of Data Hygienics, in a navy sweater outdoors",
    width: 1254,
    height: 1254,
    aspect: "4 / 5",
    // Focus point for the crop, as percentages across and down the photo.
    focusX: 35,
    focusY: 50,
  },
  factsConfirmed: true, // owner confirmed every bio line on 2026-12-15
  dayJob: "By day he builds healthcare software",
  dayJobFirstPerson: "Today I build healthcare software full time",
  hours: "Studio work happens on evenings and weekends",
  background: [
    "Started on an IT help desk",
    "Incident response for a tribal nation with more than 1,700 users",
    "Federal cybersecurity compliance at a government contractor",
    "Two years as the technology advisor to more than 50 businesses at a managed IT provider",
  ],
  credentials: [
    {
      name: "CompTIA Security+",
      url: "https://www.credly.com/badges/f70e05cc-50bd-4ce5-b60c-639e4386ea0e/public_url",
    },
    { name: "B.S. in Computer Information Technology", url: null },
  ],
  frameworks: ["NIST Cybersecurity Framework", "CIS Controls"],
  apps: "Apple developer with first apps in progress",
}
