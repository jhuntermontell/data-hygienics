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
//
// Eyebrows are optional: a section gets one only when it tells the reader
// something its heading doesn't, and the page renders none otherwise.
//
// Voice (owner decision, Dec 17, 2026): the page speaks as "we" and never
// names Hunter; the homepage bio and /about say who "we" is.

export const SERVICES = {
  metaTitle: "Services and prices | Data Hygienics",
  metaDescription:
    "Our fixed prices for nonprofits and small businesses: the Tech & Security Tune-Up, a monthly care plan, website rescue and AI Ground Rules.",
  // Follows every monthly price the page renders from OFFERS.
  perMonth: "a month",
  // The intake form for every call to action that names no offer.
  intakeHref: "/start-a-project?for=services",

  hero: {
    eyebrow: "Services and prices",
    statement: "Fixed prices, in writing",
    lede:
      "These are the four things we do, in the order most organizations need them. Your written quote uses the prices on this page, so there's nothing to negotiate.",
    primary: { label: "Book a free call" },
    indexLabel: "Services on this page",
  },

  // 1. The Tune-Up, in its two versions. Card names, imperatives, audiences
  // and tier prices come from OFFERS; only the lines below are page copy.
  tuneUp: {
    id: "tune-up",
    heading: "Tech & Security Tune-Up",
    from: "From {ministryFrom}",
    lede:
      "Six fixes over two to three weeks, at one fixed price. We map the accounts you depend on, put each one in your organization's name and turn on two-step sign-in. We make your email harder to fake, test a sample restore from your backup, and run a 45-minute scam training that leaves a written payment-change rule behind. It takes about two hours of your point person's time, on site in South Florida or by video call.",
    cards: [
      {
        offer: "ministryTuneUp",
        focus: "Giving, church software, and the volunteers who come and go.",
        cta: "Book a free call",
        more: "See what the Ministry Tune-Up covers",
      },
      {
        offer: "officeTuneUp",
        focus: "Whoever pays vendors and runs payroll, plus a look at what your remote sign-in shows the internet.",
        cta: "Book a free call",
        more: "See what the Business Tune-Up covers",
      },
    ],
    tableBand: "People with logins",
    tablePrice: "Price",
    notes: [
      "More than 40 people with logins? We'll write you a quote.",
      "Small nonprofits pay the ministry price for the same work.",
      "If the fee is under {paidInFullUnder}, you pay it in full when you sign. At {paidInFullUnder} or more, you pay half when you sign and half when we deliver.",
      // The founding-partner terms (FOUNDING in lib/content/studio.js): the
      // rate is for the feedback call, never for a review.
      "Our founding-partner rate is {founding} off for the first three ministries and the first three businesses that take part in a 30-minute feedback call after the work. A public review is optional and won't affect your price. If you choose to share one, it will say you received this rate.",
    ],
  },

  // 2. The care plan: a fixed list of work on a schedule, with anything
  // bigger quoted first.
  carePlan: {
    id: "keep-the-keys",
    heading: "Keep the Keys care plan",
    from: "From {careFrom} a month",
    lede:
      "For organizations that have had a Tune-Up and want us to keep an eye on things. You get the checks below, on a set schedule.",
    schedule: [
      {
        title: "Every month",
        items: [
          "A review of every admin account on your map",
          "People who joined or left, added or removed",
          "Two-step sign-in coverage checked",
          "Reports of fake email sent in your name, reviewed",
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
    tableNote: "Priced by how many people have logins, like the Tune-Up. More than 40? We'll write you a quote.",
    termsTitle: "Terms",
    terms: [
      "We reply to email by the end of the next business day.",
      "Month to month, and you can stop with 30 days' notice.",
      "Pay for a year up front and it costs the same as ten months.",
      // The care-plan access rule (ACCESS_RULES in lib/content/studio.js).
      "The account in our name stays on your map while the plan runs, and you can remove it any time.",
    ],
    notIncluded:
      "It isn't a help desk or an emergency line. Anything bigger than a small change, such as a migration or a new tool, gets a fixed quote first.",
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
    heading: "Website rescue and setup",
    from: "From {rescueFrom}",
    lede:
      "Usually the fix is to move the site you already have onto an account your organization owns, wire in giving, payments, events and forms properly, and show your staff how to run it. Most small organizations never need a custom build.",
    rescue: {
      name: "Rescue and setup",
      price: "rescue",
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
        "Member portals, subscriptions, custom giving, and web or iOS apps are custom builds. Each one starts with a paid roadmap, so you know what it would cost, and whether you need it at all, before we build anything.",
      steps: [
        {
          name: "Paid roadmap",
          price: "roadmap",
          body: "What you need, what it would cost and what you can skip. If you go ahead within 60 days, it's credited to the build.",
        },
        {
          name: "Custom build",
          price: "customBuild",
          body: "We build with the same tools this site runs on: Next.js for the site, Supabase for accounts and Stripe for payments. You pay in three parts, when you sign, at design approval and at launch.",
        },
      ],
      apps:
        "Our first Apple apps are still in progress, and none has shipped yet. So app work always starts with the roadmap and a straight answer about whether you need an app at all.",
    },
    care: {
      name: "Website care",
      price: "care",
      body: "Optional, after a rescue or a build. We agree in writing what it covers each month before it starts.",
    },
    link: { label: "See the work", href: "/work" },
    cta: {
      lead: "Tell us about your site",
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
    heading: "AI Ground Rules",
    from: "From {aiAddOnFrom} with a Tune-Up",
    lede:
      "For organizations whose staff use AI tools at work, when nobody has said yet what has to stay out of them.",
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
    aiLineLabel: "How we use AI ourselves",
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
    heading: "What we don't do",
    items: [
      {
        title: "A help desk or everyday IT support",
        body: "If your team needs someone on call for every laptop, printer and new hire, you want an IT provider. We'll tell you so and help you pick one, and we take no referral fee for it.",
      },
      {
        title: "An emergency line",
        body: "We reply by the end of the next business day. If money has moved or you're locked out, call your bank or the provider first.",
      },
      {
        title: "Hourly work",
        body: "Every job has a fixed price, in writing, before it starts. We don't bill by the hour or sell “unlimited” support.",
      },
      {
        title: "Brochure sites at template prices",
        body: "If a template does the job, you don't need us for it. If your site needs rescuing, that's the website work above.",
      },
      {
        title: "Marketing copy or social media",
        body: "Posts, ads and web copy are someone else's craft.",
      },
    ],
    after: "If one of those is what you need, we'll say so on the call.",
    urgent: { label: "Something wrong right now? See who to call first", href: "/urgent" },
  },

  // The call is 20 minutes, or 45 for website, app or AI work (studio plan,
  // section 5), so this page's closing doesn't promise one length.
  closing: {
    heading: "Start with a free call",
    body: "It takes 20 minutes, or 45 for website, app or AI work, and you don't need to prepare anything.",
    primary: { label: "Book a free call" },
  },
}
