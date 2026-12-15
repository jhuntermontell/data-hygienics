// The homepage (/): Hunter Montell's studio, in nine sections (the studio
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
// What is not here, because lib/content/studio.js already holds it and the
// sections read it from there: each offer's name, imperative, audience and
// link (OFFERS), the access rules and their readout (ACCESS_RULES), the AI
// line (STUDIO.ai.short), Hunter's background, credentials and portrait
// (PERSON), and the email and phone paths (CONTACT, through ContactPaths).
//
// `/#start` is linked from the library hubs, the Path and old shares, so the
// free tools section keeps id="start" and holds the Clear Path links.
//
// Links to the intake carry ?for=home, so an inquiry records the homepage as
// its source (FOR_PRESETS in lib/intake/fields.js).

export const HOME = {
  metaTitle: "Data Hygienics | Hunter Montell's tech and security studio",

  // 1. Who this is and who is behind it, in one screen. `accent` is the part
  // of the statement drawn in the night accent.
  hero: {
    kicker: "Hunter Montell's studio · Fort Lauderdale, Florida",
    statement: "Know who holds your keys",
    accent: "your keys",
    lede:
      "Data Hygienics is one person, Hunter Montell. He finds every account your church, nonprofit or small business runs on, puts each one in your organization's name, and locks it down. You get a fixed price in writing before anything starts.",
    primary: { label: "Start a project", href: "/start-a-project?for=home" },
    secondary: { label: "See what a Tune-Up covers", href: "/services" },
    readout: "Fixed prices · One accountable person · A reply by the end of the next business day",
  },

  // 2. Let the visitor recognize their own problem before any offer.
  situation: {
    eyebrow: "Where this usually starts",
    heading: "If any of this sounds familiar",
    items: [
      "The person who set up the website left, and the login left with them.",
      "Someone got an email from the boss or the pastor asking for gift cards or a new bank account.",
      "No one is sure who renews the domain, or whose card it bills.",
      "Staff use AI tools at work, and nobody has said what has to stay out of them.",
    ],
    after:
      "None of this means anyone did something wrong. It happens when capable people set things up years ago and then move on.",
  },

  // 3. The two doors, then what comes after. `offer` is a key in OFFERS; the
  // card's name, imperative, audience and link come from there. Doors show
  // the offer's short name, the later offers their full name.
  offers: {
    heading: "Two ways in",
    doors: [
      { offer: "ministryTuneUp", price: "From {ministryFrom}" },
      { offer: "officeTuneUp", price: "From {officeFrom}" },
    ],
    subheading: "After the Tune-Up",
    after: [
      { offer: "carePlan", price: "From {careFrom} a month" },
      { offer: "websites", price: "From {rescueFrom}" },
      { offer: "aiGroundRules", price: "From {aiAddOnFrom} with a Tune-Up" },
    ],
    link: { label: "All services and prices", href: "/services" },
  },

  // 4. The custody promise is ACCESS_RULES and STUDIO.ai.short; no copy here.

  // 5. A named person on the page. Hunter's background list and credentials
  // come from PERSON and show only once PERSON.factsConfirmed is true (or in
  // local review with NEXT_PUBLIC_SHOW_DRAFTS=1, under the draft note); the
  // portrait shows once PERSON.portrait is set. The section reads whole
  // without either.
  who: {
    eyebrow: "Who you'll be working with",
    heading: "One person, start to finish",
    body: [
      "Hunter does the work himself. There's no sales team and no hand-off: the person on your first call is the person who makes the changes and answers for them afterward.",
      "By day he builds healthcare software, so studio work happens on evenings and weekends and replies come by the end of the next business day.",
    ],
    background: {
      label: "Background",
      draftNote: "Draft: shown in local review only, until Hunter confirms these facts",
    },
    link: { label: "About Hunter", href: "/about" },
  },

  // 6. Proof a visitor can open. The client projects themselves (which ones,
  // in what order, where they link, and whether they may show) come from
  // lib/content/work.js, the same entries /work lists: HomeWork shows each
  // project there that isn't the studio's own, and only once its `approved`
  // flag is true (plan section 9, input 7). Local review with
  // NEXT_PUBLIC_SHOW_DRAFTS=1 shows the rest under the draft note. Flip that
  // one flag in work.js and the project shows here and on /work.
  //
  // `cards` holds this page's shorter wording, keyed by the project's `key`
  // in work.js. A project with no card here uses its /work name and summary;
  // a card whose key isn't in work.js fails the build.
  work: {
    heading: "Work you can check yourself",
    lede: "Everything here is live, so you can open it and judge it for yourself.",
    cards: {
      "floresco-coffee": {
        name: "florescocoffee.com",
        imperative: "See a store Hunter built",
        body: "The online store for a family-owned specialty coffee business, with coffee and gift subscriptions.",
      },
      "flourish-your-faith": {
        name: "flourishyourfaith.org",
        imperative: "See a ministry site Hunter built",
        body: "The website for a Christian ministry, with an events calendar, a media library, a giving page and a partner portal with sign-in.",
      },
    },
    tools: {
      name: "The free tools on this site",
      imperative: "Try them without an account",
      body: "Hunter built the Email Spoofing Check, the Threat Check, the Clear Path and the Home map, and keeps them up to date.",
      href: "/tools",
    },
    link: { label: "See the work", href: "/work" },
    draftNote: "Draft: hidden in production until the client gives permission",
  },

  // 7. The free tools band (id="start"): the lead card, then the rest.
  start: {
    eyebrow: "Free, no login",
    heading: "Check something yourself first",
    lede: "Hunter built these and keeps them up to date. Use any of them before you ever talk to him.",
    lead: {
      name: "Email Spoofing Check",
      imperative: "Read your domain's email records",
      body: "Type in your organization's email domain and see, in plain English, what other mail servers are told to do with mail forged from your address.",
      readout: "About a minute · Nothing stored",
      href: "/email-check",
    },
    tools: [
      { name: "Threat Check", imperative: "Is this message real?", href: "/check" },
      { name: "Clear Path for home", imperative: "Know what to do at home, in order", href: "/path/home" },
      { name: "Clear Path for business", imperative: "Know what to fix at work, in order", href: "/path/business" },
      { name: "Home map", imperative: "See your devices and who controls them", href: "/map" },
      { name: "Cyber Audit quick check", imperative: "Find your gaps in five minutes", href: "/tools/cyber-audit" },
    ],
    link: { label: "All free tools", href: "/tools" },
  },

  // 8. What happens after the first contact, so it holds no surprises.
  steps: {
    heading: "How a project starts",
    items: [
      { title: "Answer a few questions", body: "It takes about 2 minutes, and there are no wrong answers." },
      {
        title: "Talk for 20 minutes",
        body: "Hunter asks what's going on and, with your OK, shares one thing an outside check of your domain shows.",
      },
      {
        title: "Get a fixed price in writing",
        body: "It arrives by the end of the next business day after the call, with a one-page summary your board or partner can read.",
      },
      {
        title: "Sign and pay in one step",
        body: "The first payment holds your start date. For a fixed fee under {paidInFullUnder}, it's the only one.",
      },
    ],
  },

  // 9. The ask. ContactPaths adds the call-or-text path once CONTACT.phone is
  // set, then the email path and the response readout.
  closing: {
    heading: "Start with a 20-minute call",
    body: "It's free, and there's nothing to prepare.",
    form: { label: "Start a project", href: "/start-a-project?for=home" },
    urgent: { lead: "Something wrong right now?", label: "Start here", href: "/urgent" },
  },
}
