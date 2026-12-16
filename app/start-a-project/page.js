import Link from "next/link"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import SchemaScript from "@/app/components/SchemaScript"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import { breadcrumbSchema } from "@/lib/schema"
import { ACCESS_RULES, CONTACT, RESPONSE } from "@/lib/content/studio"
import { telHref } from "@/lib/studio"
import { presetFor } from "@/lib/intake/fields"
import IntakeForm from "./IntakeForm"

// Book a free call (studio plan 3.5 and 5.1): the three-step intake, with the
// other two ways to reach Hunter beside it and the password rule under it.
// "Book a free call" is the site's one label for this page; the URL stays
// /start-a-project, because links and `?for=` values point here.
// Question wording lives in lib/intake/fields.js; the form posts to
// app/api/inquiries. `?for=` pre-selects an answer for visitors arriving
// from an offer page (presetFor accepts known values only), so the page
// renders per request; the canonical URL carries no query. `?ref=` (a link
// tag such as li-page) is read in the browser, not here: by
// app/components/RefCapture.jsx on landing and by the form when it sends, so
// the tag never reaches the rendered page.

const PATH = "/start-a-project"

export const metadata = libraryMetadata({
  title: "Book a free call with Hunter Montell | Data Hygienics",
  description:
    "Tell Hunter Montell what's going on in about two minutes. No technical knowledge needed. He replies by the end of the next business day.",
  path: PATH,
})

const LINK = "font-display font-semibold text-[1.125rem] leading-tight text-[#1D4ED8] underline underline-offset-4 decoration-[#1D4ED8]/40 hover:decoration-[#1D4ED8] break-words rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"

export default async function StartAProjectPage({ searchParams }) {
  const params = (await searchParams) || {}
  const preset = presetFor(Array.isArray(params.for) ? params.for[0] : params.for)

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: "Book a free call", path: PATH },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        <NightSection aria-labelledby="start-title" className="pt-28 sm:pt-32 pb-12 sm:pb-16">
          <FoldRule tone="night" draw />
          <Readout tone="night" label className="mt-7">
            Free call
          </Readout>
          <Statement id="start-title" className="mt-4 max-w-4xl">
            Tell Hunter what&apos;s going on
          </Statement>
          <p className="mt-6 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">
            It takes about two minutes, and you don&apos;t need any technical knowledge. There are no wrong answers, and
            Hunter Montell reads every one himself.
          </p>
        </NightSection>

        <DaySection
          aria-label="The project form"
          className="py-12 sm:py-16"
          innerClassName="grid gap-12 lg:grid-cols-[minmax(0,44rem)_minmax(0,20rem)] lg:gap-16 lg:justify-between items-start"
        >
          <div className="min-w-0">
            <IntakeForm preset={preset} />
            <p className="mt-10 border-t border-[#E2E8F0] pt-5 text-[0.9375rem] leading-relaxed text-[#475569]">
              {ACCESS_RULES.passwordLine}
            </p>
          </div>

          <aside aria-labelledby="other-ways" className="lg:sticky lg:top-24">
            <FoldRule />
            <h2 id="other-ways" className="mt-5 font-display font-semibold text-[1.25rem] leading-tight text-[#0F172A]">
              Rather not use a form?
            </h2>
            <ul className="mt-5 list-none m-0 p-0 space-y-6">
              {CONTACT.phone ? (
                <li>
                  <Readout label className="mb-1.5">
                    Prefer to talk?
                  </Readout>
                  <a href={telHref(CONTACT.phone)} className={LINK}>
                    Call or text {CONTACT.phone}
                  </a>
                </li>
              ) : null}
              <li>
                <Readout label className="mb-1.5">
                  Or email
                </Readout>
                <a href={`mailto:${CONTACT.email}`} className={LINK}>
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-[#475569]">{RESPONSE.thirdPerson}</p>
            <p className="mt-6 border-t border-[#E2E8F0] pt-5 text-[0.9375rem] leading-relaxed text-[#475569]">
              Something wrong right now?{" "}
              <Link
                href={CONTACT.urgentPath}
                className="font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                See who to call first
              </Link>
            </p>
          </aside>
        </DaySection>
      </main>
      <Footer />
    </>
  )
}
