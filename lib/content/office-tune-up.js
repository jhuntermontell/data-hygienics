// The Business Tech & Security Tune-Up (/offices): the same six fixes as the
// Ministry Tune-Up, wrapped for small businesses of up to 40 people with
// logins. It was named the Office Tune-Up; only the labels changed, so the
// file, the export, the offer key (officeTuneUp), the URL and ?for=office
// keep "office". Its focus
// shifts to whoever pays vendors and runs payroll, and step five adds an
// outside check for remote-desktop and VPN sign-in pages. It renders through
// app/components/studio/TuneUpPage.jsx, which documents the content shape;
// lib/content/tune-up.js is its twin for /ministries.
//
// Pure data, import-free. Prices live in lib/content/studio.js
// (OFFERS.officeTuneUp, the care plan, the founding rate and the payment
// terms): copy names them by token, such as {careOfficeFrom} or {founding},
// and the renderer fills them in. Never type a dollar figure here. Change the
// scope here, in the offer sheet and in the engagement letter together.
// This page carries no sources, so it carries no statistics. The tax-preparer
// angle stays off it until a sourced library guide exists (studio plan,
// section 12).
//
// Never promise "every account" (strategy decision of Dec 16, 2026): nobody
// can prove a complete inventory, so the page says Hunter maps the accounts
// the business depends on, keeps "every" for a defined set ("every admin
// account on your map"), and states its scope in `scope`.

export const OFFICE_TUNE_UP = {
  offer: "officeTuneUp",
  // The words people search ("small business"), not the offer's name. 60
  // characters or fewer for the title and 155 for the description once the
  // token is filled (tuneUpMetadata in TuneUpPage.jsx fills it).
  metaTitle: "Small business tech and security tune-up | Data Hygienics",
  metaDescription:
    "Hunter Montell maps the accounts your business depends on, puts each in the company's name and locks it down. Two to three weeks, fixed price, from {officeFrom}.",

  hero: {
    eyebrow: "For small businesses",
    statement: "Keep the keys to your business",
    lede:
      "You shouldn't have to wonder whether a former employee can still get into your email. In two to three weeks, at one fixed price, Hunter Montell maps the accounts your business depends on, puts each one in the company's name and locks it down. He pays the closest attention to whoever pays vendors and runs payroll.",
    primary: { label: "Book a free call", href: "/start-a-project?for=office" },
    secondary: { label: "Check your email records free", href: "/email-check" },
    readout: "Fixed price · Two to three weeks · About two hours with your point person · You keep the keys",
  },

  situation: {
    eyebrow: "Where this usually starts",
    heading: "If any of this sounds familiar",
    items: [
      "The employee who set up your email left, and they still have the admin login.",
      "Whoever pays your bills got an email from a “vendor” with new bank details.",
      "Your web address renews on a former partner's credit card.",
      "People sign in from home through remote desktop or a VPN (virtual private network), and nobody has checked what strangers on the internet can see.",
    ],
    after:
      "None of this means anyone did something wrong. It happens when good people set things up years ago and then move on.",
  },

  freeStep: {
    eyebrow: "Start here, free",
    heading: "Check your company's email records yourself",
    body:
      "Before you talk to anyone, try the free Email Spoofing Check on this site. Type in the part of your company's email address after the @. In about a minute it tells you, in plain English, what other email services are told to do with fake email sent in your name. There's no login, and nothing is stored.",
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
        body: "Your web address, email, website, payroll, accounting, the software your business runs on and social media, plus any AI tools staff have signed up for. For each one, Hunter finds out who really owns it and who could get back in.",
      },
      {
        name: "Ownership",
        imperative: "Put it in the company's name",
        body: "Each account moves to a login the company owns, with two of your people in charge of it. Former employees, contractors and partners lose access.",
      },
      {
        name: "Sign-in",
        imperative: "Lock the doors",
        body: "Two-step sign-in turned on for every admin account on your map that supports it, starting with the people who pay vendors and run payroll. That's the code from your phone after your password. You may see it called MFA (multi-factor authentication).",
      },
      {
        name: "Email",
        imperative: "Make your address harder to forge",
        body: "Hunter sets up three settings for your email address, called SPF, DKIM and DMARC. Together they help other email services recognize fake email sent in your company's name. Once your real email checks out, he tightens them step by step toward turning the fakes away.",
      },
      {
        name: "The safety net",
        imperative: "Check it works",
        body: "Hunter makes sure your important files are backed up, and tests that one backup actually comes back. If you take card payments online, he checks they run through your payment processor's own checkout page, so card numbers never touch your website. He also runs an outside check for remote-desktop and VPN sign-in pages that anyone on the internet can reach, and anything it finds goes to the top of your remaining risks.",
      },
      {
        name: "Your team",
        imperative: "Train them, and write the rule",
        body: "A 45-minute session for your staff, and especially whoever pays vendors and runs payroll, on people pretending to be you or a vendor and fake requests to change where money goes. Before the Tune-Up wraps up, your business agrees to a short written rule: any change to a vendor's payment information, your bank details or an employee's payroll deposit gets confirmed by a second person, by phone, at a number you already had.",
      },
    ],
    limits:
      "One honest limit: none of this stops someone from opening a free Gmail account in your name or a vendor's. No setting can. That's why the training and the payment rule matter. The rule works no matter where the email came from.",
  },

  // What the Tune-Up covers and where it stops (strategy decision of Dec 16,
  // 2026): how accounts are found, what is in and out, a former admin who
  // can't be reached, and the restore test. The ministry page's twin, worded
  // for a business. Change it with the offer sheet and engagement letter.
  scope: {
    eyebrow: "Scope",
    heading: "What the Tune-Up covers, and where it stops",
    lede:
      "No one can promise a complete list of the accounts a business has opened over the years, so the fixed price covers the written scope below.",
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
        "Admin roles in your payroll, accounting and the other apps your business runs on",
      ],
    },
    outOfScope: {
      title: "Not in scope",
      items: [
        "Personal devices, such as the phones and laptops employees own",
        "The bank accounts themselves",
        "Settings inside your business apps, beyond who holds the admin roles",
      ],
    },
    notes: [
      {
        title: "A former admin who can't be reached",
        body:
          "If a former employee or contractor still holds an account and can't be reached, Hunter goes through the provider's own recovery process and dates each step in the change log. How long that takes is up to the provider, so no timeline is promised.",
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
        body: "One page, adopted by the owner or partners, that says how a change to where vendor payments and payroll go gets confirmed.",
      },
      {
        title: "Top five remaining risks",
        body: "In plain English, with rough costs to fix each one. Where a free option or a tool you already pay for will do, that comes first.",
      },
      {
        title: "30-minute walkthrough",
        body: "For the owner or partners, so the people responsible understand what they now hold.",
      },
    ],
    // A sample of the account map (public/samples/), approved by the owner on
    // Dec 16, 2026. Fictional, and it holds no passwords or real data.
    sample: {
      label: "See a sample account map",
      href: "/samples/sample-account-map.pdf",
      note: "A one-page PDF for a fictional church. A business's map has the same columns.",
    },
  },

  rules: {
    eyebrow: "How your access is handled",
    heading: "You keep the keys",
    items: [
      "Hunter never handles money, card data or bank details.",
      "Only your point person can change where payments and payroll go.",
      "Hunter signs in with his own named account, or with your point person sitting beside him.",
      "He will never ask for a password by email or text. If a message like that arrives with his name on it, it isn't from him.",
      "If a change could interrupt your email or website, your point person hears about it first and picks the time.",
      "When the work is done, Hunter removes his own access and confirms it in writing.",
      "If you keep the care plan, Hunter's named account stays on your map, and you can remove it any time.",
    ],
    readout: "No money handled · No passwords by email or text · Access removed at the end",
  },

  price: {
    eyebrow: "One fixed price",
    heading: "Priced by people with logins",
    notes: [
      "More than 40 people with logins? You get a written quote.",
      "Running a small nonprofit? You pay the ministry price for the same work.",
    ],
    body: [
      "“People with logins” means employees and contractors who have an account on any of the systems above. You pay half when you sign and half on delivery. The price is fixed, and you get it in writing before anything begins.",
      "If the work turns up a cost from another company, such as a domain renewal or a business email license, you pay that company directly, and nothing is bought without your approval.",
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
      body: "A help desk, same-day response, repairs to computers, printers or networks, and any system that holds health records covered by HIPAA (the federal health privacy law). If you need an IT provider on call, Hunter will say so and help you choose one. He takes no referral fee for that. The Keep the Keys care plan starts at {careOfficeFrom} a month, and you're free to stop at the Tune-Up.",
    },
  },

  who: {
    eyebrow: "Who you'll be working with",
    heading: "One person, start to finish",
    body: [
      "Hunter Montell does every part of the Tune-Up himself. He has worked in incident response and federal cybersecurity compliance, and spent two years as the technology advisor to more than 50 businesses at a managed IT provider. He holds the CompTIA Security+ certification.",
      "Hunter sells his own time and his own tools, and takes no referral fees. So when Microsoft 365, Google Workspace or the tools you already pay for are enough, he'll tell you so and set those up first.",
    ],
    link: { label: "About Hunter", href: "/about" },
    readout: "No referral fees · No affiliate links · No sponsorships",
  },

  faq: {
    eyebrow: "Questions",
    heading: "Before you call",
    items: [
      {
        q: "We already have an IT provider. Do we still need this?",
        a: "Maybe not. The Tune-Up works alongside them. Its job is to make sure the company, not the provider and not a former employee, owns the accounts it depends on, and that the account map is written down.",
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
        a: "No. It's hands-on work: the fixes get made. It isn't an audit, an assessment, a certification or legal advice, and no one can make a business immune to scams.",
      },
      {
        q: "We have a cyber insurance renewal coming. Does this help?",
        a: "Yes. Bring the renewal questionnaire to the call. The Tune-Up helps you answer it accurately, and the account map and change log are your record. Your business signs the application, not Hunter.",
      },
      {
        q: "Can you fix our website too?",
        a: "Sometimes, and it's quoted separately. If the site you already have does the job, Hunter will say so. The Tune-Up doesn't require a new website.",
      },
      {
        q: "What happens after?",
        a: "You have the account map, the change log and your top five remaining risks, and Hunter's access is gone. Some businesses stop there. If you want one person checking each month, the Keep the Keys care plan starts at {careOfficeFrom} a month.",
      },
    ],
  },

  closing: {
    heading: "Start with a 20-minute call",
    body:
      "It's free, and you don't need to know anything technical. If you put your web address on the form, Hunter looks at your email and website from the outside before the call and walks you through what he found. You'll get a fixed price in writing by the end of the next business day, and the decision is yours.",
    primary: { label: "Book a free call", href: "/start-a-project?for=office" },
    secondary: { label: "Or check your email records first", href: "/email-check" },
  },
}
