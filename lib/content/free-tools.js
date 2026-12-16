// Copy for /tools, the free tools hub (studio plan of Dec 15, 2026, section
// 3.7), plus the Email Spoofing Check's next-step line (section 5.8).
// Rendered by app/tools/page.js and app/components/email-check/EmailCheck.jsx.
//
// The tools are proof of work: "free tools and guides Hunter built and
// maintains". The member tools block is for people who already have an
// account, so it carries no join call to action and no price. The studio
// gets one line at the end, never a banner.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it in
// plain Node (its Studio section checks this file: no em dash, no label or
// heading ending in a period, no "MSP", no percent sign, no typed dollar
// figure, no response promise faster than the next business day). Studio
// pages carry no sources, so this file carries no statistics.

export const FREE_TOOLS = {
  path: "/tools",
  metaTitle: "Free tools and guides by Hunter Montell | Data Hygienics",
  metaDescription:
    "Free tools and guides Hunter Montell built and maintains: the Email Spoofing Check, Threat Check, Clear Path, Home map and Cyber Audit quick check.",

  hero: {
    // "Most": the Cyber Audit quick check asks for a free account.
    eyebrow: "Free, most with no login",
    statement: "Check it yourself first",
    lede: "These are the free tools and guides Hunter Montell built and maintains. Use them to see where you stand before you talk to anyone. Most never ask who you are.",
  },

  // The tool closest to a Tune-Up, on its own above the rest.
  lead: {
    eyebrow: "Start here",
    name: "Email Spoofing Check",
    imperative: "Read your domain's email records",
    body: "Type your email domain and read, in plain English, what it tells other mail servers to do with mail forged in your name. When something is missing, the result says what to do next.",
    readout: "About a minute · Nothing stored",
    cta: { label: "Check your email records", href: "/email-check" },
  },

  // `id` puts an anchor on the block. /tools#clear-path is where the menu,
  // the footer, the hubs and old /#start links send people for the Clear
  // Path, so keep that id and both links.
  tools: {
    heading: "More free tools",
    items: [
      {
        key: "threat-check",
        name: "Threat Check",
        imperative: "Is this real?",
        body: "Pick what happened, such as a text about an unpaid toll or a vendor emailing new bank details, and get a calm answer with what to do next.",
        readout: "No login",
        links: [{ label: "Check a message", href: "/check" }],
      },
      {
        key: "clear-path",
        id: "clear-path",
        name: "Clear Path",
        imperative: "Know what to do, in order",
        body: "Answer a few questions and get your steps in order. Your answers stay on your device unless you sign in to save them.",
        readout: "No login · Answers stay on your device",
        links: [
          { label: "For a home", href: "/path/home" },
          { label: "For a business", href: "/path/business" },
        ],
      },
      {
        key: "home-map",
        name: "Home map",
        imperative: "See your devices and who controls them",
        body: "List the devices in your home and the accounts that control them. Each weak point links to the step that fixes it.",
        readout: "No login · Kept on your device",
        links: [{ label: "Open the Home map", href: "/map" }],
      },
      {
        key: "quick-check",
        name: "Cyber Audit quick check",
        imperative: "Find your gaps in five minutes",
        body: "Short questions on sign-ins, backups, email, AI use at work and more, then a score and your top gaps. It asks for a free account to show the result.",
        readout: "Free account for your score",
        links: [{ label: "Start the quick check", href: "/tools/cyber-audit" }],
      },
    ],
  },

  library: {
    heading: "Read up",
    intro: "The guides behind the tools, free to read, with a named and dated source for every number.",
    links: [
      { label: "Threat Library", href: "/threats", description: "What's reaching homes and businesses now" },
      { label: "Guides", href: "/guides", description: "Setups, step by step, in plain English" },
      { label: "Glossary", href: "/glossary", description: "AI and security terms, decoded" },
      { label: "Controls Library", href: "/controls", description: "The safeguards behind the advice" },
      { label: "Toolkit", href: "/toolkit", description: "Tools Hunter would use himself. No referral fees" },
      { label: "Digital Sovereignty", href: "/digital-sovereignty", description: "Own your data, identity and choices" },
    ],
  },

  // Quiet, for existing members. Every link but Sign in sits behind
  // proxy.js PROTECTED_ROUTES: a signed-out visitor goes to the sign-in page
  // with ?next= set to the link. Use the tools' own URLs, never a copy.
  members: {
    heading: "Member tools",
    intro: "For people who already have an account.",
    links: [
      { label: "Sign in", href: "/tools/cyber-audit/login" },
      { label: "Cyber Audit dashboard", href: "/tools/cyber-audit/dashboard", description: "Your saved assessments, scores and reports" },
      { label: "Full Cyber Audit", href: "/tools/cyber-audit/assessment", description: "The assessment built for your industry" },
      { label: "Policy Library", href: "/tools/policies", description: "The AI Acceptable Use Policy is still free with a free account" },
      { label: "Incident Response Planner", href: "/tools/ir-plan", description: "Your plan and the tabletop exercises that test it" },
      { label: "Ask Data Hygienics", href: "/tools/ask", description: "Questions answered from the library" },
    ],
    membership: {
      text: "Membership is still open.",
      link: { label: "Membership details", href: "/pricing" },
    },
  },

  // The one studio line. `offers` are keys in OFFERS (lib/content/studio.js);
  // the page takes each link's label and path from there.
  studio: {
    heading: "Want it fixed, not just checked?",
    body: "That's the Tune-Up. Hunter makes the fixes for you, at a fixed price in writing.",
    offers: ["ministryTuneUp", "officeTuneUp"],
  },
}

// The Email Spoofing Check's next step (plan 5.8), shown at the end of a
// result only when it has a gap (the rule is hasGap() in
// app/components/email-check/EmailCheck.jsx). A clean result gets no pitch.
//
// The line is the first mention of Hunter on /email-check, so it carries his
// full name. "Book a free call" is the site's one intake button label.
export const EMAIL_CHECK_NEXT_STEP = {
  text: "Hunter Montell fixes this as part of the Tech & Security Tune-Up, at a fixed price.",
  // ?for=tool records the free tool as the inquiry's source.
  link: { label: "Book a free call", href: "/start-a-project?for=tool" },
}
