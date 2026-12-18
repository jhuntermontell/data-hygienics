// Forced moment: Exchange Online turns off basic authentication (a plain
// username and password) for SMTP AUTH client submission by default, which
// is how many copiers, scanners, website forms and older business apps send
// mail through a Microsoft 365 mailbox. Dates come from the Exchange team's
// own posts (January 27, 2026 timeline and the December 16, 2026 reminder);
// the alternatives come only from Microsoft Learn's multifunction device page,
// because neither post names copiers, forms or specific replacements. The
// two posts differ on whether admins can turn basic auth back on; the guide
// follows the later one and says so in limits. No device makers are named.
export default {
  kind: "guide",
  slug: "scan-to-email-and-microsoft-365-basic-sign-in",
  title: "Your copier's scan-to-email needs a new way into Microsoft 365",
  metaTitle: "Scan-to-Email and Microsoft 365 Sign-In | Data Hygienics",
  metaDescription: "From early 2027, Microsoft 365 stops letting copiers, scanners and web forms send mail with just a password. Find what still does and pick a replacement.",
  audience: ["business"],
  pillars: ["hygiene"],
  tldr: "Many copiers, scanners, website contact forms and older business apps send email by signing in to a Microsoft 365 mailbox with just a username and password. Microsoft is turning that off by default, in a slow rollout that begins toward the end of January 2027.[^ms-exo-smtp-auth-reminder-2026] Find every device and app that still sends this way, then move each one to a supported method before the change reaches you.",
  datePublished: "2026-12-17",
  lastReviewed: "2026-12",
  status: "published",
  featured: false,

  timeToComplete: "An hour to find what's affected, then a visit or call per device",
  difficulty: "moderate",

  why: [
    "Scanners and business apps can create email, but they aren't email servers, so they need Microsoft 365 to send it for them.[^ms-exo-mfd-send-email] The most common way is client SMTP submission, also called SMTP AUTH: the device connects to smtp.office365.com and signs in with a mailbox's username and password.[^ms-exo-mfd-send-email] SMTP is the Simple Mail Transfer Protocol, the standard way email gets sent. Signing in with only a username and password is called basic authentication.[^ms-exo-mfd-send-email]",
    "In January 2026, Microsoft said basic authentication for SMTP AUTH would be turned off by default for existing organizations at the end of December 2026, and that it would announce a final removal date in the second half of 2027.[^ms-exo-smtp-auth-timeline-2026] Its December 16, 2026 reminder says the change will begin rolling out toward the end of January 2027, slowly and gradually rather than for everyone at once.[^ms-exo-smtp-auth-reminder-2026]",
    "Microsoft recommends moving devices and apps to modern authentication wherever possible.[^ms-exo-smtp-auth-reminder-2026] In practice that means OAuth, a way of signing in where the device holds a token issued by Microsoft instead of a stored password.[^ms-exo-mfd-send-email][^ms-exo-smtp-oauth] Plenty of older copiers and website plugins can't do OAuth, so Microsoft also lists other ways to send, each with its own limits.[^ms-exo-mfd-send-email]",
    "If you need more time for a few devices, an administrator can exempt up to 50 mailboxes until March 31, 2027 through a diagnostic in the Microsoft 365 admin center, using the Global Administrator or Exchange Administrator role.[^ms-exo-smtp-auth-reminder-2026] Microsoft says no other setting grants that exemption, and that mail blocked by this planned change won't qualify for an urgent escalation.[^ms-exo-smtp-auth-reminder-2026]",
  ],

  steps: [
    {
      title: "Open the report that shows who sends this way",
      detail: [
        "Sign in to the Exchange admin center at admin.cloud.microsoft/exchange and go to Reports, then Mail flow, then the SMTP AUTH Clients report.[^ms-exo-mfd-send-email][^ms-exo-smtp-auth-clients-report] It lists each sender address that sends through SMTP AUTH, with an Authentication Protocol column that says Basic Auth or Modern Auth.[^ms-exo-smtp-auth-clients-report]",
        "The report shows the last 7 days by default. Widen the date range, up to 90 days, so a scanner used once a month still shows up.[^ms-exo-smtp-auth-clients-report] Microsoft points to this report as the way to see which mailboxes the change will affect.[^ms-exo-smtp-auth-reminder-2026] Select Export to save the list.[^ms-exo-smtp-auth-clients-report]",
      ],
      verify: "You have an exported list of every sender address the report shows with Basic Auth.",
    },
    {
      title: "Match each address to a real device or app",
      detail: [
        "For each address on the list, find what's using it. Usual suspects: the office copier or scanner, a website contact or donation form, an accounting or scheduling app that emails reminders, a security camera system, and a server in a closet nobody has touched in years.",
        "Ask your copier dealer, web designer or software vendor which mailbox their product signs in to. Walk around the office and look at the scan-to-email settings on each machine. Write the device, its location, who supports it and the mailbox it uses next to each address.",
      ],
      verify: "Every Basic Auth address on your list has a named device or app, and the person or company who can change its settings.",
    },
    {
      title: "Ask whether each one can sign in with OAuth",
      detail: [
        "For each device or app, ask the maker or dealer one question: can it send through Microsoft 365 with modern authentication (OAuth) instead of a password? Some can, sometimes only after a firmware or plugin update, and the maker is the one who knows.",
        "Where the answer is yes, have them switch it over and test. An app that does OAuth has to be registered with Microsoft Entra, the Microsoft service that handles signing in, so expect your web designer or vendor to need help from whoever administers your Microsoft 365.[^ms-exo-smtp-oauth]",
      ],
      verify: "After the switch, the device's row in the SMTP AUTH Clients report shows Modern Auth.",
    },
    {
      title: "If a copier can only do a username and password",
      detail: [
        "Scan-to-email usually sends to your own staff. For mail that only goes to people inside your organization, Microsoft lists High Volume Email, which works with a special account that can still sign in with a username and password.[^ms-exo-mfd-send-email] That fits a copier that sends scans to staff and nothing else.",
        "If the copier must send outside the organization, Microsoft lists SMTP relay. The copier sends to your organization's own mail endpoint at Microsoft on port 25, and a connector you set up in Exchange recognizes it by a certificate or by your office's fixed public IP address.[^ms-exo-mfd-send-email] It needs no licensed mailbox. If you use the IP address route, the address has to be fixed, because Microsoft doesn't allow addresses that change.[^ms-exo-mfd-send-email]",
        "Microsoft also lists Direct Send, which delivers only to people inside your organization. Microsoft says most customers don't need it, recommends it only for advanced customers, and is working on an option to turn it off by default.[^ms-exo-mfd-send-email] Leave that one to an IT provider who knows email servers.",
      ],
      verify: "Each copier that can't do OAuth has a chosen replacement, and a test scan has reached the right inbox after the change.",
    },
    {
      title: "If a website form sends through an office mailbox",
      detail: [
        "Many contact forms sign in to an office mailbox to deliver each message to you. Ask your web designer first whether the form's plugin supports Microsoft 365 with OAuth.[^ms-exo-smtp-oauth]",
        "If it doesn't, the options depend on who the form emails. If it only sends to your own staff, Microsoft lists High Volume Email and Direct Send, both of which accept mail from apps hosted by another company.[^ms-exo-mfd-send-email] If the form also emails the visitor, Microsoft points to Azure Communication Services Email for mail to people inside and outside your organization.[^ms-exo-mfd-send-email] SMTP relay through a connector isn't an option for a website hosted somewhere else.[^ms-exo-mfd-send-email]",
      ],
      verify: "Submit a test through the form and confirm the message arrives, and that the form's address no longer shows Basic Auth in the report.",
    },
    {
      title: "Use the exemption only for what you can't fix in time",
      detail: [
        "If a device is waiting on a dealer visit or a new plugin, a Global Administrator or Exchange Administrator can exempt it. Run the diagnostic Microsoft links from its December 16 post, choose to add exemptions, and enter up to 10 mailbox addresses at a time, separated by commas.[^ms-exo-smtp-auth-reminder-2026]",
        "The exemption covers no more than 50 mailboxes and ends on March 31, 2027.[^ms-exo-smtp-auth-reminder-2026] Put the end date on your calendar with the name of whoever is fixing each device.",
      ],
      verify: "The diagnostic's view of current exemptions lists only the mailboxes still waiting on a fix, and each has a named owner and a date.",
    },
    {
      title: "Lock down the mailboxes devices used to sign in with",
      detail: [
        "Once a device or form moves off a password, change the password on the mailbox it used, since that password has sat in a copier menu or a website settings file. If the mailbox existed only for the device, ask whether you still need it at all.",
        "Microsoft notes that this legacy way of sending can be used to send email from compromised accounts, which is one more reason to retire it rather than keep it alive.[^ms-exo-smtp-auth-clients-report]",
      ],
      verify: "Each old device mailbox has a new password or has been removed, and nothing on the report still shows Basic Auth.",
    },
    {
      title: "Check the report again after the change reaches you",
      detail: "Once a month until the final removal date is announced, open the SMTP AUTH Clients report and look for any Basic Auth row you didn't expect.[^ms-exo-smtp-auth-clients-report][^ms-exo-smtp-auth-timeline-2026] When you buy a new copier or replace a website, make OAuth support for Microsoft 365 part of the order.",
      verify: "A monthly reminder is on your calendar, and your buying checklist for copiers and websites asks about OAuth.",
    },
  ],

  limits: [
    "We can't tell you whether your copier model or website plugin supports OAuth, or whether a firmware update will add it. That answer comes from the maker, the dealer or the plugin's developer.",
    "Microsoft has already moved this date once. In January 2026 it said the change would come at the end of December 2026 and that administrators could still turn basic authentication back on; its December 2026 reminder gives a later start and says only the diagnostic exemption keeps it running.[^ms-exo-smtp-auth-timeline-2026][^ms-exo-smtp-auth-reminder-2026] It can change again, so check the Exchange team's posts before you rely on a date here.",
    "This guide covers sending through Microsoft 365. If your organization also runs its own mail server on site, Microsoft describes extra options for that case, and an IT provider should set them up.[^ms-exo-mfd-send-email]",
    "SMTP relay and Direct Send depend on settings outside Microsoft 365, such as your office's IP address, your internet provider allowing port 25 and your domain's email records.[^ms-exo-mfd-send-email] Test each change with a real message, and look in the junk folder if it doesn't arrive.",
  ],

  faqs: [
    {
      question: "How do I know if my copier uses this?",
      answer: "Look at its scan-to-email settings. If the server is smtp.office365.com and there's a username and password filled in, it does. The SMTP AUTH Clients report in the Exchange admin center will also list the mailbox it signs in with.",
    },
    {
      question: "What will happen to scans when the change reaches us?",
      answer: "Microsoft doesn't describe the exact error a device will show. Expect the copier to report a send failure and the scan not to arrive. The fix is the same either way: move the device to a supported method or exempt its mailbox while you do.",
    },
    {
      question: "Our copier dealer says the machine can't do OAuth. Do we need a new copier?",
      answer: "Not necessarily. If scans only go to staff, a sending method for internal mail may work with the machine you have. If it must email people outside your organization, a setup that uses a connector can work without a password. Ask the dealer to set up one of these before you talk about replacing hardware.",
    },
    {
      question: "Can we just turn basic authentication back on?",
      answer: "Microsoft's December 2026 reminder says no setting in the service does that, and the only route is the temporary exemption for up to fifty mailboxes, which ends at the end of March 2027.",
    },
  ],

  sourceIds: [
    "ms-exo-smtp-auth-reminder-2026",
    "ms-exo-smtp-auth-timeline-2026",
    "ms-exo-mfd-send-email",
    "ms-exo-smtp-auth-clients-report",
    "ms-exo-smtp-oauth",
  ],

  related: {
    threats: ["ai-powered-phishing-and-bec"],
    guides: [
      "digital-hygiene-for-your-business",
      "microsoft-365-text-and-voice-codes-retirement",
    ],
    explainers: [],
    controls: [
      "email-authentication",
      "password-management",
      "access-review",
      "vendor-risk-management",
    ],
    glossary: ["multi-factor-authentication", "business-email-compromise"],
    toolkit: [],
  },
}
