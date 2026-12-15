// The Ministry Tech & Security Tune-Up (/ministries): hands-on, fixed-price
// help for churches and ministries. It runs as a 90-day test from Dec 15, 2026
// (see the key decisions log in design/strategy/business-plan-2026.md); the
// business plan still governs everything else.
//
// Pure data, import-free. The scope, prices and promises match the offer sheet
// and engagement letter the owner keeps outside this repo, so change all three
// together. Prices live in PRICES and are rendered through fillPrices() on the
// page: copy says {carePlan} or {founding}, never a typed dollar figure.
// This page carries no sources, so it carries no statistics.

export const PRICES = {
  tiers: [
    { label: "Up to 10", amount: 750 },
    { label: "11 to 25", amount: 1100 },
    { label: "26 to 40", amount: 1500 },
  ],
  carePlanFrom: 150,
  foundingDiscountPercent: 25,
}

export const TUNE_UP = {
  path: "/ministries",
  name: "Ministry Tech & Security Tune-Up",
  shortName: "Ministry Tune-Up",
  metaTitle: "Ministry Tech & Security Tune-Up | Data Hygienics",
  metaDescription:
    "Hands-on, fixed-price help for churches and ministries: every account in your ministry's name, two-step sign-in on, and email that's harder to forge.",

  hero: {
    eyebrow: "For churches and ministries",
    statement: "Keep the keys to your ministry",
    lede:
      "The Ministry Tech & Security Tune-Up is hands-on work at one fixed price. In two to three weeks, Hunter finds every account your ministry depends on and puts each one back in your hands, locked down.",
    primary: { label: "Book a free 20-minute call", href: "/contact" },
    secondary: { label: "Check your email records free", href: "/email-check" },
    readout: "Fixed price · Two to three weeks · About 2 hours on site · You keep the keys",
  },

  situation: {
    eyebrow: "Where this usually starts",
    heading: "If any of this sounds familiar",
    items: [
      "The volunteer who built the website moved on, and the password went with them.",
      "Staff got an email “from the pastor” asking for gift cards.",
      "No one is sure who renews the domain, or when.",
      "Online giving works, but no one has checked how it's set up.",
    ],
    after:
      "None of this means anyone did something wrong. It happens when good people set things up years ago and then move on.",
  },

  freeStep: {
    eyebrow: "Start here, free",
    heading: "Check your church's email records yourself",
    body:
      "Before you talk to anyone, type your ministry's email domain into our Email Spoofing Check. In about a minute it reads your public email records and tells you in plain English what other mail servers are told to do with mail forged from your address. There's no login and nothing is stored.",
    card: {
      name: "Email Spoofing Check",
      imperative: "Read your domain's email records. Free",
      readout: "Free · No login",
      href: "/email-check",
    },
    after: "If the result is clean, that's one thing off your list. If it isn't, fixing it is step four below.",
  },

  work: {
    eyebrow: "The work",
    heading: "Six fixes, made for you",
    lede: "You get the fixes themselves, with a record of what was done. Your point person approves every change first.",
    steps: [
      {
        name: "Every account",
        imperative: "Find it",
        body: "Domain, email, website, giving, church software and social media. For each one, who really owns it and who can get back in.",
      },
      {
        name: "Ownership",
        imperative: "Put it in your name",
        body: "Each account moves to a login the ministry owns, with two of your people as admins. Access for people who have moved on is removed.",
      },
      {
        name: "Sign-in",
        imperative: "Lock the doors",
        body: "Two-step sign-in, which you may see called MFA (multi-factor authentication), turned on for every admin account that supports it.",
      },
      {
        name: "Email",
        imperative: "Stop forged mail",
        body: "Email authentication set up for your domain. The three records are called SPF, DKIM and DMARC. Together they let other mail servers recognize mail forged from your church's address, and Hunter tightens the setting toward refusing it once your real email checks out.",
      },
      {
        name: "The safety net",
        imperative: "Check it works",
        body: "Backups confirmed for your website and key data, with one restore tested. Hunter also checks that online giving uses your processor's hosted checkout, so card numbers never touch your website.",
      },
      {
        name: "Your team",
        imperative: "Train them",
        body: "One 45-minute session for staff and key volunteers on gift-card, impersonation and payment-change scams.",
      },
    ],
    limits:
      "One thing email authentication can't do: it won't stop someone opening a free Gmail account in your pastor's name. Nothing in your settings can. That is why step six exists, so your team knows what to do when that message arrives.",
  },

  deliverables: {
    eyebrow: "Yours to keep",
    heading: "What's in your hands at the end",
    items: [
      { title: "Account map", body: "Every account, its owner, its admins and the way back in if someone leaves." },
      { title: "Change log", body: "Everything that was changed, when and why." },
      {
        title: "Top 5 remaining risks",
        body: "In plain English, with rough costs to fix each one. Where a free option or a tool you already pay for will do, that comes first.",
      },
      {
        title: "30-minute walkthrough",
        body: "For your pastor, staff or board, so the people responsible understand what they now hold.",
      },
    ],
  },

  rules: {
    eyebrow: "How your access is handled",
    heading: "You keep the keys",
    items: [
      "Hunter never handles donations, card data or bank details.",
      "Only your point person can change where giving deposits go.",
      "Hunter signs in with his own named account, or with your point person sitting beside him.",
      "He will never ask for a password by email or text. If a message like that arrives with his name on it, it isn't from him.",
      "Before any change that could interrupt email or the website, your point person hears about it and picks the time.",
      "When the work is done, Hunter removes his own access and confirms it in writing.",
    ],
    readout: "No donations handled · No passwords by email or text · Access removed at the end",
  },

  price: {
    eyebrow: "One fixed price",
    heading: "Priced by people with logins",
    larger: "More than 40 people with logins? You get a written quote.",
    body: [
      "“People with logins” means staff and volunteers who have an account on any of the systems above. You pay half to start and half on delivery. The price is fixed, and you get it in writing before anything begins.",
      "If the work turns up a cost from another company, such as a domain renewal, you pay that company directly, and nothing is bought without your approval.",
    ],
    founding:
      "Founding-partner rate: {founding} off for the first three ministries that share a testimonial. You approve the wording and decide whether you're named.",
    needs: {
      title: "What we need from you",
      items: [
        "One point person who can approve changes",
        "A second person to hold admin rights alongside them",
        "About 2 hours on site with your point person",
        "45 minutes of staff time for the training session",
      ],
    },
    excluded: {
      title: "Not included",
      body: "Website rebuilds and ongoing support are separate. Care plans start at {carePlan} a month, and you're free to stop at the Tune-Up.",
    },
  },

  who: {
    eyebrow: "Who you'll be working with",
    heading: "One person, start to finish",
    body: [
      "Hunter runs Data Hygienics. He has worked in incident response and in federal cybersecurity, and spent years advising small organizations on security at an IT provider. He holds the CompTIA Security+ certification.",
      "Data Hygienics sells no one else's security products and takes no referral fees. So when Squarespace or the tools you already pay for are enough, Hunter will tell you so and set those up first.",
    ],
    readout: "No referral fees · No affiliate links",
  },

  faq: {
    eyebrow: "Questions",
    heading: "Before you call",
    items: [
      {
        q: "We already have a volunteer who handles this. Do we still need it?",
        a: "Maybe not, and that volunteer is a gift. The Tune-Up works with them. Its job is to make sure the ministry would be fine if they moved or got busy: every account in the ministry's name, two admins on each, and the map written down. Many volunteers are glad to have it.",
      },
      {
        q: "Do you need our passwords?",
        a: "No. Hunter signs in with his own named account that you can see and remove, or works with your point person signed in beside him. He will never ask for a password by email or text.",
      },
      {
        q: "Will our email or website go down?",
        a: "Not without your say. Before any change that could interrupt email or the website, your point person is told and picks the time. Some changes to your domain's settings take up to 48 hours to reach everyone, so those are scheduled with care.",
      },
      {
        q: "Is this an audit?",
        a: "No. It's hands-on work: the fixes get made. It isn't an audit, an assessment, a certification or legal advice, and no one can make an organization immune to scams. For the same reason, Data Hygienics will never issue an independent evidence record for a ministry Hunter did hands-on work for. That would be checking our own work.",
      },
      {
        q: "Can you build our website?",
        a: "Sometimes, and it's quoted separately. If Squarespace or the site you already have does the job, Hunter will say so. The Tune-Up doesn't require a new website.",
      },
      {
        q: "What happens after?",
        a: "You have the account map, the change log and your top 5 remaining risks, and Hunter's access is gone. Some ministries stop there. If you want one person to call each month, care plans start at {carePlan} a month.",
      },
    ],
  },

  closing: {
    heading: "Start with a 20-minute call",
    body:
      "It's free. Hunter asks a few questions and, with your OK, runs a quick outside check of your email and website. Then you get a fixed quote in writing, and the decision is yours. Mention the Tune-Up in your message.",
    primary: { label: "Book a free 20-minute call", href: "/contact" },
    secondary: { label: "Or check your email records first", href: "/email-check" },
  },
}
