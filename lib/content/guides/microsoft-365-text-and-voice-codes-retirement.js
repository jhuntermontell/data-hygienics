// Forced moment: Microsoft retires the text-message and voice-call sign-in
// codes it delivers for Microsoft 365 (Microsoft Entra ID) accounts in 2027.
// Every date and behavior comes from Microsoft's own Learn pages, read on
// 2026-12-17; Microsoft updates these pages often, so recheck the sources
// at every review. Microsoft's FAQ says nobody is locked out (a
// blocking prompt to register a passkey instead), so the guide says that and
// uses no lockout framing. No third-party products are named.
export default {
  kind: "guide",
  slug: "microsoft-365-text-and-voice-codes-retirement",
  title: "Your Microsoft 365 sign-in codes are moving off text messages",
  metaTitle: "Microsoft 365 Text Code Retirement | Data Hygienics",
  metaDescription: "Microsoft stops sending Microsoft 365 sign-in codes by text and phone call in 2027. Find who still relies on them and move each person to a passkey.",
  audience: ["business"],
  pillars: ["hygiene"],
  tldr: "Microsoft is retiring the text message (SMS) and phone call codes it sends when people sign in to Microsoft 365. The change starts rolling out on February 1, 2027 for most accounts and on July 1, 2027 for Global Administrators and external users, and no organization can opt out.[^ms-entra-sms-voice-retirement] Nobody gets locked out: a person whose only method is a text or call has to set up a passkey before they can finish signing in.[^ms-entra-sms-voice-retirement-faq] Move everyone to a passkey or an authenticator app now, on your schedule, so nobody meets that prompt on a busy morning.",
  datePublished: "2026-12-17",
  lastReviewed: "2026-12",
  status: "published",
  featured: false,

  timeToComplete: "An afternoon for a small office, plus ten minutes with each person",
  difficulty: "moderate",

  why: [
    "Microsoft 365 accounts sign in through Microsoft Entra ID, the Microsoft service that handles signing in. Since September 1, 2026, Entra has made passkeys the default and has been prompting people who use text or call codes to register one when they complete MFA (multi-factor authentication, the second check after your password).[^ms-entra-sms-voice-retirement] By default, those prompts can be put off as many times as someone likes.[^ms-entra-sms-voice-retirement-faq]",
    "From February 1, 2027, Microsoft stops delivering SMS and voice codes for everyone except Global Administrators and external users. Those two groups follow on July 1, 2027. Guest accounts that live inside your own organization stay on the February date.[^ms-entra-sms-voice-retirement] February 1 is when the rollout starts, not one moment when every organization changes, and Microsoft says it can't tell you the day it will reach yours.[^ms-entra-sms-voice-retirement-experience]",
    "What happens next depends on what each person has set up. Someone who already uses a passkey, Windows Hello or a code from an authenticator app keeps signing in with it.[^ms-entra-sms-voice-retirement][^ms-entra-sms-voice-retirement-faq] Someone whose only method is a text or call uses that code one last time to prove who they are, then gets a prompt they can't skip until they create a passkey.[^ms-entra-sms-voice-retirement-experience] If their browser or device can't make a passkey, the screen points them to add one on another device, and their text or call code still gets them into My Sign-Ins to add a different method.[^ms-entra-sms-voice-retirement-experience]",
    "Password resets are affected too. Self-service password reset (SSPR) by text or call ends under the same retirement, after a separate grace period of 50 days that starts when the change reaches your organization.[^ms-entra-sms-voice-retirement-faq][^ms-entra-sms-voice-retirement-experience] A passkey set up while signing in doesn't automatically count as a way to reset a forgotten password.[^ms-entra-sms-voice-retirement-experience]",
    "You can keep text and call codes only by signing a paid contract with a telephony provider through Microsoft Security Store.[^ms-entra-sms-voice-retirement-faq] Microsoft describes it as an option for organizations with a regulatory or operational need, and says moving people to passkeys costs nothing extra.[^ms-entra-sms-voice-retirement][^ms-entra-sms-voice-retirement-faq] For most small offices and churches, the free move is the sensible one.",
  ],

  steps: [
    {
      title: "List everyone who signs in to your Microsoft 365",
      detail: [
        "Write down every person with an account: staff, including anyone part time, volunteers with a church or office address, an outside bookkeeper, and anyone who signs in to a shared mailbox. Next to each name, note whether they have a work phone, a personal phone they're willing to use, or neither.",
        "Mark who is a Global Administrator. In a small organization that's often the owner or office manager, sometimes the person who set Microsoft 365 up years ago. Their date is later, but they're the ones everyone else depends on, so they go first.[^ms-entra-sms-voice-retirement]",
      ],
      verify: "You have one list with every account holder, their phone situation and who holds the Global Administrator role.",
    },
    {
      title: "See how each person signs in today",
      detail: [
        "If your plan includes Microsoft Entra ID P1 or P2, sign in to the Microsoft Entra admin center at entra.microsoft.com and go to Entra ID, then Authentication methods, then Activity. The User registration details list shows, for each person, the methods they've registered, such as Mobile phone, Microsoft Authenticator app, FIDO2 security key or Software OATH token.[^ms-entra-auth-methods-activity] The list can run up to 36 hours behind.[^ms-entra-auth-methods-activity]",
        "If you don't have that license, or the menu isn't there, ask each person to open Security info at mysignins.microsoft.com/security-info and read you the methods listed there.[^ms-entra-passkey-security-key][^ms-entra-passkey-authenticator] Anyone whose list shows only a phone number is who you're looking for. An IT provider can also run the script Microsoft publishes for finding SMS and voice users.[^ms-entra-sms-voice-retirement]",
      ],
      verify: "Next to each name on your list is what they use today, and the people with only a phone method are marked.",
    },
    {
      title: "Give yourself a second way in before anything else",
      detail: [
        "If you're the only administrator and your only method is a text to your personal phone, fix that first. Microsoft recommends two or more emergency access accounts: accounts that exist only in Microsoft's cloud and hold the Global Administrator role, used only when the normal admin accounts can't sign in.[^ms-entra-emergency-access]",
        "Microsoft's advice for those accounts: protect them with a passkey on a security key, don't connect them to anyone's own phone or other personal device, keep the credentials somewhere safe that more than one trusted person can reach, and test that they work at least every 90 days.[^ms-entra-emergency-access] For a small organization, that can mean a second admin account with a security key kept in the office safe, and a sealed note of where it is with a board member or business partner.",
      ],
      verify: "A second Global Administrator account exists, it signs in with a passkey on a security key, and someone other than you knows where that key is kept.",
    },
    {
      title: "Move yourself and the other administrators to a passkey",
      detail: [
        "On a computer, sign in to Security info at mysignins.microsoft.com/security-info, choose Add sign-in method, then Passkey, and follow the prompts.[^ms-entra-passkey-security-key] To keep it on your phone, choose Passkey in Microsoft Authenticator; your phone needs iOS 17 or later, or Android 14 or later.[^ms-entra-passkey-authenticator]",
        "If you're only eligible for Global Administrator and turn the role on when you need it, Microsoft treats you as a regular user, so your date is February 1, not July 1.[^ms-entra-sms-voice-retirement-faq]",
      ],
      verify: "Your Security info page lists a passkey, and you've signed out and back in with it.",
    },
    {
      title: "Move everyone with a phone they're willing to use",
      detail: [
        "Sit with each person for ten minutes. Have them install Microsoft Authenticator, add their work account, tap the account and tap Create a passkey, which Microsoft calls the recommended way to set one up. They can also start from Security info by choosing Passkey in Microsoft Authenticator.[^ms-entra-passkey-authenticator]",
        "If someone's phone is too old for a passkey, a code from an authenticator app is the fallback. Microsoft says these codes stay supported after February 1, 2027, and people who use them won't get the blocking prompt.[^ms-entra-sms-voice-retirement-faq] Microsoft notes these codes don't resist phishing the way a passkey does, so treat them as second best.[^ms-entra-sms-voice-retirement-faq]",
        "Before you leave each person, have them sign out and back in on every device they use for work. A passkey tied to one device, like a work laptop, doesn't help when they sign in on another device where it isn't available.[^ms-entra-sms-voice-retirement-experience]",
      ],
      verify: "Each person has signed in with the new method on each device they use, and their Security info page shows it.",
    },
    {
      title: "Give a security key to anyone without a work phone",
      detail: [
        "The person at a shared front desk computer, or a staff member who won't put work on a personal phone, can use a hardware security key, a small device you plug in or tap that holds a passkey. The key never gives up its secret, which Microsoft says gives strong protection against phishing.[^ms-entra-passkey-security-key]",
        "To register one, sign in at Security info on the computer and choose Add sign-in method, then Passkey, then Next. When the browser asks where to save the passkey, pick the security key, connect it, and set or enter its PIN.[^ms-entra-passkey-security-key] Because the passkey lives on the key, it goes with the person from the front desk to any other computer. Buy a spare for each person who depends on one.",
      ],
      verify: "The front desk person signs in at the shared computer using their own key and PIN, with no phone involved.",
    },
    {
      title: "Sort out volunteers, bookkeepers and other guests",
      detail: [
        "Microsoft draws a line between two kinds of outside accounts. External users follow the July 1, 2027 date, while internal guest users stay on February 1, 2027.[^ms-entra-sms-voice-retirement] If you're not sure which kind a volunteer or bookkeeper has, plan for February.",
        "Have each of them try to add a passkey at Security info. Microsoft says internal guests can register one today, and that passkey support for external users from other organizations is planned for the first quarter of 2027.[^ms-entra-sms-voice-retirement-faq] If the option isn't there for someone yet, put a reminder in March 2027 to try again, well before their July date.",
        "If someone no longer needs access, remove their account instead of moving it.",
      ],
      verify: "Every outside account on your list has a passkey, has a dated reminder to add one, or has been removed.",
    },
    {
      title: "Check password reset separately",
      detail: [
        "When the change reaches you, text and call codes still work for password reset for 50 days, then stop counting.[^ms-entra-sms-voice-retirement-experience] After that, someone who forgets their password and doesn't have enough other methods registered will be told to contact an administrator.[^ms-entra-sms-voice-retirement-experience]",
        "For each person, make sure their Security info lists a method your password reset policy accepts besides a phone. If you can't tell what your policy accepts, write down who can reset passwords for others (you and your second administrator) so a forgotten password costs one phone call.",
      ],
      verify: "You know who resets passwords when someone forgets theirs, and at least two people can do it.",
    },
    {
      title: "Tell people what the prompt will look like",
      detail: "Send a short note: Microsoft is ending text and call codes, here is the method you set up with me, and if you sign in the usual way and a Microsoft screen says 'Text messages are no longer supported' with a Create a passkey button, that's this change.[^ms-entra-sms-voice-retirement-experience] Add that it shows up only after they've signed in themselves, so a link in an email or text telling them to set up a passkey is one to leave alone, and that anyone unsure should call you on a number they already have before typing anything. Microsoft also publishes notices you can adapt.[^ms-entra-sms-voice-retirement]",
      verify: "Everyone on your list has the note, and they know who to call.",
    },
    {
      title: "Recheck your list after each date",
      detail: "In February and again in July 2027, open the User registration details list or ask each person to check Security info. Look for anyone who still shows only a phone, including people who joined after you started.[^ms-entra-auth-methods-activity] Add the passkey or security key step to how you set up every new person from now on.",
      verify: "Your February and July checks are on the calendar, and your checklist for new people includes setting up a passkey.",
    },
  ],

  limits: [
    "Microsoft can change these dates and steps, and its retirement page is updated often. Check it before you rely on a date here.[^ms-entra-sms-voice-retirement]",
    "This guide covers signing in to Microsoft 365 the ordinary way in Microsoft's public cloud. Remote access setups that sign people in through a Network Policy Server, including some remote desktop gateways, behave differently, and Microsoft documents each one separately. Custom rules about how people sign in can also stop a passkey from being accepted.[^ms-entra-sms-voice-retirement-experience] If you have an IT provider, ask them whether any of those apply to you.",
    "Microsoft's pages don't say what an outside guest should use between now and the day passkeys work for them. If a bookkeeper or auditor signs in from their own organization's account, ask their IT contact how they'll handle the July 2027 date.",
    "We can't tell you whether a particular phone, browser or older computer supports passkeys. Test on the real device, and fall back to an authenticator app code or a security key where it doesn't.",
    "Passkeys hold up against phishing and against someone taking over your phone number, which text codes don't.[^ms-entra-sms-voice-retirement] They don't stop a person from being talked into approving a prompt they didn't start or handing over a password. The rules for checking requests by a second channel still apply.",
  ],

  faqs: [
    {
      question: "Will anyone on my staff be locked out on the retirement date?",
      answer: "Microsoft says no. Someone who still relies on a text or call will be stopped as they sign in and asked to create a passkey, and they can continue once it's done. The risk is that it happens at a bad moment, on a device that can't make a passkey, which is why it's worth moving people now.",
    },
    {
      question: "Can we just keep using text messages?",
      answer: "Only by contracting with a paid telephony provider through Microsoft Security Store. It's meant for organizations with a regulatory or operational need. For most small offices and churches, a passkey or authenticator app costs nothing and is more secure.",
    },
    {
      question: "Someone doesn't want work apps on their personal phone. What are the options?",
      answer: "A hardware security key. It's a small device they plug in or tap, it holds their passkey, and it works on the shared computer at the front desk as well as anywhere else they sign in.",
    },
    {
      question: "Is an authenticator app code as good as a passkey?",
      answer: "No, but it's better than a text. A code can still be typed into a fake login page, while a passkey can't. Use codes where a passkey won't work, and move people to passkeys when their devices allow.",
    },
    {
      question: "I got a message saying text codes are ending. Is it real?",
      answer: "The change is real, but treat any email or text about it with care. Don't click a link in the message. Go to mysignins.microsoft.com/security-info yourself, or ask your administrator in person.",
    },
  ],

  sourceIds: [
    "ms-entra-sms-voice-retirement",
    "ms-entra-sms-voice-retirement-faq",
    "ms-entra-sms-voice-retirement-experience",
    "ms-entra-auth-methods-activity",
    "ms-entra-emergency-access",
    "ms-entra-passkey-security-key",
    "ms-entra-passkey-authenticator",
  ],

  related: {
    threats: ["ai-powered-phishing-and-bec"],
    guides: [
      "digital-hygiene-for-your-business",
      "scan-to-email-and-microsoft-365-basic-sign-in",
      "two-channel-verification-for-payments",
    ],
    explainers: [],
    controls: [
      "multi-factor-authentication",
      "access-review",
      "employee-offboarding",
      "security-onboarding",
      "emergency-contacts",
    ],
    glossary: [
      "multi-factor-authentication",
      "passkey",
      "authenticator-app",
      "hardware-security-key",
      "phishing-resistant-mfa",
      "sim-swap",
      "smishing",
    ],
    toolkit: [],
  },
}
