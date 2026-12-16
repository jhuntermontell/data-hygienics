import Link from "next/link"
import { ArrowRight } from "lucide-react"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import { NightSection } from "@/app/components/brand/Surface"
import Portrait from "@/app/components/studio/Portrait"
import { PERSON } from "@/lib/content/studio"
import { FOCUS } from "./HomeParts"

// 1. The homepage's first screen and its only h1: who this is, who is behind
// it and the two ways forward. The portrait sits on the right at desktop
// width once PERSON.portrait is set; until then the column isn't drawn, so
// the statement keeps the full width. Phones skip the hero portrait and see
// it in the "One person" section instead.

// The statement with its accent phrase in the night accent (#5EEAD4, 12.07:1
// on navy). Falls back to plain text if the accent isn't in the statement.
function Headline({ statement, accent }) {
  const at = accent ? statement.lastIndexOf(accent) : -1
  if (at < 0) return statement
  return (
    <>
      {statement.slice(0, at)}
      <span className="text-night-accent">{accent}</span>
      {statement.slice(at + accent.length)}
    </>
  )
}

export default function HomeHero({ hero }) {
  const withPortrait = Boolean(PERSON.portrait?.src)

  return (
    <NightSection
      aria-labelledby="home-title"
      className="pt-28 sm:pt-36 pb-16 sm:pb-24"
      innerClassName={withPortrait ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16 lg:items-end" : ""}
    >
      <div>
        <FoldRule tone="night" draw />
        <Readout tone="night" label className="mt-7">
          {hero.kicker}
        </Readout>
        <Statement id="home-title" className="mt-4 max-w-5xl">
          <Headline statement={hero.statement} accent={hero.accent} />
        </Statement>
        <p className="mt-7 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{hero.lede}</p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3">
          <Link
            href={hero.primary.href}
            className={`group inline-flex items-center justify-center gap-2 h-12 px-6 bg-white text-[#0F172A] text-[15px] font-semibold hover:bg-[#F1F5F9] transition-colors ${FOCUS}`}
          >
            {hero.primary.label}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
          <Link
            href={hero.secondary.href}
            className={`inline-flex items-center justify-center gap-2 h-12 px-6 border border-night-line-2 text-white text-[15px] font-semibold hover:border-white transition-colors ${FOCUS}`}
          >
            {hero.secondary.label}
          </Link>
        </div>
        <Readout tone="night" className="mt-7">
          {hero.readout}
        </Readout>
      </div>
      <Portrait className="hidden lg:block" sizes="20rem" />
    </NightSection>
  )
}
