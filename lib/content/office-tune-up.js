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
// Voice (owner decision, Dec 17, 2026): the page speaks as "we". Hunter's
// name stays out of the hero, the headings and the meta title; the `who`
// section is the bio, in his own first person, and it names him once and
// says the "we" is him.
//
// Never promise "every account" (strategy decision of Dec 16, 2026): nobody
// can prove a complete inventory, so the page says we map the accounts the
// business depends on, keeps "every" for a defined set ("every admin account
// on your map"), and states its scope in `scope`.

export const OFFICE_TUNE_UP = {
  offer: "officeTuneUp",
  // The words people search ("small business"), not the offer's name. 60
  // characters or fewer for the title and 155 for the description once the
  // token is filled (tuneUpMetadata in TuneUpPage.jsx fills it).
  metaTitle: "Small business tech and security tune-up | Data Hygienics",
  metaDescription:
    "We map the accounts your business depends on, put each one in the company's name and lock it down. Two to three weeks, at a fixed price from {officeFrom}.",

  hero: {
    eyebrow: "For small businesses",
    statement: "Keep the keys to your business",
    lede:
      "Your business runs on more logins than anyone has written down. In the Business Tech & Security Tune-Up, we spend two to three weeks mapping the accounts it depends on, putting each one in the company's name and locking it down. Whoever pays vendors and runs payroll gets the closest look. The price is fixed, and you'll have it in writing before we start.",
    primary: { label: "Book a free call", href: "/start-a-project?for=office" },
    secondary: { label: "Check your email records free", href: "/email-check" },
    readout: "About two hours of your point person's time · On site in South Florida or by video call",
    illustration: "resetCode",
  },

  situation: {
    heading: "If any of this sounds familiar",
    items: [
      "The employee who set up your email left, and still has the admin login.",
      "Accounts payable got an email from a vendor with new bank details.",
      "The web address renews on a former partner's credit card.",
      "People sign in from home through remote desktop or a VPN (virtual private network), and nobody has checked what the internet can see.",
    ],
    after:
      "Nobody did anything wrong. Someone capable set it all up years ago, and then they moved on.",
  },

  freeStep: {
    eyebrow: "Start here, free",
    heading: "Check your company's email records yourself",
    body:
      "Before you talk to us, try the free Email Spoofing Check. Type in the part of your company's email address after the @, and in about a minute it tells you what other email services are told to do with fake email sent in your name. There's nothing to sign up for.",
    card: {
      name: "Email Spoofing Check",
      imperative: "Read your domain's email records",
      readout: "About a minute · Nothing stored",
      href: "/email-check",
    },
    after: "If the result is clean, that's one thing off your list. If it isn't, fixing it is step four below.",
  },

  work: {
    heading: "Six fixes, made for you",
    lede: "We make the changes ourselves and write each one down. Your point person approves every change before we make it.",
    steps: [
      {
        name: "Your accounts",
        imperative: "Find them",
        body: "Your web address, email, website, payroll, accounting, the software your business runs on and social media, plus any AI tools staff have signed up for. For each one, we write down who really owns it and who could get back in.",
      },
      {
        name: "Ownership",
        imperative: "Put it in the company's name",
        body: "Each account moves to a login the company owns, with two of your people as admins. We remove access for employees, contractors and partners who have moved on.",
      },
      {
        name: "Sign-in",
        imperative: "Lock the doors",
        body: "We turn on two-step sign-in for every admin account on your map that supports it, starting with the people who pay vendors and run payroll. That's the code from your phone after your password. You may see it called MFA, short for multi-factor authentication.",
      },
      {
        name: "Email",
        imperative: "Make your address harder to fake",
        body: "We set up three settings for your email address, called SPF, DKIM and DMARC. Together they help other email services recognize fake email sent in your company's name. Once your real email checks out, we tighten them toward refusing the fakes.",
      },
      {
        name: "The safety net",
        imperative: "Check it works",
        body: "We confirm your key data is backed up and test one restore. If you take card payments online, we check they run through your payment processor's own checkout page, so card numbers never touch your website. We also look from the outside for remote-desktop and VPN sign-in pages that anyone on the internet can reach. Anything we find goes to the top of your remaining risks.",
      },
      {
        name: "Your team",
        imperative: "Train them, and write the rule",
        body: "A 45-minute session for staff on impersonation and payment-change scams, aimed especially at whoever pays vendors and runs payroll. Before we finish, your business adopts a short written rule. Any change to a vendor's payment instructions, your bank details or an employee's payroll deposit gets confirmed by a second person, by phone, at a number you already had.",
      },
    ],
    limits:
      "Email authentication won't stop someone from opening a free Gmail account in your name or a vendor's, and no setting on your side can. That's what step six is for. The payment-change rule works no matter where the email came from.",
  },

  // What the Tune-Up covers and where it stops (strategy decision of Dec 16,
  // 2026): how accounts are found, what is in and out, a former admin who
  // can't be reached, and the restore test. The ministry page's twin, worded
  // for a business. Change it with the offer sheet and engagement letter.
  scope: {
    heading: "What the Tune-Up covers, and where it stops",
    lede:
      "No one can promise a complete list of the accounts a business has opened over the years, so the fixed price covers the written scope below.",
    found: {
      title: "How we find your accounts",
      body:
        "We start with a walk-through with your point person. Then we read your billing and card statements, the admin lists in the systems you already use, and your domain's records. What we find goes on your account map, and anything we can't settle is listed there as unresolved.",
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
          "If a former employee or contractor still holds an account and can't be reached, we go through the provider's own recovery process and date each step in the change log. How long that takes is up to the provider, so we don't promise a timeline.",
      },
      {
        title: "One sample restore",
        body: "The backup check is one sample restore, to show that a backup actually comes back. It isn't a full disaster-recovery test.",
      },
    ],
  },

  deliverables: {
    heading: "What's in your hands at the end",
    // The four documents, in the order of the first four items below.
    illustration: "documents",
    items: [
      {
        title: "Account map",
        body: "Each account we found, its owner, its admins, the way back in if someone leaves, and anything still unresolved.",
      },
      { title: "Change log", body: "Everything we changed, when and why." },
      {
        title: "Payment-change rule",
        body: "One page, adopted by the owner or partners, that says how a change to where vendor payments and payroll go gets confirmed.",
      },
      {
        title: "Top five remaining risks",
        body: "What's still worth fixing, with a rough cost for each. If a free option or a tool you already pay for will do, it's listed first.",
      },
      {
        title: "30-minute walkthrough",
        body: "For the owner or partners, so the people in charge know what they now hold.",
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
    heading: "You keep the keys",
    items: [
      "We never touch money, card numbers or bank details.",
      "Only your point person can change where payments and payroll go.",
      "We sign in with an account in our own name, or with your point person sitting beside us.",
      "We will never ask for a password by email or text. If a message like that shows up with our name on it, it isn't from us.",
      "If a change could take email or the website down for a while, your point person hears about it first and picks the time.",
      "When the work is done, we remove our own access and confirm it in writing.",
      "If you keep the care plan, the account in our name stays on your map, and you can remove it any time.",
    ],
    // True of the Tune-Up engagement letter, section 5. A sentence under the
    // rules, not a readout.
    note: "The same rules are written into the letter you sign.",
  },

  price: {
    eyebrow: "One fixed price",
    heading: "Priced by how many people have logins",
    notes: [
      "More than 40 people with logins? We'll write you a quote.",
      "Running a small nonprofit? You pay the ministry price for the same work.",
    ],
    body: [
      "“People with logins” means employees and contractors with an account on any of the systems above. You pay half when you sign and half when we deliver, and you'll have the price in writing before we start.",
      "If the work turns up a bill from another company, like renewing your web address or a business email license, you pay that company directly. Nothing gets bought without your OK.",
    ],
    founding:
      "Our founding-partner rate is {founding} off for the first three ministries and the first three businesses that take part in a 30-minute feedback call after the work. A public review is optional and won't affect your price. If you choose to share one, it will say you received this rate.",
    needs: {
      title: "What we need from you",
      items: [
        "One point person who can approve changes",
        "A second person to hold admin rights alongside them",
        "About two hours with your point person: on site in Broward, Miami-Dade and Palm Beach counties, or by video call elsewhere in the US",
        "45 minutes of staff time for the training session",
      ],
    },
    excluded: {
      title: "Not included",
      body: "A help desk, same-day response, repairs to computers, printers or networks, and any system that holds health records covered by HIPAA (the federal health privacy law). If you need an IT provider on call, we'll tell you and help you choose one, and we take no referral fee for it. If you want us to keep checking after the Tune-Up, the Keep the Keys care plan starts at {careOfficeFrom} a month. You can also stop at the Tune-Up.",
    },
  },

  // The bio: Hunter's own first person, his name once, and the line that
  // says the "we" is him. No full name in the heading (the H2 rule).
  who: {
    heading: "The “we” is one person",
    body: [
      "I'm Hunter Montell, and when this site says “we,” it means me. I make every change in your Tune-Up myself, and I'm the one who answers for it afterward.",
      "I've worked in incident response and federal cybersecurity compliance, and I spent two years as the technology advisor to more than 50 businesses at a managed IT provider. By day I build healthcare software, and this work happens on evenings and weekends. That's why I take on one project at a time for now.",
      "Nobody but my clients pays me, and I take no referral fees. So if Microsoft 365, Google Workspace or a tool you already pay for will do the job, I'll tell you and set that up first.",
    ],
    link: { label: "More about me", href: "/about" },
    readout: "CompTIA Security+ · B.S. in Computer Information Technology",
  },

  faq: {
    heading: "Before you call",
    items: [
      {
        q: "We already have an IT provider. Do we still need this?",
        a: "Maybe not. We'd work alongside them. The Tune-Up makes sure the company owns the accounts it depends on, including any that ended up in the provider's name or a former employee's, and that the account map is written down.",
      },
      {
        q: "Do you need our passwords?",
        a: "No. We sign in with an account in our own name, which you can see and remove, or your point person signs in and sits beside us. We will never ask for a password by email or text.",
      },
      {
        q: "Will our email or website go down?",
        a: "Not without your say-so. If a change could interrupt email or the website, your point person hears about it first and picks the time. Some changes to your domain's settings take up to 48 hours to reach everyone, so we schedule those carefully.",
      },
      {
        q: "Is this an audit?",
        a: "No. We make the fixes ourselves. It isn't an audit, an assessment, a certification or legal advice, and nobody can make a business immune to scams.",
      },
      {
        q: "We have a cyber insurance renewal coming. Does this help?",
        a: "Yes. Bring the renewal questionnaire to the call. The Tune-Up helps you answer it accurately, and the account map and change log are your record. Your business still signs the application.",
      },
      {
        q: "Can you fix our website too?",
        a: "Sometimes, and we quote it separately. If the site you already have does the job, we'll tell you. You don't need a new website to get a Tune-Up.",
      },
      {
        q: "What happens after?",
        a: "You have the account map, the change log and your top five remaining risks, and our access is gone. You can stop there. If you'd like us to keep checking every month, the Keep the Keys care plan starts at {careOfficeFrom} a month.",
      },
    ],
  },

  closing: {
    heading: "Start with a 20-minute call",
    body:
      "It's free, and you don't need to know anything technical. If you put your web address on the form, we'll check your email and website from the outside before we talk, and walk you through what turned up. You'll have a fixed quote in writing by the end of the next business day after the call, and the decision is yours.",
    primary: { label: "Book a free call", href: "/start-a-project?for=office" },
    secondary: { label: "Or check your email records first", href: "/email-check" },
  },
}
