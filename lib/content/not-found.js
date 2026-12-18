// The 404 page (app/not-found.js): shown for any address the site doesn't
// have, and wherever a route calls notFound(). Speaks as "we", like every
// public page except About.
//
// Pure data, import-free, so scripts/validate-content.mjs can load it (it is
// one of the validator's STUDIO_FILES). No sources, so no statistics. No em
// dashes, and no heading or label ends with a period.
//
// `places` are the pages search, AI answers and old links most often meant
// to reach: the two free checks first, as in the header. Names and lines
// match NAV in lib/site.js; keep them in step when a label changes there.
// There is no "Book a free call" button here on purpose: the header already
// carries it, and someone who just hit a dead link wants the page they came
// for first.

export const NOT_FOUND = {
  metaTitle: "Page not found | Data Hygienics",
  metaDescription: "There's no page at this address. Here are the free checks, the services and the guides.",

  hero: {
    eyebrow: "Page not found",
    statement: "No page at this address",
    lede: "The link you followed may be out of date, or the address may have a typo. Search, at the top of the page, looks through everything we've published.",
    home: { label: "Go to the homepage", href: "/" },
    illustration: "loneKey",
  },

  places: {
    heading: "Or try one of these",
    items: [
      { name: "Email Spoofing Check", imperative: "Read your domain's email records", href: "/email-check" },
      { name: "Threat Check", imperative: "Is this real?", href: "/check" },
      { name: "Services", imperative: "See what we do and what it costs", href: "/services" },
      { name: "Free tools", imperative: "Use what we built", href: "/tools" },
      { name: "Guides", imperative: "Set things up, one step at a time", href: "/guides" },
      { name: "Something is wrong right now", imperative: "See who to call first", href: "/urgent" },
    ],
  },
}
