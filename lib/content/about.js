// The About page (/about): Hunter Montell's story in his own words (the
// studio plan of Dec 15, 2026, sections 1 and 3.4). First person throughout;
// every other studio page speaks of Hunter in the third person.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it. The
// page also renders shared facts straight from lib/content/studio.js, so they
// have one home: the AI paragraph (STUDIO.ai.long), the capacity line
// (STUDIO.capacity), the service area, the response promise (RESPONSE), the
// credentials, background list and app line (PERSON), and the access rules'
// eyebrow, heading and readout (ACCESS_RULES).
//
// One line is third person on purpose: `faith`, the company's faith
// statement, which reads the same here as everywhere else it appears.
//
// Unconfirmed facts. The specific biographical claims (the 1,700-user figure,
// "more than 50 businesses", the role descriptions) live in `story.confirmed`
// here and in PERSON.background. The page shows them only once
// PERSON.factsConfirmed is true, or in local review with
// NEXT_PUBLIC_SHOW_DRAFTS=1, where they carry the draft note. Until then,
// production shows `story.safe`: the general line already live on /ministries,
// told in the first person. Past employers are described, never named, and
// the current employer is never named at all.
//
// No sources, so no statistics. No em dashes, and no heading or label ends
// with a period.

export const ABOUT = {
  metaTitle: "About Hunter Montell | Data Hygienics",
  metaDescription:
    "Hunter Montell runs Data Hygienics from Fort Lauderdale: fixed-price, hands-on work that puts a small organization's accounts in its own name.",

  // The lede carries the full name (naming rules: once on the first screen,
  // plus the photo's label), so the eyebrow doesn't repeat it.
  hero: {
    eyebrow: "About",
    statement: "One person, start to finish",
    lede:
      "I'm Hunter Montell. I run Data Hygienics on my own from Fort Lauderdale, Florida. If you hire me, I'm the one on the first call, I do the work myself, and I walk you through it at the end.",
  },

  // Shown in local review, beside any line that waits on the owner's
  // confirmation.
  draftNote: "Draft: shown in local review only, until Hunter confirms these facts",

  story: {
    heading: "How I got here",
    // The specific version (plan 3.4). Needs the owner's line-by-line
    // confirmation (plan section 9, input 4) before PERSON.factsConfirmed
    // flips to true.
    confirmed: [
      "I started on an IT help desk and was promoted into incident response for a tribal nation with more than 1,700 users. From there I worked in federal cybersecurity compliance at a government contractor, then spent two years as the technology advisor to more than 50 businesses at a managed IT provider.",
    ],
    // The general version production shows until then. It says no more than
    // the live /ministries page already does.
    safe: [
      "I've worked in incident response and in federal cybersecurity, and I spent years advising small organizations on security at an IT provider.",
    ],
    // The public day-job wording (plan section 1), always shown.
    now: "Today I build healthcare software full time, and I run this studio on evenings and weekends.",
  },

  seeing: {
    heading: "What I kept seeing",
    // Hunter's own line from the earlier About page.
    quote: "I have watched capable, intelligent business leaders get talked into solutions they did not need.",
    body: [
      "The organizations that got hurt were rarely missing an expensive product. They had lost track of who held the keys: a domain in a former volunteer's name, an admin login that left with an employee, a payment change nobody checked by phone.",
      "That can be fixed in a few weeks, and it's the work I enjoy most.",
    ],
  },

  // The body is STUDIO.ai.long in lib/content/studio.js.
  ai: {
    eyebrow: "AI and accountability",
    heading: "How I use AI",
  },

  howIWork: {
    heading: "How I work",
    projects: "I take a small number of projects at a time.",
    // Follows RESPONSE.firstPerson on the page.
    notEmergency: "I'm not an emergency line, and I'll point you to one if that's what you need.",
    urgentLink: "Something wrong right now? See who to call first",
    price: "Every price is fixed and in writing before I start.",
    // ACCESS_RULES.items in lib/content/studio.js, told in the first person.
    // Same rules, same order: change both together.
    accessRules: [
      "I never handle money, card data or bank details.",
      "Only your point person can change where deposits and payments go.",
      "I sign in with my own named account, or with your point person sitting beside me.",
      "I will never ask for a password by email or text. If a message like that arrives with my name on it, it isn't from me.",
      "If a change could interrupt your email or website, your point person hears about it first and picks the time.",
      "When the work is done, I remove my own access and confirm it in writing.",
      "If you keep the care plan, my named account stays on your map, and you can remove it any time.",
    ],
    servicesLink: { label: "See services and prices", href: "/services" },
  },

  background: {
    heading: "Background",
    // PERSON.background, shown under the same rule as story.confirmed.
    workedHeading: "Where I've worked",
    credentialsHeading: "Credentials",
    credentialLink: "Check it on Credly",
    frameworks:
      "Experience with the NIST Cybersecurity Framework (from the National Institute of Standards and Technology) and the CIS Controls (from the Center for Internet Security)",
    independenceHeading: "Independence",
    independence:
      "I sell my own time and my own tools. I take no referral fees, use no affiliate links and accept no sponsorships.",
  },

  library: {
    heading: "Free tools and guides",
    body:
      "Before this was a studio, it was a field guide. The free tools and guides I built and maintain are still here, and they're still free.",
    primary: { label: "See the free tools", href: "/tools" },
    secondary: { label: "How the research is done", href: "/how-it-works" },
  },

  // The faith statement (strategy decision of Dec 16, 2026, open decision 2),
  // shown just before the closing. It is deliberately in the third person,
  // the one exception on this first-person page: it is the company's
  // statement, word for word as the decision gives it for this page and the
  // LinkedIn About, so don't rewrite it as "I" or "we".
  faith: {
    label: "Faith",
    body:
      "Data Hygienics is a Christian company. Hunter works with organizations of any faith or none, at the same prices and with the same care.",
  },

  // The call may run 20 or 45 minutes depending on the need, so the closing
  // names no length. `form.label` is the site's one intake button label; the
  // link keeps ContactPaths' default address (CONTACT.formPath).
  closing: {
    heading: "Start with a free call",
    body: "There's nothing to prepare, and you don't need any technical knowledge.",
    form: { label: "Book a free call" },
    secondary: { label: "See the work first", href: "/work" },
  },
}
