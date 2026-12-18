// Copy for /tools, the free tools hub (studio plan of Dec 15, 2026, section
// 3.7), plus the Email Spoofing Check's next-step line (section 5.8).
// Rendered by app/tools/page.js and app/components/email-check/EmailCheck.jsx.
//
// The tools are proof of work: free tools and guides we built and keep up
// to date. The page speaks as "we" (owner decision, Dec 17, 2026), and
// Hunter's name stays out of it. The member tools block is for people who
// already have an account, so it carries no join call to action and no
// price. The studio gets one line at the end, never a banner.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it in
// plain Node (its Studio section checks this file: no em dash, no label or
// heading ending in a period, no "MSP", no percent sign, no typed dollar
// figure, no response promise faster than the next business day). Studio
// pages carry no sources, so this file carries no statistics.

export const FREE_TOOLS = {
  path: "/tools",
  metaTitle: "Free security tools and guides | Data Hygienics",
  metaDescription:
    "The Email Spoofing Check, Threat Check, Clear Path, Home map and Cyber Audit quick check. Free tools we built and keep up to date, most with no login.",

  hero: {
    // "Most": the Cyber Audit quick check asks for a free account.
    eyebrow: "Free, most with no login",
    statement: "Check it yourself first",
    lede: "We built these tools and guides, and we keep them up to date. Use them to see where things stand before you talk to anyone, us included. Most of them never ask who you are.",
  },

  // The tool closest to a Tune-Up, on its own above the rest.
  lead: {
    eyebrow: "Start here",
    name: "Email Spoofing Check",
    imperative: "Read your domain's email records",
    body: "Type in the part of your email address after the @ and see what it tells other email services to do when someone fakes email in your name. If something's missing, the result tells you what to do about it.",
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
        body: "Pick what happened, like a text about an unpaid toll or a vendor sending new bank details, and you'll get a calm answer and the next thing to do.",
        readout: "No login",
        links: [{ label: "Check a message", href: "/check" }],
      },
      {
        key: "clear-path",
        id: "clear-path",
        name: "Clear Path",
        imperative: "Know what to do, in order",
        body: "Answer a few questions about your home or business and get a list of what to fix, in order. If you want it on another device, sign in to save it.",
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
        body: "List the devices in your home and the accounts that control them. Anything weak links straight to the step that fixes it.",
        readout: "No login · Kept on your device",
        links: [{ label: "Open the Home map", href: "/map" }],
      },
      {
        key: "quick-check",
        name: "Cyber Audit quick check",
        imperative: "Find your gaps in five minutes",
        body: "Short questions about sign-ins, backups, email and how your people use AI at work, then a score and the gaps worth fixing first.",
        readout: "Free account for your score",
        links: [{ label: "Start the quick check", href: "/tools/cyber-audit" }],
      },
    ],
  },

  library: {
    heading: "Read up",
    intro: "The research behind the tools. It's free to read, and every number has a named, dated source.",
    links: [
      { label: "Threat Library", href: "/threats", description: "What's reaching homes and businesses now" },
      { label: "Guides", href: "/guides", description: "How to set things up, one step at a time" },
      { label: "Glossary", href: "/glossary", description: "What the AI and security words mean" },
      { label: "Controls Library", href: "/controls", description: "The safeguards behind the advice" },
      { label: "Toolkit", href: "/toolkit", description: "Products we'd use ourselves. Nobody pays to be on the list" },
      { label: "Digital Sovereignty", href: "/digital-sovereignty", description: "Keeping your data and accounts in your own hands" },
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
    heading: "We can make the fixes for you",
    body: "That's the Tune-Up. You'll have a fixed price in writing before we start, and we make every change ourselves.",
    offers: ["ministryTuneUp", "officeTuneUp"],
  },
}

// The Email Spoofing Check's next step (plan 5.8), shown at the end of a
// result only when it has a gap (the rule is hasGap() in
// app/components/email-check/EmailCheck.jsx). A clean result gets no pitch.
//
// It speaks as "we", like the rest of the site. "Book a free call" is the
// site's one intake button label.
export const EMAIL_CHECK_NEXT_STEP = {
  text: "We can fix this for you as part of the Tech & Security Tune-Up, at a fixed price.",
  // ?for=tool records the free tool as the inquiry's source.
  link: { label: "Book a free call", href: "/start-a-project?for=tool" },
}

// The one block from a library page to the paid work: shown at the end of a
// Threat Check verdict, guide, threat entry or Clear Path step whose
// audience includes organizations (app/components/studio/StudioNextStep.jsx),
// and never on a household-only page, since households aren't clients.
// Search and AI answers send people to those pages, not the homepage, so
// this is where most of them first hear what we sell. ?for=library records
// the library as the inquiry's source.
export const LIBRARY_NEXT_STEP = {
  eyebrow: "If you'd rather not do it yourself",
  heading: "We can set this up for you",
  body: "In a Tech & Security Tune-Up we map the accounts your organization depends on and put each one in its own name, turn on two-step sign-in, make your email harder to fake and agree on a rule with your team for any request to change where money goes. It takes two to three weeks, from {ministryFrom} for a ministry or {officeFrom} for a business, and you'll have the price in writing before we start.",
  primary: { label: "Book a free call", href: "/start-a-project?for=library" },
  secondary: { label: "See what a Tune-Up covers", href: "/services#tune-up" },
}
