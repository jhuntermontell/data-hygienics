// The Work page (/work): shipped work a visitor can open and check for
// themselves (the studio plan of Dec 15, 2026, section 3.3). Speaks as "we"
// (owner decision, Dec 17, 2026), like every public page except About.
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
    "Free tools and a live site we built and keep running. Try them and judge the work for yourself.",

  hero: {
    eyebrow: "Our work",
    statement: "Work you can check",
    lede: "Everything on this page is running right now. Poke around and decide for yourself whether it's any good.",
  },

  // Shown in local review on any entry still waiting on permission.
  draftNote: "Draft: hidden in production until the site's owner gives permission",

  projects: {
    eyebrow: "Live today",
    heading: "Sites we built",
    items: [
      {
        key: "floresco-coffee",
        name: "Floresco Coffee",
        audience: "For a family-owned coffee business",
        summary: "The online store, with subscriptions",
        body:
          "We designed and built the store. It runs on Next.js and Vercel, with Shopify behind the scenes. Customers can buy coffee, start a subscription or give one as a gift.",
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
          "We designed and built the site, with an events calendar, a media library, a giving page and a partner portal that has its own sign-in. It runs on Astro and Cloudflare, with Sanity for the content and Clerk for sign-in.",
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
          "The free tools and the library on this site, plus an AI assistant for members that answers only from the library and tells you which page it used. It's built on Next.js, with Supabase for accounts and Stripe for payments.",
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
      "We built all of these ourselves and keep them up to date. They're free, and they're a fair sample of how we think about the work.",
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
      "Our first apps for Apple devices are in progress. They're our own products, and none of them is out yet. You'll see them here once they're in the App Store.",
  },

  // Until a review can show, the block says so plainly. Once one can, the
  // block takes `itemsHeading` and lists them instead. The founding-partner
  // rate is for a 30-minute feedback call, never for a review (FOUNDING in
  // lib/content/studio.js). This page doesn't run fill(), so the body states
  // the terms without the {founding} figure and the link shows the rate.
  reviews: {
    heading: "What isn't here yet",
    body:
      "Client reviews. The Tune-Up is new, so our founding-partner rate goes to the first three ministries and the first three businesses that take part in a 30-minute feedback call after the work. A public review is optional and won't affect the price. If a client chooses to share one, it will say they received this rate.",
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
    body: "There's nothing to prepare. Tell us what's going on in your own words, and we'll ask the rest.",
    form: { label: "Book a free call" },
  },
}
