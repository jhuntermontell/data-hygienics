import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import SchemaScript from "@/app/components/SchemaScript"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import { breadcrumbSchema } from "@/lib/schema"
import { telHref } from "@/lib/studio"
import { PARTNER, PARTNER_NOTE, URGENT } from "@/lib/content/urgent"
import UrgentForm from "./UrgentForm"

// "Something is wrong right now" (studio plan section 6). Static and fast:
// no form at the top, the people who can act today first, Hunter last. Copy
// lives in lib/content/urgent.js, including the local partner slot, which
// renders nothing until a partner is set.

export const metadata = libraryMetadata({ title: URGENT.metaTitle, description: URGENT.metaDescription, path: URGENT.path })

const H2 = "font-display font-semibold text-[1.5rem] sm:text-[1.875rem] leading-tight tracking-[-0.015em] text-[#0F172A] text-balance"
const FOCUS = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
const LINK = `font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] break-words ${FOCUS}`

function StepLink({ link }) {
  const external = /^https?:/.test(link.href)
  if (!external) {
    return (
      <Link href={link.href} className={`group inline-flex items-center gap-1.5 ${LINK}`}>
        {link.label}
        <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
      </Link>
    )
  }
  return (
    <a href={link.href} className={`group inline-flex flex-wrap items-baseline gap-x-2 ${LINK}`}>
      <span>{link.label}</span>
      <span className="readout text-day-readout no-underline">{link.address}</span>
      <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" aria-hidden="true" />
    </a>
  )
}

export default function UrgentPage() {
  const { hero, steps, tellHunter, readout } = URGENT

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: "Something is wrong right now", path: URGENT.path },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        <NightSection aria-labelledby="urgent-title" className="pt-28 sm:pt-32 pb-12 sm:pb-16">
          <FoldRule tone="night" />
          <Readout tone="night" label className="mt-7">
            {hero.eyebrow}
          </Readout>
          <Statement id="urgent-title" className="mt-4 max-w-4xl">
            {hero.statement}
          </Statement>
          <p className="mt-6 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{hero.lede}</p>
        </NightSection>

        <DaySection aria-label="Who to call first" className="py-12 sm:py-16">
          <ol className="list-none m-0 p-0 max-w-3xl space-y-12">
            {steps.map((step, i) => (
              <li key={step.id} id={step.id} className="scroll-mt-24">
                <FoldRule />
                <span aria-hidden="true" className="readout mt-4 block text-day-readout">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 id={`${step.id}-heading`} className={`mt-2 ${H2}`}>
                  {step.heading}
                </h2>
                {step.id === "on-site" && PARTNER ? (
                  <div className="mt-4 space-y-3 text-[1.0625rem] leading-relaxed text-[#334155]">
                    <p>
                      <span className="font-semibold text-[#0F172A]">{PARTNER.name}</span>,{" "}
                      <a href={telHref(PARTNER.phone)} className={LINK}>
                        {PARTNER.phone}
                      </a>
                    </p>
                    {PARTNER.note ? <p>{PARTNER.note}</p> : null}
                    <p className="text-[0.9375rem] text-[#475569]">{PARTNER_NOTE}</p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3 text-[1.0625rem] leading-relaxed text-[#334155]">
                    {step.body.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                )}
                {step.links.length ? (
                  <ul className="mt-5 list-none m-0 p-0 space-y-3">
                    {step.links.map((link) => (
                      <li key={link.href}>
                        <StepLink link={link} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </DaySection>

        <DaySection
          field
          aria-labelledby="tell-hunter-heading"
          className="py-12 sm:py-16 border-t border-[#E2E8F0]"
          innerClassName="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-16 items-start"
        >
          <div className="max-w-xl">
            <FoldRule />
            <Readout label className="mt-7">
              {tellHunter.eyebrow}
            </Readout>
            <h2 id="tell-hunter-heading" className={`mt-3 ${H2} sm:text-[2.25rem]`}>
              {tellHunter.heading}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#475569]">{tellHunter.body}</p>
            <Readout className="mt-6">{readout}</Readout>
          </div>
          <UrgentForm />
        </DaySection>
      </main>
      <Footer />
    </>
  )
}
