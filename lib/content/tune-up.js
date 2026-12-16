// The Ministry Tech & Security Tune-Up (/ministries): hands-on, fixed-price
// help for churches, ministries and small nonprofits. It started as a 90-day
// test on Dec 15, 2026 and is now one of the studio's two Tune-Up pages
// (/offices is the other); both render through
// app/components/studio/TuneUpPage.jsx, which documents the content shape.
//
// Pure data, import-free. The scope, prices and promises match the offer sheet
// and engagement letter the owner keeps outside this repo, so change all three
// together. Prices live in lib/content/studio.js (OFFERS.ministryTuneUp, the
// care plan, the founding rate and the payment terms): copy names them by
// token, such as {careMinistryFrom}, {founding} or {paidInFullUnder}, and the
// renderer fills them in. Never type a dollar figure here.
// This page carries no sources, so it carries no statistics, and it never
// names Verified.
//
// Never promise "every account" (strategy decision of Dec 16, 2026): nobody
// can prove a complete inventory, so the page says Hunter maps the accounts
// the ministry depends on, keeps "every" for a defined set ("every admin
// account on your map"), and states its scope in `scope`.

export const TUNE_UP = {
  offer: "ministryTuneUp",
  // The words people search ("church"), not the offer's name. 60 characters
  // or fewer for the title and 155 for the description once the token is
  // filled (tuneUpMetadata in TuneUpPage.jsx fills it).
  metaTitle: "Church tech and security tune-up | Data Hygienics",
  metaDescription:
    "Hunter Montell maps the accounts your church depends on, puts each in the church's name and locks it down. Two to three weeks, fixed price, from {ministryFrom}.",

  hero: {
    eyebrow: "For churches, ministries and small nonprofits",
    statement: "Keep the keys to your ministry",
    lede:
      "You shouldn't have to wonder who can get into your church's email, website or giving. In two to three weeks, at one fixed price, Hunter Montell maps the accounts your ministry depends on, puts each one back in the church's name and locks it down.",
    primary: { label: "Book a free call", href: "/start-a-project?for=ministry" },
    secondary: { label: "Check your email records free", href: "/email-check" },
    readout: "Fixed price · Two to three weeks · About two hours with your point person · You keep the keys",
  },

  situation: {
    eyebrow: "Where this usually starts",
    heading: "If any of this sounds familiar",
    items: [
      "The volunteer who built the website moved on, and the password went with them.",
      "Someone on staff got an email “from the pastor” asking for gift cards.",
      "Nobody is quite sure who renews your web address, or when.",
      "Online giving works, but nobody has checked how it's set up.",
    ],
    after:
      "None of this means anyone did something wrong. It happens when good people set things up years ago and then move on.",
  },

  freeStep: {
    eyebrow: "Start here, free",
    heading: "Check your church's email records yourself",
    body:
      "Before you talk to anyone, try the free Email Spoofing Check on this site. Type in the part of your church's email address after the @. In about a minute it tells you, in plain English, what other email services are told to do with fake email sent in your name. There's no login, and nothing is stored.",
    card: {
      name: "Email Spoofing Check",
      imperative: "Read your domain's email records",
      readout: "Free · No login",
      href: "/email-check",
    },
    after: "If the result is clean, that's one thing off your list. If it isn't, fixing it is step four below.",
  },

  work: {
    eyebrow: "The work",
    heading: "Six fixes, made for you",
    lede: "Hunter doesn't hand you a report and leave. He makes the fixes himself and writes down what he did. Your point person approves every change first.",
    steps: [
      {
        name: "Your accounts",
        imperative: "Find them",
        body: "Your web address, email, website, giving, church software and social media, plus any AI tools staff have signed up for. For each one, Hunter finds out who really owns it and who could get back in.",
      },
      {
        name: "Ownership",
        imperative: "Put it in your name",
        body: "Each account moves to a login the ministry owns, with two of your people in charge of it. Anyone who has moved on loses access.",
      },
      {
        name: "Sign-in",
        imperative: "Lock the doors",
        body: "Two-step sign-in turned on for every admin account on your map that supports it. That's the code from your phone after your password. You may see it called MFA (multi-factor authentication).",
      },
      {
        name: "Email",
        imperative: "Make your address harder to forge",
        body: "Hunter sets up three settings for your email address, called SPF, DKIM and DMARC. Together they help other email services recognize fake email sent in your church's name. Once your real email checks out, he tightens them step by step toward turning the fakes away.",
      },
      {
        name: "The safety net",
        imperative: "Check it works",
        body: "Hunter makes sure your website and important files are backed up, and tests that one backup actually comes back. He also checks that online giving uses your payment processor's own checkout page, so card numbers never touch your website.",
      },
      {
        name: "Your team",
        imperative: "Train them, and write the rule",
        body: "A 45-minute session for staff and key volunteers on gift-card scams, people pretending to be the pastor, and fake requests to change where money goes. Before the Tune-Up wraps up, your ministry agrees to a short written rule: any change to bank details, a payroll deposit or a vendor's payment information gets confirmed by a second person, by phone, at a number you already had. You also get a simple line to share with your church: our leaders will never ask you for gift cards.",
      },
    ],
    limits:
      "One honest limit: none of this stops someone from opening a free Gmail account in your pastor's name. No setting can. That's why the training matters, so your team knows what to do when that email shows up.",
  },

  // What the Tune-Up covers and where it stops (strategy decision of Dec 16,
  // 2026): how accounts are found, what is in and out, a former admin who
  // can't be reached, and the restore test. Change it with the offer sheet
  // and engagement letter.
  scope: {
    eyebrow: "Scope",
    heading: "What the Tune-Up covers, and where it stops",
    lede:
      "No one can promise a complete list of the accounts a church has opened over the years, so the fixed price covers the written scope below.",
    found: {
      title: "How Hunter finds your accounts",
      body:
        "He starts with a walk-through with your point person. Then he reads your billing and card statements, the admin lists in the systems you already use, and your domain's records. What he finds goes on your account map, and anything he can't settle is listed there as unresolved.",
    },
    inScope: {
      title: "In scope",
      items: [
        "Your web address and its DNS settings, which tell the internet where to find your email and website",
        "Email",
        "Your website",
        "Social media",
        "Backups",
        "AI tools your staff use",
        "Admin roles in your giving, church management and accounting software",
      ],
    },
    outOfScope: {
      title: "Not in scope",
      items: [
        "Personal devices, such as the phones and laptops staff and volunteers own",
        "The bank accounts themselves",
        "Settings inside your giving, church and accounting software, beyond who holds the admin roles",
      ],
    },
    notes: [
      {
        title: "A former admin who can't be reached",
        body:
          "If a former volunteer or staff member still holds an account and can't be reached, Hunter goes through the provider's own recovery process and dates each step in the change log. How long that takes is up to the provider, so no timeline is promised.",
      },
      {
        title: "One sample restore",
        body: "The backup check is one sample restore, to show that a backup actually comes back. It isn't a full disaster-recovery test.",
      },
    ],
  },

  deliverables: {
    eyebrow: "Yours to keep",
    heading: "What's in your hands at the end",
    items: [
      {
        title: "Account map",
        body: "Each account found, its owner, its admins, the way back in if someone leaves, and anything still unresolved.",
      },
      { title: "Change log", body: "Everything that was changed, when and why." },
      {
        title: "Payment-change rule",
        body: "One page, adopted by your leadership, that says how a change to where money goes gets confirmed.",
      },
      {
        title: "Top five remaining risks",
        body: "In plain English, with rough costs to fix each one. Where a free option or a tool you already pay for will do, that comes first.",
      },
      {
        title: "30-minute walkthrough",
        body: "For your pastor, staff or board, so the people responsible understand what they now hold.",
      },
    ],
    // A sample of the account map (public/samples/), approved by the owner on
    // Dec 16, 2026. Fictional, and it holds no passwords or real data.
    sample: {
      label: "See a sample account map",
      href: "/samples/sample-account-map.pdf",
      note: "A one-page PDF for a fictional church, with no real organization or data.",
    },
  },

  rules: {
    eyebrow: "How your access is handled",
    heading: "You keep the keys",
    items: [
      "Hunter never handles donations, card data or bank details.",
      "Only your point person can change where giving deposits go.",
      "Hunter signs in with his own named account, or with your point person sitting beside him.",
      "He will never ask for a password by email or text. If a message like that arrives with his name on it, it isn't from him.",
      "If a change could interrupt your email or website, your point person hears about it first and picks the time.",
      "When the work is done, Hunter removes his own access and confirms it in writing.",
      "If you keep the care plan, Hunter's named account stays on your map, and you can remove it any time.",
    ],
    readout: "No donations handled · No passwords by email or text · Access removed at the end",
  },

  price: {
    eyebrow: "One fixed price",
    heading: "Priced by people with logins",
    notes: [
      "More than 40 people with logins? You get a written quote.",
      "Small nonprofits get the same scope at the same price.",
    ],
    body: [
      "“People with logins” means staff and volunteers who have an account on any of the systems above. A fixed fee under {paidInFullUnder} is paid in full when you sign. At {paidInFullUnder} or more, you pay half when you sign and half on delivery. The price is fixed, and you get it in writing before anything begins.",
      "If the work turns up a cost from another company, such as a domain renewal, you pay that company directly, and nothing is bought without your approval.",
    ],
    founding:
      "Founding-partner rate: {founding} off for the first three ministries and the first three businesses that take part in a 30-minute feedback call after the work. A public review is optional and won't affect your price. If you choose to share one, it will say you received this rate.",
    needs: {
      title: "What Hunter needs from you",
      items: [
        "One point person who can approve changes",
        "A second person to hold admin rights alongside them",
        "About two hours with your point person: on site in Broward, Miami-Dade and Palm Beach counties, or by video call elsewhere in the US",
        "45 minutes of staff time for the training session",
      ],
    },
    excluded: {
      title: "Not included",
      body: "Website rebuilds and ongoing support are separate. The Keep the Keys care plan starts at {careMinistryFrom} a month, and you're free to stop at the Tune-Up.",
    },
  },

  who: {
    eyebrow: "Who you'll be working with",
    heading: "One person, start to finish",
    body: [
      "Hunter Montell does every part of the Tune-Up himself. He has worked in incident response and federal cybersecurity compliance, and spent two years as the technology advisor to more than 50 businesses at a managed IT provider. He holds the CompTIA Security+ certification.",
      "Hunter sells his own time and his own tools, and takes no referral fees. So when Squarespace or the tools you already pay for are enough, he'll tell you so and set those up first.",
    ],
    link: { label: "About Hunter", href: "/about" },
    readout: "No referral fees · No affiliate links · No sponsorships",
  },

  faq: {
    eyebrow: "Questions",
    heading: "Before you call",
    items: [
      {
        q: "We already have a volunteer who handles this. Do we still need it?",
        a: "Maybe not, and that volunteer is a gift. The Tune-Up works with them. Its job is to make sure the ministry would be fine if they moved or got busy: the accounts it depends on in the ministry's name, two admins on each, and the account map written down. Many volunteers are glad to have it.",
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
        a: "No. It's hands-on work: the fixes get made. It isn't an audit, an assessment, a certification or legal advice, and no one can make an organization immune to scams.",
      },
      {
        q: "We have a cyber insurance renewal coming. Does this help?",
        a: "Yes. Bring the renewal questionnaire to the call. The Tune-Up helps you answer it accurately, and the account map and change log are your record. Your ministry signs the application, not Hunter.",
      },
      {
        q: "Can you build our website?",
        a: "Sometimes, and it's quoted separately. If Squarespace or the site you already have does the job, Hunter will say so. The Tune-Up doesn't require a new website.",
      },
      {
        q: "What happens after?",
        a: "You have the account map, the change log and your top five remaining risks, and Hunter's access is gone. Some ministries stop there. If you want one person checking each month, the Keep the Keys care plan starts at {careMinistryFrom} a month.",
      },
    ],
  },

  closing: {
    heading: "Start with a 20-minute call",
    body:
      "It's free, and you don't need to know anything technical. If you put your web address on the form, Hunter looks at your email and website from the outside before the call and walks you through what he found. You'll get a fixed price in writing by the end of the next business day, and the decision is yours.",
    primary: { label: "Book a free call", href: "/start-a-project?for=ministry" },
    secondary: { label: "Or check your email records first", href: "/email-check" },
  },
}
