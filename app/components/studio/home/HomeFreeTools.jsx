import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import NamedCard from "@/app/components/brand/NamedCard"
import { DaySection } from "@/app/components/brand/Surface"
import { ArrowLink, H2 } from "./HomeParts"

// 7. The free tools band. It carries id="start" because /#start is linked
// from the library hubs, the Path and old shares, and it holds the Clear Path
// links those visitors came for. scroll-mt-16 lands it below the fixed 64px
// navbar. The Email Spoofing Check leads, as the tool closest to a Tune-Up.
export default function HomeFreeTools({ start }) {
  return (
    <DaySection
      field
      id="start"
      aria-labelledby="start-heading"
      className="scroll-mt-16 py-16 sm:py-24 border-y border-[#E2E8F0]"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 items-start">
        <div>
          <FoldRule />
          <Readout label className="mt-7">
            {start.eyebrow}
          </Readout>
          <h2 id="start-heading" className={`mt-3 ${H2}`}>
            {start.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{start.lede}</p>
        </div>
        <div className="border border-[#E2E8F0] bg-white p-6">
          <NamedCard
            tone="day"
            name={start.lead.name}
            imperative={start.lead.imperative}
            href={start.lead.href}
            readout={start.lead.readout}
          >
            {start.lead.body}
          </NamedCard>
        </div>
      </div>
      <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 list-none p-0 m-0">
        {start.tools.map((tool) => (
          <li key={tool.href}>
            <NamedCard tone="day" name={tool.name} imperative={tool.imperative} href={tool.href} />
          </li>
        ))}
      </ul>
      <ArrowLink href={start.link.href} className="mt-12">
        {start.link.label}
      </ArrowLink>
    </DaySection>
  )
}
