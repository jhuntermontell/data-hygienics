import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import ContactForm from "./ContactForm"
import { contactTopic } from "./topics"

// Server wrapper for the contact form, so the page carries its own metadata.
// A link can preselect a topic with ?topic=<key>; contactTopic() accepts only
// the keys in ./topics.js, so nothing typed into the URL is shown or sent.

export const metadata = libraryMetadata({
  title: "Contact us | Data Hygienics",
  description:
    "Send us a question, a correction or a note about work you'd like help with. We reply by the end of the next business day.",
  path: "/contact",
})

export default async function ContactPage({ searchParams }) {
  const { topic } = await searchParams
  const selected = contactTopic(topic)

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-20">
        <header className="mb-8">
          <FoldRule draw />
          <Readout label className="mt-6">
            Contact
          </Readout>
          <h1 className="mt-3 font-display font-semibold text-[2.5rem] sm:text-[3.25rem] text-[#0F172A] leading-[1.04] tracking-[-0.03em] text-balance">
            Send us a note
          </h1>
          <p className="mt-5 text-[#475569] text-base sm:text-lg leading-relaxed">
            Ask a question, point out something we got wrong, or tell us about work you&apos;d like help with. We reply by
            the end of the next business day, to the email address you give.
          </p>
        </header>

        <ContactForm topic={selected} />
      </main>
      <Footer />
    </div>
  )
}
