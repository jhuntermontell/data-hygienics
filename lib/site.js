// Brand, navigation, and audience configuration shared by the shell
// (Navbar, Footer, hubs, metadata).
//
// Terminology lives in SITE.terms. "AI" is the public term; "SI"
// (superintelligence) is seeded only in the glossary, the stance explainer
// (/digital-sovereignty/ai-or-si-what-we-call-it) and the Digital
// Sovereignty hub's glossary teaser (app/components/GlossaryTeaser.jsx),
// which shows the AI and SI entries side by side. Keep the stance explainer
// out of the Home and Business hubs (lib/library.js STANCE_EXPLAINER_SLUG).
// If that stance changes, flip showAltInBrand and revisit those three places
// rather than rewriting copy site-wide.

export const SITE = {
  name: "Data Hygienics",
  url: "https://datahygienics.com",
  tagline: "Security, in order.",
  headline: "Know who holds your keys",
  kicker: "Hunter Montell's studio",
  description:
    "Hunter Montell's studio for churches, nonprofits and small businesses. Every account in your organization's name, two-step sign-in on, and email that's harder to forge, at a fixed price in writing.",
  terms: {
    ai: "AI",
    aiLong: "artificial intelligence",
    alt: "SI",
    altLong: "superintelligence",
    showAltInBrand: false,
  },
}

export const AUDIENCES = {
  home: {
    key: "home",
    label: "Home",
    navLabel: "For Home",
    href: "/household",
    description: "Families, parents, remote workers and anyone looking out for an older relative.",
  },
  business: {
    key: "business",
    label: "Business",
    navLabel: "For Business",
    href: "/business",
    description: "Owner-operators and whoever got handed IT at a 1-50 person organization.",
  },
}

export const PILLARS = {
  threats: { key: "threats", label: "Threats" },
  hygiene: { key: "hygiene", label: "Hygiene" },
  sovereignty: { key: "sovereignty", label: "Digital Sovereignty" },
}

// The header, the menu sheet and the footer (studio plan of Dec 15, 2026,
// section 2).
// The bar shows NAV.primary, the Start a project door (NAV.project), Sign in
// or the account menu, then Search and Menu. The menu sheet's three columns
// are NAV.studio, NAV.freeTools and NAV.library.
const THREAT_CHECK = { href: "/check", label: "Threat Check", description: "Is this real?" }
const SIGN_IN = { href: "/tools/cyber-audit/login", label: "Sign in" }

export const NAV = {
  // `exact` keeps "Free tools" from reading as the current page on the
  // member tools that live under /tools.
  primary: [
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/tools", label: "Free tools", exact: true },
  ],
  // The one outlined door in the header and the menu sheet, on every page.
  project: { href: "/start-a-project", label: "Start a project" },
  signIn: SIGN_IN,
  threatCheck: THREAT_CHECK,
  // Legacy name for the Threat Check: app/components/nav/SiteSearch.jsx still
  // links to it as NAV.door. The header door is NAV.project; switch
  // SiteSearch to NAV.threatCheck, then delete this alias.
  door: THREAT_CHECK,
  studio: [
    { href: "/services", label: "Services" },
    { href: "/ministries", label: "Ministry Tune-Up" },
    { href: "/offices", label: "Office Tune-Up" },
    { href: "/services#keep-the-keys", label: "Keep the Keys care plan" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About Hunter" },
    { href: "/start-a-project", label: "Start a project" },
    { href: "/urgent", label: "Something is wrong right now" },
  ],
  freeTools: [
    THREAT_CHECK,
    { href: "/email-check", label: "Email Spoofing Check", description: "Read your domain's email records" },
    { href: "/tools#clear-path", label: "Clear Path", description: "Know what to do, in order" },
    { href: "/map", label: "Home map", description: "See your devices and who controls them" },
    { href: "/tools/cyber-audit", label: "Cyber Audit quick check", description: "Find your gaps in five minutes" },
  ],
  allFreeTools: { href: "/tools", label: "All free tools" },
  library: [
    { href: "/threats", label: "Threat Library", description: "What's reaching homes and businesses now" },
    { href: "/guides", label: "Guides", description: "Setups, step by step, in plain English" },
    { href: "/digital-sovereignty", label: "Digital Sovereignty", description: "Own your data, identity and choices" },
    { href: "/toolkit", label: "Toolkit", description: "Tools we'd use ourselves. No referral fees" },
    { href: "/glossary", label: "Glossary", description: "AI and security terms, decoded" },
    { href: "/controls", label: "Controls Library", description: "The safeguards behind the advice" },
    { href: AUDIENCES.home.href, label: AUDIENCES.home.navLabel, description: "Households, families and remote workers" },
    { href: AUDIENCES.business.href, label: AUDIENCES.business.navLabel, description: "Owners and whoever got handed IT" },
  ],
  // Existing members' tools: the footer's Members column. Membership is not
  // promoted anywhere else.
  memberTools: [
    SIGN_IN,
    { href: "/tools/policies", label: "Policy Library" },
    { href: "/tools/ir-plan", label: "Incident Response Planner" },
    { href: "/tools/ask", label: "Ask" },
    { href: "/pricing", label: "Membership" },
  ],
  // The quiet links at the foot of the menu sheet, after the account links.
  secondary: [
    { href: "/how-it-works", label: "How we work" },
    { href: "/contact", label: "Contact" },
  ],
}

const plain = (links) => links.map(({ href, label }) => ({ href, label }))

export const FOOTER_COLUMNS = [
  // About Hunter sits under Company in the footer, so Studio skips it here.
  { title: "Studio", links: plain(NAV.studio.filter(({ href }) => href !== "/about")) },
  { title: "Free tools", links: plain([...NAV.freeTools, NAV.allFreeTools]) },
  { title: "Library", links: plain(NAV.library) },
  { title: "Members", links: plain(NAV.memberTools) },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Hunter" },
      ...NAV.secondary,
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
]
