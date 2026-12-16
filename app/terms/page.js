import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"

export const metadata = {
  title: "Terms of service | Data Hygienics",
  description: "Terms of service for the Data Hygienics website, its free tools and membership. Written in plain English.",
  alternates: { canonical: "https://datahygienics.com/terms" },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Terms of service</h1>
        <p className="text-sm text-[#94A3B8] mb-10">Last updated: December 2026</p>

        <div className="space-y-10">
          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">1. What Data Hygienics is</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>Data Hygienics is Hunter Montell&apos;s studio for churches, nonprofits and small businesses, plus free security tools, a research library and member tools for existing members.</li>
              <li>We provide tools, reports, and educational content.</li>
              <li>We are not a law firm, accounting firm, or licensed security consultant. Our tools do not constitute legal or professional advice.</li>
              <li>Results are informational. You are responsible for your own security decisions.</li>
            </ul>
            {/* Studio rebrand, Dec 2026: owner to review with counsel */}
            <p className="text-[#475569] text-sm leading-relaxed mt-3 font-medium">
              These terms cover this website, its free tools and the membership. Paid services, such as the Tech &amp; Security Tune-Up, the Keep the Keys care plan, website work and AI Ground Rules, are governed by the engagement letter you sign, not by these terms. Where the two differ, the signed engagement letter governs.
            </p>
            {/* Studio rebrand, Dec 2026: owner to review with counsel */}
            <p className="text-[#475569] text-sm leading-relaxed mt-3">
              Sending an inquiry or booking a call doesn&apos;t start an engagement or commit you to anything. Work begins only once an engagement letter is signed.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">2. Your account</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              <li>You must provide accurate information when registering.</li>
              <li>You are responsible for maintaining the security of your account.</li>
              <li>One account per person or organization.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">3. Payments and refunds</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>Subscriptions bill monthly or yearly, as you choose, and renew automatically.</li>
              <li>You can cancel at any time through your billing portal.</li>
              <li>We offer a 7-day refund on first-time subscriptions if you are not satisfied. Contact <a href="mailto:support@datahygienics.com" className="text-[#1D4ED8] underline underline-offset-2">support@datahygienics.com</a>.</li>
              <li>One-time purchases are non-refundable after report download.</li>
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>Prices, payment terms and refunds for paid services are set out in your signed engagement letter, not here.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">4. Acceptable use</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              <li>Use the platform for legitimate business security purposes.</li>
              <li>Do not attempt to scrape, reverse-engineer, or resell our content.</li>
              <li>Do not submit false information to manipulate assessment results.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">5. Our content</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>Assessment questions, the Controls Library and policy templates are proprietary to Data Hygienics.</li>
              <li>Your generated reports and policies belong to you.</li>
              <li>We retain the right to use anonymized, aggregated data to improve the platform.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">6. Limitation of liability</h2>
            <ul className="space-y-2 text-[#475569] text-sm leading-relaxed">
              {/* Studio rebrand, Dec 2026: owner to review with counsel */}
              <li>Data Hygienics is not liable for security incidents that occur after you use our platform.</li>
              <li>Our liability is limited to the amount you paid us in the prior 12 months.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">7. Changes to these terms</h2>
            <p className="text-[#475569] text-sm leading-relaxed">
              We will notify users of material changes by email. Continued use after notice constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#0F172A] mb-3">8. Contact</h2>
            <p className="text-[#475569] text-sm leading-relaxed">
              <a href="mailto:support@datahygienics.com" className="text-[#1D4ED8] underline underline-offset-2">support@datahygienics.com</a>
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  )
}
