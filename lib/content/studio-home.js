// The homepage (/): the studio, in ten sections (the studio
// plan of Dec 15, 2026, section 3.1). app/page.js fills this object once with
// fillDeep() from lib/studio.js and hands each section to its component in
// app/components/studio/home/.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it in
// plain Node and check it with the other studio files. Prices are tokens
// ({ministryFrom}), never typed figures. The page carries no sources, so it
// carries no statistics, and the only response promise it makes is "by the
// end of the next business day".
//
// Voice (owner decision, Dec 17, 2026): the page speaks as "we". Hunter's
// name stays out of the hero; section 5 is the bio, in his own first person,
// and it is where a visitor learns that "we" is one person.
//
// What is not here, because lib/content/studio.js already holds it and the
// sections read it from there: each offer's name, imperative, audience and
// link (OFFERS), the access rules and the line under them (ACCESS_RULES), the AI
// line (STUDIO.ai.short), Hunter's background, credentials and portrait
// (PERSON), and the email and phone paths (CONTACT, through ContactPaths).
//
// `/#start` is linked from the library hubs, the Path and old shares, so the
// free tools section keeps id="start" and holds the Clear Path links.
//
// Links to the intake carry ?for=home, so an inquiry records the homepage as
// its source (FOR_PRESETS in lib/intake/fields.js).

export const HOME = {
  // Google shows "Data Hygienics" as the site name above the title (from
  // og:site_name), so the title spends its characters on the work and the
  // words people search for. Keep it to 60 characters.
  metaTitle: "Tech and security help for nonprofits and small businesses",

  // 1. Who this is and who is behind it, in one screen. `accent` is the part
  // of the statement drawn in the night accent. The lede's third sentence
  // carries the strategy decision of Dec 16, 2026: we map the accounts an
  // organization depends on, never "every account".
  hero: {
    kicker: "Tech and security help · Fort Lauderdale, Florida",
    statement: "Know who holds your keys",
    lede:
      "Someone has the logins to your web address, your email and the page that takes your payments. Sometimes it's a volunteer who moved away years ago. We map the accounts you depend on, put each one back in your organization's name and lock it down. The price is fixed, and you'll have it in writing before we start.",
    primary: { label: "Book a free call", href: "/start-a-project?for=home" },
    // Scrolls to section 2, the free checks most visitors come for.
    secondary: { label: "Try the free email check", href: "#check" },
    // A sentence under the buttons, not a readout: what happens next, said plainly.
    note: "The first call is free, and we reply by the end of the next business day.",
    // A key in ILLUSTRATIONS (lib/content/illustrations.js). Wide screens only.
    illustration: "emptyDesk",
  },

  // 2. The free checks most visitors arrive for (owner decision, Dec 17,
  // 2026: lead with what search, AI answers and social posts send people
  // to). HomeCheck renders the Email Spoofing Check live, then the Threat
  // Check's verdicts, work ones first.
  check: {
    heading: "Check your email in a minute",
    lede: "Type in the part of your email address after the @. You'll see whether other email services are told to turn away email that fakes your address, and what to fix if they aren't.",
    scams: {
      eyebrow: "Threat Check",
      heading: "Is this real?",
      lede: "Pick the one that matches what landed in your inbox or on your phone. Each page tells you what to do in the next two minutes.",
      link: { label: "See every message type", href: "/check" },
    },
  },

  // 3. Let the visitor recognize their own problem before any offer. Each
  // item links to the page that deals with it, so recognition has somewhere
  // to go.
  situation: {
    heading: "If any of this sounds familiar",
    items: [
      {
        text: "The person who built the website left, and the login went with them.",
        illustration: "keyHooks",
        link: { label: "Get the site back in your name", href: "/services#websites" },
      },
      {
        text: "Someone got a text from \"the pastor\" asking for gift cards, or an email from \"the owner\" with new bank details for a vendor.",
        illustration: "giftCardMessage",
        link: { label: "What to do with a message like that", href: "/check" },
      },
      {
        text: "Nobody's sure who renews your web address, or whose credit card it's on.",
        illustration: "renewalCalendar",
        link: { label: "What a Tune-Up finds", href: "/services#tune-up" },
      },
      {
        text: "Staff paste things into AI tools, and nobody has said what's off limits.",
        illustration: "paperIntoChat",
        link: { label: "Set AI ground rules", href: "/services#ai-ground-rules" },
      },
    ],
    after:
      "Nobody did anything wrong. Someone capable set it all up years ago, and then they moved on.",
  },

  // 4. The two doors, then the other offers. `offer` is a key in OFFERS; the
  // card's name, imperative, audience and link come from there. Doors show
  // the offer's short name, the other offers their full name.
  offers: {
    heading: "Most people start with a Tune-Up",
    lede: "It's the same work for a church or a business, priced for each. Over two to three weeks we map your accounts and put each one in your name, turn on two-step sign-in, make your email harder to fake and test a sample restore from your backup. We also agree on a rule with your team for any request to change where money goes.",
    doors: [
      { offer: "ministryTuneUp", price: "From {ministryFrom}" },
      { offer: "officeTuneUp", price: "From {officeFrom}" },
    ],
    // The words at the foot of each Tune-Up card, which opens its page.
    doorAction: "See what's included",
    subheading: "Other work we take on",
    after: [
      { offer: "carePlan", price: "From {careMinistryFrom} a month for ministries, {careOfficeFrom} for businesses, after a Tune-Up" },
      { offer: "websites", price: "From {rescueFrom}" },
      { offer: "aiGroundRules", price: "From {aiAddOnFrom} with a Tune-Up" },
    ],
    link: { label: "All services and prices", href: "/services" },
  },

  // 5. The custody promise is ACCESS_RULES and STUDIO.ai.short; no copy here.

  // 6. The bio: the one place on the page that says who "we" is, in Hunter's
  // own first person. No full name in the heading (the H2 rule); the body
  // names him once. Hunter's background list and credentials
  // come from PERSON and show only once PERSON.factsConfirmed is true (or in
  // local review with NEXT_PUBLIC_SHOW_DRAFTS=1, under the draft note); the
  // portrait shows once PERSON.portrait is set. The section reads whole
  // without either.
  who: {
    heading: "The “we” is one person",
    body: [
      "I'm Hunter Montell, and when this site says “we,” it means me. The person you talk to on the first call is the person who makes every change to your accounts, and the one who answers for it later.",
      "By day I build healthcare software, and this work happens on evenings and weekends. That's why I take on one project at a time for now, and why I promise a reply by the end of the next business day rather than within the hour.",
    ],
    background: {
      label: "Background",
      draftNote: "Draft: shown in local review only, until Hunter confirms these facts",
    },
    link: { label: "More about me", href: "/about" },
  },

  // 7. Client work a visitor can open. The client projects themselves (which
  // ones, in what order, where they link, and whether they may show) come
  // from lib/content/work.js, the same entries /work lists: HomeWork shows
  // each project there that isn't the studio's own, and only once its
  // `approved` flag is true (plan section 9, input 7). Local review with
  // NEXT_PUBLIC_SHOW_DRAFTS=1 shows the rest under the draft note. Flip that
  // one flag in work.js and the project shows here and on /work.
  //
  // While no client project may show, the whole section renders nothing and
  // `link` ("See the work") moves into the free tools band below, beside
  // "All free tools". The free tools have their own section right after
  // this one, so they get no card here.
  //
  // `cards` holds this page's shorter wording, keyed by the project's `key`
  // in work.js. A project with no card here uses its /work name and summary;
  // a card whose key isn't in work.js fails the build.
  work: {
    heading: "Work you can check yourself",
    lede: "These sites are live. Click around and judge the work for yourself.",
    cards: {
      "floresco-coffee": {
        name: "florescocoffee.com",
        imperative: "See a store we built",
        body: "The online store for a family-owned specialty coffee business, with coffee and gift subscriptions.",
      },
      "flourish-your-faith": {
        name: "flourishyourfaith.org",
        imperative: "See a ministry site we built",
        body: "The website for a Christian ministry, with an events calendar, a media library, a giving page and a partner portal with sign-in.",
      },
    },
    link: { label: "See the work", href: "/work" },
    draftNote: "Draft: hidden in production until the client gives permission",
  },

  // 8. The rest of the free tools (id="start"): the lead card, then the
  // rest, then "All free tools" (and "See the work" while section 7 is
  // hidden). The Email Spoofing Check and Threat Check sit in section 2, so
  // the Clear Path leads here, which is what /#start links come for.
  start: {
    heading: "More you can do for free",
    lede: "We built these and keep them current. Use them as much as you like, whether or not you ever talk to us.",
    lead: {
      name: "Clear Path for business",
      imperative: "Know what to fix at work, in order",
      body: "Answer a few questions about how your organization runs, and get your next steps in order, starting with the ones that protect the most.",
      readout: "No account needed · Saved in your browser",
      href: "/path/business",
    },
    tools: [
      { name: "Clear Path for home", imperative: "Know what to do at home, in order", href: "/path/home" },
      { name: "Cyber Audit quick check", imperative: "Find your gaps in five minutes", href: "/tools/cyber-audit" },
      { name: "Home map", imperative: "See your devices and who controls them", href: "/map" },
    ],
    link: { label: "All free tools", href: "/tools" },
  },

  // 9. What happens after the first contact, so it holds no surprises.
  steps: {
    heading: "What happens after you reach out",
    items: [
      { title: "Answer a few questions", body: "It takes about two minutes, and you don't need to know anything technical." },
      {
        title: "Talk for 20 minutes",
        body: "We ask what's going on. If you gave us your web address, we'll show you what a quick check from the outside turned up.",
      },
      {
        title: "Get a fixed price in writing",
        body: "You'll have it by the end of the next business day after the call, with a one-page summary you can hand to your board or business partner.",
      },
      {
        title: "Sign and pay in one step",
        body: "The first payment holds your start date. For a fixed fee under {paidInFullUnder}, it's the only one.",
      },
    ],
  },

  // 10. The ask. ContactPaths adds the call-or-text path once CONTACT.phone is
  // set, then the email path and the response readout.
  closing: {
    heading: "Start with a 20-minute call",
    body: "It's free, and you don't need to prepare anything. Tell us what's been nagging at you, and we'll take it from there.",
    form: { label: "Book a free call", href: "/start-a-project?for=home" },
    urgent: { lead: "Something wrong right now?", label: "See who to call first", href: "/urgent" },
  },
}
