import Link from "next/link"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"

export const metadata = {
  title: "Privacy policy | Data Hygienics",
  description: "How Data Hygienics collects, uses, and protects your data. Written in plain English.",
  alternates: { canonical: "https://datahygienics.com/privacy" },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Privacy policy</h1>
        <p className="text-sm text-[#94A3B8] mb-10">Last updated: December 2026</p>

        <div className="space-y-10">
          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">1. What we collect</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              <li><strong>Account information:</strong> Name, email, and company name when you register.</li>
              <li><strong>Assessment data:</strong> Your answers to cybersecurity assessment questions.</li>
              <li><strong>Payment information:</strong> Processed by Stripe. We never see or store your card number.</li>
              <li><strong>Usage data:</strong> Pages visited, features used. No third-party ad trackers.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Your Clear Path:</strong> Your answers and progress live in your browser. They reach our database only if you save your path to an account, and you can export or delete them at any time.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Your Home map:</strong> Your devices and accounts live in your browser and in any file you save. If you are signed in, only the counts per outcome, the number of items and the date of your last check reach our database, never the devices or accounts themselves.</li>
              <li><strong>Questions to Ask:</strong> If you are a member and use Ask Data Hygienics, the question you type and the recent conversation are sent to Anthropic, our AI provider, to produce the answer. We store a count of your usage, never the questions or the answers.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Project inquiries:</strong> If you use the form to <Link href="/start-a-project" className="text-[#1D4ED8] underline underline-offset-2">book a free call</Link>, we collect what you choose to tell us. That means what you need help with, the kind of organization, about how many people have a login, when you would like the work done, your name, your organization&apos;s name and your email address. If you answer the optional questions, it also includes where your email runs, whether your organization keeps patient health information or handles card numbers, your budget, who else needs to say yes, your website or email domain, your phone number, how you would like to be reached, how you heard about Hunter and any note you add. We also record which page sent you to the form, such as the ministry page, and any short tag in the link you followed to the site, such as one marking a link from LinkedIn. Your browser keeps that tag only until you close the tab, and it reaches us only with your inquiry. We never put anything personal in a web address.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Urgent requests:</strong> The short form on <Link href="/urgent" className="text-[#1D4ED8] underline underline-offset-2">Something is wrong right now</Link> collects your name, an email address or phone number, and one line about what happened.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">2. How we use it</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              <li>To provide and improve the platform.</li>
              <li>To generate your assessment score and reports.</li>
              <li>To send you your news feed if you subscribe.</li>
              <li>To run your membership: billing through Stripe, and the usage counts that keep Ask within its fair-use limits.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>To answer your inquiry. Hunter Montell reads every one himself and replies by email, phone or text, as you asked. If you gave a website or email domain, he runs a free outside check of what it shows the public, such as the email records anyone can check on this site, before you talk. He also notes how each inquiry moves along, such as whether a call happened or a proposal went out, so we can tell whether the studio is working.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>To count how many people start the form, send it and book a call. Those counts carry only broad groups, such as the kind of organization, the login range and the first need chosen, never your name, email, domain or anything you typed.</li>
            </ul>
            <p className="text-[#475569] text-sm leading-relaxed mt-3 font-medium">
              We do not sell your data. We do not share it with advertisers. We do not use it to train AI models.
            </p>
            {/* Studio rebrand, Dec 2026: owner to review with counsel */}
            <p className="text-[#475569] text-sm leading-relaxed mt-3">
              If an inquiry doesn&apos;t turn into a project, we delete it 12 months after it arrives. If you become a client, your signed engagement letter says what we keep about the work and for how long.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">3. Who sees it</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Supabase</strong> (our database provider) stores your data, including project inquiries, on encrypted servers in the United States.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Stripe</strong> (our payment processor) handles payment data under PCI DSS Level 1, the card industry&apos;s highest security standard.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Anthropic</strong> (our AI provider) processes questions sent to Ask Data Hygienics to produce the answer. If you are a member and ask the Home map to read a photo of a device label or a screenshot of a device list, Anthropic also processes that image, sent with nothing about you. Anthropic does not use what we send it through its business service to train its models, and we do not store your questions or images.</li>
              <li><strong>Vercel</strong> (our hosting provider) serves the site and runs our cookie-free page analytics, which do not identify you.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Resend</strong> (our email provider) delivers the email that brings your inquiry, with your answers, to Hunter, and the reply that confirms it arrived.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Google Workspace</strong> (our email host) holds Hunter&apos;s inbox, where your inquiry email and any replies are kept.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Formspree</strong> (our form provider) receives what you send through the <Link href="/contact" className="text-[#1D4ED8] underline underline-offset-2">contact form</Link> and forwards it to us by email.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li><strong>Cal.com</strong> (our scheduling provider) runs the calendar on the page you see after sending an inquiry. When the calendar loads, your name, your email and the needs you picked are passed to it, so you don&apos;t type them twice and Hunter can see what the call is about. If you book a call, Cal.com holds the booking and sends the reminders.</li>
            </ul>
            <p className="text-[#475569] text-sm leading-relaxed mt-3">
              We do not share your data with any other third parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">4. Your rights</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              <li>You can request a copy of your data at any time.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>You can request deletion of your account, or of an inquiry you sent, and all associated data.</li>
              <li>Email: <a href="mailto:privacy@datahygienics.com" className="text-[#1D4ED8] underline underline-offset-2">privacy@datahygienics.com</a></li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">5. Cookies</h2>
            <p className="text-[#475569] text-sm leading-relaxed">
              We use essential cookies only: session authentication. No advertising cookies, no tracking pixels, no analytics that follow you across the web.
            </p>
            {/* Studio rebrand, Dec 2026: owner to review with counsel */}
            <p className="text-[#475569] text-sm leading-relaxed mt-3">
              The booking calendar shown after you send an inquiry is loaded from Cal.com, which may set its own cookies inside that calendar under its own privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">6. Changes</h2>
            <p className="text-[#475569] text-sm leading-relaxed">
              We will notify registered users by email of material changes. Continued use after notice constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">7. Contact</h2>
            <p className="text-[#475569] text-sm leading-relaxed">
              <a href="mailto:privacy@datahygienics.com" className="text-[#1D4ED8] underline underline-offset-2">privacy@datahygienics.com</a>
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  )
}
