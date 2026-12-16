// The services index (/services): all four studio offers on one page, in the
// order most organizations need them (studio plan, section 3.2). The care
// plan, websites and AI Ground Rules live here as anchored sections
// (#keep-the-keys, #websites, #ai-ground-rules) until each earns a page of
// its own; the two Tune-Ups have their own pages at /ministries and /offices.
//
// Pure data, import-free. Prices never appear here as figures: price tables
// and price lines are rendered by app/services/page.js straight from OFFERS
// in lib/content/studio.js, and prose names a price by token ({careFrom},
// {rescueFrom}) for fillDeep() in lib/studio.js. Calls to action name an
// offer key (`offer`), and the page takes the intake link from that offer's
// `intakeHref`. A link with no offer goes to its own `href`, or else to
// `intakeHref` below, the form tagged ?for=services so the inquiry records
// this page as its source (FOR_PRESETS in lib/intake/fields.js).
// The page carries no sources, so it carries no statistics.

export const SERVICES = {
  metaTitle: "Services and prices | Data Hygienics",
  metaDescription:
    "Hunter Montell's fixed prices for churches, nonprofits and small businesses: the Tune-Up, a monthly care plan, website rescue and AI Ground Rules.",
  // Follows every monthly price the page renders from OFFERS.
  perMonth: "a month",
  // The intake form for every call to action that names no offer.
  intakeHref: "/start-a-project?for=services",

  hero: {
    eyebrow: "Services and prices",
    statement: "Fixed prices, in writing",
    lede:
      "Hunter Montell offers four things, listed in the order most churches and small businesses need them. Your written quote uses the prices on this page, so there's no haggling.",
    primary: { label: "Book a free call" },
    indexLabel: "Services on this page",
  },

  // 1. The Tune-Up, in its two versions. Card names, imperatives, audiences
  // and tier prices come from OFFERS; only the lines below are page copy.
  tuneUp: {
    id: "tune-up",
    eyebrow: "Start here",
    heading: "Tech & Security Tune-Up",
    from: "From {ministryFrom}",
    lede:
      "This is where most people start. In two to three weeks, at one fixed price, Hunter maps the accounts you depend on and puts each one in your organization's name. He turns on two-step sign-in, makes your email harder to fake and tests a sample restore from your backup. Then he gives your team a 45-minute training on scams that ends with a written rule for checking any change to where money goes. Your point person spends about two hours with him, in person in South Florida or on a video call.",
    cards: [
      {
        offer: "ministryTuneUp",
        focus: "Giving, church software, and the volunteers who come and go.",
        cta: "Book a free call",
        more: "See what the Ministry Tune-Up covers",
      },
      {
        offer: "officeTuneUp",
        focus: "Whoever pays vendors and runs payroll, plus a check of what your remote sign-in shows the internet.",
        cta: "Book a free call",
        more: "See what the Business Tune-Up covers",
      },
    ],
    tableBand: "People with logins",
    tablePrice: "Price",
    notes: [
      "More than 40 people with logins? You get a written quote.",
      "Small nonprofits get the ministry price for the same work.",
      "A fixed fee under {paidInFullUnder} is paid in full when you sign. At {paidInFullUnder} or more, you pay half when you sign and half on delivery.",
      // The founding-partner terms, word for word (FOUNDING in
      // lib/content/studio.js): the rate is for the feedback call, never for
      // a review.
      "Founding-partner rate: {founding} off for the first three ministries and the first three businesses that take part in a 30-minute feedback call after the work. A public review is optional and won't affect your price. If you choose to share one, it will say you received this rate.",
    ],
  },

  // 2. The care plan: a fixed list of work, not an open line.
  carePlan: {
    id: "keep-the-keys",
    eyebrow: "After the Tune-Up",
    heading: "Keep the Keys care plan",
    from: "From {careFrom} a month",
    lede:
      "For when the Tune-Up is done and you'd like someone to keep an eye on things. It's a set list of work done on a schedule, not open-ended support.",
    schedule: [
      {
        title: "Every month",
        items: [
          "A review of every admin account on your map",
          "People who joined or left, added or removed",
          "Two-step sign-in coverage checked",
          "Reports of mail forged in your name, reviewed",
          "Domain renewals checked",
          "Two small changes of up to 30 minutes each, within systems on your map, with no migrations or new tools",
        ],
      },
      {
        title: "Every quarter",
        items: ["One restore test", "A 30-minute call"],
      },
      {
        title: "Every year",
        items: ["Refresher training for staff", "Help with your insurance renewal questions"],
      },
    ],
    tableBand: "People with logins",
    tableMinistry: "Ministries and nonprofits",
    tableOffice: "Businesses",
    tableNote: "Priced by the number of people with logins, like the Tune-Up. More than 40 people with logins? You get a written quote.",
    termsTitle: "Terms",
    terms: [
      "Email replies by the end of the next business day.",
      "Month to month. Stop with 30 days' notice.",
      "Pay for a year up front and it costs the same as ten months.",
      // The care-plan access rule (ACCESS_RULES in lib/content/studio.js).
      "Hunter's named account stays on your map while the plan runs, and you can remove it any time.",
    ],
    notIncluded:
      "This is not a help desk and not an emergency line. Anything bigger than a small change, such as a migration or a new tool, is quoted first, at a fixed price.",
    cta: {
      lead: "Start with a Tune-Up",
      links: [
        { label: "For a ministry or nonprofit", offer: "ministryTuneUp" },
        { label: "For a business", offer: "officeTuneUp" },
      ],
    },
  },

  // 3. Websites. Rescue onto a platform the client owns is the main offer;
  // custom builds come only after a paid roadmap. Each `price` names the
  // matching range in OFFERS.websites.
  websites: {
    id: "websites",
    eyebrow: "When the website is the problem",
    heading: "Website rescue and setup",
    from: "From {rescueFrom}",
    lede:
      "Most churches and small businesses don't need a custom website. They need the site they already have moved into an account they own, with giving, payments, events and forms set up properly, and someone to show their staff how to run it.",
    rescue: {
      name: "Rescue and setup",
      price: "rescue",
      label: "Where most start",
      items: [
        "Your site moved onto an account your organization owns, on Squarespace, a church platform or Shopify",
        "Giving, payments, events and forms wired in properly",
        "Your domain's settings and email authentication fixed",
        "Basic accessibility checked",
        "Your staff shown how to run it",
      ],
    },
    custom: {
      heading: "When a platform can't do the job",
      body:
        "Member portals, subscriptions, custom giving, and web or iOS apps are custom builds. Every one starts with a paid roadmap, so you know the cost, and whether you need it at all, before anything is built.",
      steps: [
        {
          name: "Paid roadmap",
          price: "roadmap",
          body: "What you need, what it would cost and what you can skip. Credited to the build if you go ahead within 60 days.",
        },
        {
          name: "Custom build",
          price: "customBuild",
          body: "Built with the same tools this site runs on: Next.js for the site, Supabase for accounts and Stripe for payments. Paid in three parts: when you sign, at design approval and at launch.",
        },
      ],
      apps:
        "Hunter is an Apple developer with his first apps in progress. None has shipped yet, so app work always begins with the roadmap and a straight answer about whether you need an app at all.",
    },
    care: {
      name: "Website care",
      price: "care",
      body: "Optional, after a rescue or a build. What it covers each month is agreed in writing before it starts.",
    },
    link: { label: "See the work", href: "/work" },
    cta: {
      lead: "Tell Hunter about your site",
      // ?for=website also pre-selects the website need; the source is still
      // "services".
      links: [{ label: "Book a free call", href: "/start-a-project?for=website" }],
    },
  },

  // 4. AI Ground Rules: an add-on to a Tune-Up, or on its own for a
  // business. Each price row names its range in OFFERS.aiGroundRules. The
  // page prints the studio's AI line (STUDIO.ai.short) word for word.
  aiGroundRules: {
    id: "ai-ground-rules",
    eyebrow: "An add-on",
    heading: "AI Ground Rules",
    from: "From {aiAddOnFrom} with a Tune-Up",
    lede:
      "For when your staff already use AI tools at work and nobody has said yet what should never go into them.",
    items: [
      "A one-page rule for what never goes into an AI tool, and where a person checks the result",
      "A short list of approved tools",
      "Staff moved onto business accounts, with two-step sign-in",
      "A 60-minute session for staff",
      "Two everyday tasks written down step by step, such as drafting the newsletter or taking meeting notes",
    ],
    prices: [
      { label: "Added to a Tune-Up", price: "addOn" },
      { label: "On its own, for a business", price: "standalone" },
    ],
    aiLineLabel: "How Hunter uses AI himself",
    cta: {
      lead: "Add it to a Tune-Up",
      links: [
        { label: "For a ministry or nonprofit", offer: "ministryTuneUp" },
        { label: "For a business", offer: "officeTuneUp" },
      ],
    },
  },

  // What the studio doesn't do. The field name keeps the validator's
  // exclusion rule: response wording here only ever rules something out.
  notFor: {
    eyebrow: "Said plainly",
    heading: "What Hunter doesn't do",
    items: [
      {
        title: "A help desk or everyday IT support",
        body: "If your team needs someone on call for every laptop, printer and new hire, an IT provider is the right fit. Hunter will say so and help you choose one, and he takes no referral fee for it.",
      },
      {
        title: "An emergency line",
        body: "Hunter replies by the end of the next business day. If money has moved or you're locked out, call your bank or the provider first.",
      },
      {
        title: "Hourly work",
        body: "Every job has a fixed price in writing before it starts. No meter running, and no “unlimited” support.",
      },
      {
        title: "Brochure sites at template prices",
        body: "If a template does the job, you don't need Hunter for it. If your site needs rescuing, that's the website work above.",
      },
      {
        title: "Marketing copy or social media",
        body: "Posts, ads and web copy are someone else's craft.",
      },
    ],
    after: "If one of those is what you need, Hunter will say so on the call.",
    urgent: { label: "Something wrong right now? See who to call first", href: "/urgent" },
  },

  // The call is 20 minutes, or 45 for website, app or AI work (studio plan,
  // section 5), so this page's closing doesn't promise one length.
  closing: {
    heading: "Start with a free call",
    body: "It runs 20 minutes, or 45 for website, app or AI work, and there's nothing to prepare.",
    primary: { label: "Book a free call" },
  },
}
