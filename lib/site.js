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

// `tagline` is the studio's promise: the default title, the footer's display
// line and the site share card (app/components/libraryHelpers.js
// SITE_OG_CARD). `libraryTagline` is the old field guide's line, kept for
// the library's fallback share card (entryOgCard). `description` is the
// homepage and default description: 155 characters or fewer. It never
// promises "every account": nobody can prove a complete inventory, so we map
// the accounts an organization depends on (strategy decision of Dec 16,
// 2026).
export const SITE = {
  name: "Data Hygienics",
  url: "https://datahygienics.com",
  tagline: "Know who holds your keys",
  libraryTagline: "Security, in order",
  headline: "Know who holds your keys",
  kicker: "Tech and security help",
  description:
    "We map the accounts your nonprofit or small business depends on, put each one back in your name and lock it down, for a fixed price in writing.",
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
    description: "Owner-operators and whoever got handed IT at a 1 to 50 person organization.",
  },
}

export const PILLARS = {
  threats: { key: "threats", label: "Threats" },
  hygiene: { key: "hygiene", label: "Hygiene" },
  sovereignty: { key: "sovereignty", label: "Digital Sovereignty" },
}

// The header, the menu sheet and the footer (studio plan of Dec 15, 2026,
// section 2).
// The bar shows NAV.primary, the "Book a free call" door (NAV.project, which
// opens the intake form at /start-a-project), Sign in or the account menu,
// then Search and Menu. The menu sheet's three columns are NAV.studio,
// NAV.freeTools and NAV.library. "Book a free call" is the one label for the
// intake form everywhere; the URL stays /start-a-project.
const THREAT_CHECK = { href: "/check", label: "Threat Check", description: "Is this real?" }
const SIGN_IN = { href: "/tools/cyber-audit/login", label: "Sign in" }

export const NAV = {
  // The bar leads with the two free checks that search, AI answers and social
  // posts send most people to, then what we sell and who we are (owner
  // decision, Dec 17, 2026). Work, the other free tools and the library are
  // in the menu sheet and the footer. `exact` keeps a link from reading as
  // the current page on pages that live under its path.
  primary: [
    { href: "/email-check", label: "Email check" },
    { href: "/check", label: "Is this real?" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
  ],
  // The one outlined door in the header and the menu sheet, on every page.
  project: { href: "/start-a-project", label: "Book a free call" },
  signIn: SIGN_IN,
  // The Threat Check, linked from Search when nothing matches.
  threatCheck: THREAT_CHECK,
  studio: [
    { href: "/services", label: "Services" },
    { href: "/ministries", label: "Ministry Tune-Up" },
    { href: "/offices", label: "Business Tune-Up" },
    { href: "/services#keep-the-keys", label: "Keep the Keys care plan" },
    { href: "/services#websites", label: "Website rescue" },
    { href: "/services#ai-ground-rules", label: "AI Ground Rules" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/start-a-project", label: "Book a free call" },
    { href: "/urgent", label: "Something is wrong right now" },
  ],
  freeTools: [
    { href: "/email-check", label: "Email Spoofing Check", description: "Read your domain's email records" },
    THREAT_CHECK,
    { href: "/tools#clear-path", label: "Clear Path", description: "Know what to do, in order" },
    { href: "/map", label: "Home map", description: "See your devices and who controls them" },
    { href: "/tools/cyber-audit", label: "Cyber Audit quick check", description: "Find your gaps in five minutes" },
  ],
  allFreeTools: { href: "/tools", label: "All free tools" },
  library: [
    { href: "/threats", label: "Threat Library", description: "What's reaching homes and businesses now" },
    { href: "/guides", label: "Guides", description: "Setups, one step at a time" },
    { href: "/digital-sovereignty", label: "Digital Sovereignty", description: "Own your data, identity and choices" },
    { href: "/toolkit", label: "Toolkit", description: "Tools we'd use ourselves. No referral fees" },
    { href: "/glossary", label: "Glossary", description: "What the jargon means" },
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
    { href: "/how-it-works", label: "How the research is done" },
    { href: "/contact", label: "Contact" },
  ],
}

// The studio's public profiles: the footer's follow link (Company column)
// and the Organization's `sameAs` in lib/schema.js, which reads this so the
// two never drift apart. Add a profile here only once its page exists.
export const SOCIAL = {
  linkedin: { href: "https://www.linkedin.com/company/data-hygienics", label: "Follow on LinkedIn" },
}

const plain = (links) => links.map(({ href, label }) => ({ href, label }))

// A link marked `external` leaves the site: Footer.jsx opens it in a new tab
// with rel="noopener noreferrer" and says so to screen readers.
export const FOOTER_COLUMNS = [
  // About sits under Company in the footer, so Studio skips it here.
  { title: "Studio", links: plain(NAV.studio.filter(({ href }) => href !== "/about")) },
  { title: "Free tools", links: plain([...NAV.freeTools, NAV.allFreeTools]) },
  { title: "Library", links: plain(NAV.library) },
  { title: "Members", links: plain(NAV.memberTools) },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      ...NAV.secondary,
      { ...SOCIAL.linkedin, external: true },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
]
