import Link from "next/link"
import { ArrowRight } from "lucide-react"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import { DaySection } from "@/app/components/brand/Surface"
import EmailCheck from "@/app/components/email-check/EmailCheck"
import { ArrowLink, H2 } from "./HomeParts"

// 2. The two free checks most visitors arrive for, right under the hero
// (owner decision, Dec 17, 2026: lead with what search, AI answers and
// social posts send people to, and let it lead on to the offers).
//
// Left: the Email Spoofing Check itself, live on the page. It is the free
// tool closest to a Tune-Up (a gap it finds is step four), and a result with
// a gap already carries the studio's next-step line. Nothing is stored.
// Right: the Threat Check's verdicts as plain links to their indexable
// pages, work ones first (app/page.js sorts them), because those are the
// pages people share when a strange message lands.
//
// id="check" is the target of the hero's second button.
export default function HomeCheck({ check, verdicts = [] }) {
  return (
    <DaySection id="check" aria-labelledby="check-heading" className="scroll-mt-16 py-16 sm:py-24 border-b border-[#E2E8F0]">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16 items-start">
        <div className="min-w-0">
          <FoldRule />
          {check.eyebrow ? (
            <Readout label className="mt-7">
              {check.eyebrow}
            </Readout>
          ) : null}
          <h2 id="check-heading" className={`${check.eyebrow ? "mt-3" : "mt-7"} ${H2}`}>
            {check.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{check.lede}</p>
          <div className="mt-8">
            <EmailCheck />
          </div>
        </div>

        <div className="min-w-0 lg:sticky lg:top-24">
          <FoldRule />
          <Readout label className="mt-7">
            {check.scams.eyebrow}
          </Readout>
          <h3 id="scams-heading" className="mt-3 font-display font-semibold text-[1.75rem] sm:text-[2rem] leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
            {check.scams.heading}
          </h3>
          <p className="mt-4 text-[#475569] leading-relaxed">{check.scams.lede}</p>
          {verdicts.length ? (
            <ul aria-labelledby="scams-heading" className="mt-6 grid gap-2.5 list-none p-0 m-0">
              {verdicts.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/check/${v.slug}`}
                    className="group flex items-center justify-between gap-4 border border-[#E2E8F0] bg-white px-5 py-4 text-[1rem] font-semibold leading-snug text-[#0F172A] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <span>{v.chip}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-[#1D4ED8] motion-safe:transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <ArrowLink href={check.scams.link.href} className="mt-6">
            {check.scams.link.label}
          </ArrowLink>
        </div>
      </div>
    </DaySection>
  )
}
