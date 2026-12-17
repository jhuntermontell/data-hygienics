// Verdict (business): a message in the name of a boss, pastor, executive
// director or board chair asks someone to buy gift cards. Pure data,
// import-free. No statistics above the fold. Procedure, not detection: the
// page never asks the reader to judge whether the message looks real.
export default {
  kind: "verdict",
  slug: "gift-card-request",
  title: "My boss or pastor asked me to buy gift cards",
  chip: "The boss or pastor asked for gift cards",
  metaTitle: "Your boss or pastor asked for gift cards. Is it real?",
  metaDescription:
    "Treat it as a scam until you reach them on a number you already have. The next two minutes, who to tell, and one line your leaders can publish.",
  audience: ["business"],
  pillars: ["threats"],
  datePublished: "2026-12-17",
  lastReviewed: "2026-12",
  status: "draft",

  tldr: "Treat it as a scam until you've talked to them yourself. Don't buy the cards, and don't send anyone the numbers off the back. Call them on a number you had before this message came in.",
  verdict:
    "Treat it as a scam until you've talked to them yourself. Don't buy the cards, and don't send anyone the numbers off the back. Call them on a number you had before this message came in.",

  nextTwoMinutes: [
    "Stop replying, and don't buy anything. If you're already in the checkout line, put the cards back.",
    "Call the person on a number you already had, like their cell saved in your phone or the office line. Don't use anything in the message to reach them.",
    "If they didn't send it, tell them now, so they can warn everyone else who might get the same message.",
    "Already sent card numbers or photos of the cards? Call the number on the back of each card, say it was used in a scam, and ask for your money back. Keep the cards and the receipt.",
  ],

  whoToTell: [
    {
      label: "The company that issued the card",
      detail: "If you sent any numbers, call the number on the back of the card. Tell them a scammer has the card number and PIN, and ask for a refund. The sooner you call, the better.",
      href: null,
    },
    {
      label: "The person whose name was used",
      detail: "On a number you already had. If someone got into their email or phone, they need to know, and they'll want to warn everyone else.",
      href: null,
    },
    {
      label: "ReportFraud.ftc.gov",
      detail: "Tell the Federal Trade Commission, even if you didn't buy anything.",
      href: "https://reportfraud.ftc.gov/",
    },
    {
      label: "ic3.gov",
      detail: "If money was lost, report it to the FBI's internet crime center too, whatever the amount.",
      href: "https://www.ic3.gov/",
    },
  ],

  sayThis: "Our leaders will never ask you to buy gift cards. If a message in their name does, call them on a number you already have.",

  pathChip: { audience: "business", start: "nonprofit", label: "Start our path from here" },

  why: [
    "It usually starts with an unexpected text, email or call from someone who sounds like your boss, asking for an urgent favor. They want you to buy gift cards and send them the numbers on the back, and the story is often a company event.[^ftc-boss-gift-cards-2026]",
    "Churches and nonprofits get the same message in a leader's name. The FTC has seen scammers pose as pastors, rabbis, imams and bishops, use the leader's real name and sometimes yours, and ask for cards for a mission project or a surprise staff appreciation gift, with a request to keep it quiet and hurry.[^ftc-congregation-gift-cards-2024] When the FBI first warned businesses about gift card requests in 2018, it named religious organizations among the targets.[^fbi-psa-bec-gift-cards-2018]",
    "The card number and PIN are all anyone needs to spend the balance, even without the card in hand. That's why the FTC says only scammers ask for them.[^ftc-boss-gift-cards-2026]",
    "People told the FTC they lost $212 million through gift cards and reload cards in 2024, in scams of every kind, across 41,120 fraud reports.[^ftc-csn-data-book-2024] The real total is likely higher, because only 18% of that year's fraud reports said how the money was paid.[^ftc-csn-data-book-2024]",
    "If you've already sent the numbers, call the card company on the number on the back, tell them a scammer has the card number and PIN, and ask for a refund. Keep the card and the receipt for the claim.[^ftc-if-you-were-scammed-2026] Some people have gotten money back this way, and the sooner you call, the better your chances.[^fbi-psa-bec-gift-cards-2018][^ftc-boss-gift-cards-2026]",
    "The FBI's advice since 2018 has been to confirm any gift card request on a phone number you already knew, never one from the request itself.[^fbi-psa-bec-gift-cards-2018] The call works because nobody has to decide whether the message looks real. A real request from your pastor or director survives a call to a number you already had, and a fake one doesn't.",
  ],

  stats: [
    {
      figure: "$212 million",
      text: "Reported lost through gift cards and reload cards in 2024, across scams of every kind.",
      sourceId: "ftc-csn-data-book-2024",
      locator: "Consumer Sentinel Network Data Book 2024, p. 11 (Fraud Reports by Payment Method)",
    },
    {
      figure: "41,120",
      text: "Fraud reports in 2024 where the money went out on a gift card or reload card.",
      sourceId: "ftc-csn-data-book-2024",
      locator: "Consumer Sentinel Network Data Book 2024, p. 11 (Fraud Reports by Payment Method)",
    },
  ],

  faqs: [
    {
      question: "The text came from their real number. Doesn't that make it real?",
      answer:
        "No. Numbers and email addresses on a message can be faked, and if someone has broken into the account, the message really does come from it. That's why the check is a phone call to a number you already had. Looking harder at the message won't settle it.",
    },
    {
      question: "What if they really do want gift cards for a staff gift?",
      answer:
        "Then the call takes two minutes and costs them nothing. A real gift can wait for it, and they can pay the way the organization pays for everything else, with its own card or a reimbursement.",
    },
    {
      question: "How do we stop this happening to our people?",
      answer:
        "Have your pastor, director or owner say it in their own name: \"Our leaders will never ask you to buy gift cards.\" Put it in the newsletter and the volunteer welcome packet, and give people one office number to call when a request seems off. Then repeat it every so often, because new people keep arriving.",
    },
  ],

  related: {
    threats: ["ai-powered-phishing-and-bec"],
    guides: ["two-channel-verification-for-payments"],
    controls: ["out-of-band-verification"],
  },

  sourceIds: [
    "ftc-boss-gift-cards-2026",
    "ftc-congregation-gift-cards-2024",
    "fbi-psa-bec-gift-cards-2018",
    "ftc-csn-data-book-2024",
    "ftc-if-you-were-scammed-2026",
  ],
}
