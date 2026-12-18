// The About page (/about): Hunter Montell's story in his own words (the
// studio plan of Dec 15, 2026, sections 1 and 3.4).
//
// Voice (owner decision, Dec 17, 2026): every other public page speaks as
// "we". This page is the full bio, in Hunter's first person "I", and the hero
// lede says plainly that the site's "we" is him. His name stays out of the H1;
// the lede names him once, and the photo's label names him again.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it. The
// page also renders shared facts straight from lib/content/studio.js, so they
// have one home: the AI paragraph (STUDIO.ai.long), the capacity line
// (STUDIO.capacity), the service area, the response promise (RESPONSE), the
// credentials, background list and app line (PERSON), and the access rules'
// heading and the sentence under them (ACCESS_RULES.heading and .note).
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
  // The one page title that names him: this page is the bio, and it is
  // where a search for his name should land.
  metaTitle: "About Hunter Montell | Data Hygienics",
  metaDescription:
    "Data Hygienics is one person, Hunter Montell, in Fort Lauderdale. He puts small organizations' accounts back in their own name and locks them down, at a fixed price.",

  // The lede carries the full name (once on the first screen, plus the
  // photo's label), so the statement doesn't. No eyebrow: the statement
  // already says what the page is.
  hero: {
    statement: "The person who does the work",
    lede:
      "I'm Hunter Montell. I run Data Hygienics by myself from Fort Lauderdale, Florida, so whenever the rest of the site says “we,” it means me. If you hire me, you'll deal with me and nobody else.",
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
      "My first job in IT was on a help desk. I was promoted from there into incident response for a tribal nation with more than 1,700 users, which meant I was one of the people they called when something went wrong.",
      "After that I worked on federal cybersecurity compliance for a government contractor. Then I spent two years at a managed IT provider as the technology advisor to more than 50 businesses.",
    ],
    // The general version production shows until then. It says no more than
    // the live /ministries page already does.
    safe: [
      "Before this, I worked in incident response and federal cybersecurity, and I spent years at an IT provider advising small organizations on their security.",
    ],
    // The public day-job wording (plan section 1), always shown.
    now: "By day I build healthcare software, and Data Hygienics gets my evenings and weekends.",
  },

  seeing: {
    heading: "What I kept seeing",
    // Hunter's own line from the earlier About page, kept word for word.
    quote: "I have watched capable, intelligent business leaders get talked into solutions they did not need.",
    body: [
      "The organizations that got hurt had usually lost track of who held the keys. The web address was registered to a volunteer nobody had heard from in years. An admin login left with an employee. Someone emailed new bank details for a vendor, and nobody picked up the phone to check.",
      "None of that gets fixed by buying another product. It takes a few weeks of careful, unglamorous work, and it's the part of the job I like most.",
    ],
  },

  // The body is STUDIO.ai.long in lib/content/studio.js.
  ai: {
    heading: "How I use AI",
  },

  howIWork: {
    heading: "How I work",
    // STUDIO.capacity, the readout under this column, gives the number.
    projects: "I keep the number of projects small. Evenings and weekends only stretch so far.",
    // Follows RESPONSE.firstPerson on the page.
    notEmergency: "So I'm the wrong person to call in an emergency, but I can point you to the right one.",
    urgentLink: "Something wrong right now? See who to call first",
    price: "The price is fixed, and you'll have it in writing before I start.",
    // ACCESS_RULES.items in lib/content/studio.js, told in the first person.
    // Same rules, same order: change both together.
    accessRules: [
      "I never touch money, card numbers or bank details.",
      "Only your point person can change where deposits and payments go.",
      "I sign in with an account in my own name, or with your point person sitting beside me.",
      "I will never ask for a password by email or text. If a message like that shows up with my name on it, it isn't from me.",
      "If a change could take email or the website down for a while, your point person hears about it first and picks the time.",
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
    // STUDIO.independence, in the first person.
    independence:
      "My clients pay me, and nobody else does. I don't take referral fees, use affiliate links or accept sponsors.",
  },

  library: {
    heading: "Free tools and guides",
    body:
      "Before this was a studio, it was a field guide. The free tools and guides I built for it are still here, and I keep them up to date.",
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
    body: "Bring whatever's been bothering you. You don't need to prepare anything, and you don't need to know the technical words for it.",
    form: { label: "Book a free call" },
    secondary: { label: "See the work first", href: "/work" },
  },
}
