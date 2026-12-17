// Copy for /urgent, "Something is wrong right now" (studio plan of Dec 15,
// 2026, section 6). Pure data, import-free, so scripts/validate-content.mjs
// can load it; the validator's Studio section checks it.
//
// Rules for this page: the first paragraph says plainly that we can't
// respond today and that this isn't an emergency line. The page speaks as
// "we" (owner decision, Dec 17, 2026) and says once that "we" is one person. People who can act
// today come first, in order: the bank if money moved, then the insurer,
// then the IT provider or the account provider's own recovery page. Links go
// only to official addresses. Nothing promises a reply faster than the end
// of the next business day. No statistics, no fear language, and the same
// "never a password by email or text" line as everywhere else.

export const URGENT = {
  path: "/urgent",
  metaTitle: "Something is wrong: who to call first | Data Hygienics",
  metaDescription:
    "Locked out, hacked or tricked into sending money? Call your bank, your insurer or your IT provider first. They can act today. We reply by the end of the next business day.",

  hero: {
    eyebrow: "Not an emergency line",
    statement: "Something is wrong right now",
    lede: "We can't promise a reply today, and this isn't an emergency line. The “we” behind this site is one person with a day job. Start with the first thing on this list that fits. Each one puts you in touch with people who can act today. We come last on this page on purpose.",
  },

  // In order. `links` go to official pages only, and each shows its address
  // so it can be typed into the address bar instead of followed.
  steps: [
    {
      id: "money",
      heading: "If money was sent",
      body: [
        "Call your bank now, on the number printed on your card or statement. Say it was fraud and ask them to recall the payment.",
        "Then report it to the FBI at ic3.gov. The sooner both happen, the better the chance of getting the money back.",
      ],
      links: [{ label: "The FBI's Internet Crime Complaint Center", address: "ic3.gov", href: "https://www.ic3.gov/" }],
    },
    {
      id: "insurance",
      heading: "If you have cyber insurance",
      body: [
        "Call the claims number on your policy before you change anything else. Many policies include a response team, and some require you to call them first.",
      ],
      links: [],
    },
    {
      id: "locked-out",
      heading: "If you're locked out of email or an account",
      body: [
        "If an IT provider looks after your email or computers, call them first.",
        "Otherwise, use your email or account provider's own recovery page, typed into the address bar, never a link from a message. For Google, that is the account recovery page. For Microsoft 365, ask whoever manages Microsoft 365 for your organization to reset your sign-in. Microsoft's own reset page works only if your organization has turned it on.",
        "Once you're back in, change the password, sign out every other session and look for forwarding rules you didn't create.",
      ],
      links: [
        {
          label: "Google account recovery",
          address: "accounts.google.com/signin/recovery",
          href: "https://accounts.google.com/signin/recovery",
        },
        {
          label: "Microsoft work or school password reset",
          address: "passwordreset.microsoftonline.com",
          href: "https://passwordreset.microsoftonline.com/",
        },
      ],
    },
    {
      id: "impersonation",
      heading: "If someone is pretending to be your pastor or your boss",
      body: [
        "Tell your staff and volunteers in person or by phone: nobody from this organization will ask for gift cards or a change of bank details by email or text. Don't reply to the message.",
      ],
      links: [
        { label: "Threat Check: a vendor emailed new bank details", href: "/check/vendor-new-bank-details" },
        { label: "Is this real? Check another one", href: "/check" },
      ],
    },
    {
      id: "on-site",
      heading: "If you need someone on site today",
      // Shown while PARTNER (below) is null. When a partner is set, the
      // page shows the partner's name and number instead.
      body: ["Call a local IT provider. Ask whether they handle incident response and what the first hour costs."],
      links: [],
    },
  ],

  // The short form at the end (plan section 6, block 7). Field wording lives
  // in lib/intake/fields.js (URGENT_QUESTIONS); it posts to app/api/inquiries
  // with kind "urgent".
  tellHunter: {
    eyebrow: "Once you've made those calls",
    heading: "Then tell us",
    body: "Leave your name, how to reach you and a line about what happened. We'll reply by the end of the next business day and help you work out what to fix so it doesn't happen again.",
    button: "Send",
    sentHeading: "We have your message",
    sentBody:
      "We'll reply by the end of the next business day. If money moved and you haven't called your bank yet, call them now.",
  },

  readout: "Not an emergency line · A reply by the end of the next business day",
  passwordLine: "We will never ask for a password by email or text.",
}

// ── LOCAL PARTNER SLOT ────────────────────────────────────────────────────
// Empty on purpose. The page renders nothing for it while this is null.
//
// Set it only when the owner has picked a South Florida IT provider or
// incident-response firm he would trust with a client, and has their
// written permission to publish the name and number (plan section 6, owner
// action 1). No referral fee changes hands in either direction, and the
// page says so with PARTNER_NOTE. Shape:
//
//   export const PARTNER = { name: "Example IT", phone: "(954) 555-0100", note: "Handles incident response in Broward and Palm Beach." }
//
// `note` is optional. `name` is a label, so it never ends with a period
// (the validator checks). The phone is written as it should read; the page
// builds the tel: link.
export const PARTNER = null

export const PARTNER_NOTE = "We don't take a fee for this referral."
