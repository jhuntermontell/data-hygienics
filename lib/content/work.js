// The Work page (/work): shipped work a visitor can open and check for
// themselves (the studio plan of Dec 15, 2026, section 3.3). Third person,
// like every studio page except About.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it.
// Projects render as text cards (name, what it does, stack, a link out); no
// screenshots yet. A screenshot, when one is added, goes in
// public/images/work/ and needs the same permission as the entry.
//
// Permission. A project built for someone else carries `approved: false`
// until its owner says yes, in writing, to being shown by name (plan
// section 9, input 7). Production hides unapproved entries. Local review with
// NEXT_PUBLIC_SHOW_DRAFTS=1 shows them with the draft note, so the owner can
// preview an entry before asking for permission. Once permission is in, set
// `approved: true`; never delete an entry to hide it. `own: true` marks the
// studio's own work, which always shows. The homepage's Work section
// (app/components/studio/home/HomeWork.jsx) reads these same entries and
// flags, so this one flag shows a client project on both pages; its shorter
// card wording lives in lib/content/studio-home.js, keyed by `key`.
//
// Reviews follow the same rule: `reviews.items` holds testimonials, each
// { quote, name, role, org, approved }, and shows only approved ones in
// production. It stays empty until the first client approves the wording.
//
// No sources, so no statistics. No em dashes, and no heading or label ends
// with a period.

export const WORK = {
  metaTitle: "Work you can check | Data Hygienics",
  metaDescription:
    "Free tools and a live site built by Hunter Montell of Data Hygienics. Open them, use them and judge them for yourself.",

  hero: {
    eyebrow: "Built by Hunter Montell",
    statement: "Work you can check",
    lede: "Everything here is live. Open it, use it and judge it for yourself.",
  },

  // Shown in local review on any entry still waiting on permission.
  draftNote: "Draft: hidden in production until the site's owner gives permission",

  projects: {
    eyebrow: "Live today",
    heading: "Built and running",
    items: [
      {
        key: "floresco-coffee",
        name: "Floresco Coffee",
        audience: "For a family-owned coffee business",
        summary: "The online store, with subscriptions",
        body:
          "Hunter designed and built the store on Next.js, hosted on Vercel, with Shopify behind it. Customers can buy coffee, start a coffee subscription or give one as a gift.",
        stack: ["Next.js", "Vercel", "Shopify"],
        link: { label: "Visit florescocoffee.com", href: "https://florescocoffee.com" },
        approved: false,
      },
      {
        key: "flourish-your-faith",
        name: "Flourish Your Faith",
        audience: "For a Christian ministry",
        summary: "The ministry's website and partner portal",
        body:
          "Hunter designed and built the site: an events calendar, a media library, a giving page and a partner portal with its own sign-in. It runs on Astro, with Sanity for content and Clerk for sign-in, hosted on Cloudflare.",
        stack: ["Astro", "Sanity", "Clerk", "Cloudflare"],
        link: { label: "Visit flourishyourfaith.org", href: "https://flourishyourfaith.org" },
        approved: false,
      },
      {
        key: "data-hygienics",
        name: "Data Hygienics",
        audience: "This site",
        summary: "Free security tools and a research library",
        body:
          "The free tools and the library on this site, plus an AI assistant for members that answers only from the library and points to the page it used. Built on Next.js, with Supabase for accounts and Stripe for payments.",
        stack: ["Next.js", "Supabase", "Stripe", "Vercel"],
        link: { label: "See the free tools", href: "/tools" },
        own: true,
      },
    ],
  },

  tools: {
    eyebrow: "Free, no login",
    heading: "The tools on this site",
    body:
      "Hunter researched, wrote and built the Email Spoofing Check, the Threat Check, the Clear Path, the Home map and the library. They're free, and they show how he thinks about the work.",
    items: [
      { name: "Email Spoofing Check", imperative: "Read your domain's email records", href: "/email-check" },
      { name: "Threat Check", imperative: "Is this real?", href: "/check" },
      { name: "Clear Path", imperative: "Know what to do, in order", href: "/tools#clear-path" },
      { name: "Home map", imperative: "See your devices and who controls them", href: "/map" },
      { name: "The library", imperative: "Read up, with every figure sourced", href: "/threats" },
    ],
  },

  apps: {
    heading: "In progress",
    body:
      "Hunter is an Apple developer with his first apps in progress. They're his own products, and none has shipped yet. They'll appear here when they're in the App Store, not before.",
  },

  // Until a review can show, the block says so plainly. Once one can, the
  // block takes `itemsHeading` and lists them instead. The founding-partner
  // rate is for a 30-minute feedback call, never for a review (FOUNDING in
  // lib/content/studio.js). This page doesn't run fill(), so the body states
  // the terms without the {founding} figure and the link shows the rate.
  reviews: {
    heading: "What isn't here yet",
    body:
      "Client reviews. The Tune-Up is new, so the founding-partner rate goes to the first three ministries and the first three businesses that take part in a 30-minute feedback call after the work. A public review is optional and won't affect your price. If you choose to share one, it will say you received this rate.",
    // /services#tune-up states the rate for ministries and businesses both.
    link: { label: "See the founding-partner rate", href: "/services#tune-up" },
    itemsHeading: "What clients say",
    items: [],
  },

  // The call may run 20 or 45 minutes depending on the need, so the closing
  // names no length. `form.label` is the site's one intake button label; the
  // link keeps ContactPaths' default address (CONTACT.formPath).
  closing: {
    heading: "Start with a free call",
    body: "There's nothing to prepare, and you don't need any technical knowledge.",
    form: { label: "Book a free call" },
  },
}
