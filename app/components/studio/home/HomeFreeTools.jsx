import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import NamedCard from "@/app/components/brand/NamedCard"
import { DaySection } from "@/app/components/brand/Surface"
import { ArrowLink, H2 } from "./HomeParts"

// 8. The rest of the free tools. It carries id="start" because /#start is
// linked from the library hubs, the Path and old shares, and it holds the
// Clear Path links those visitors came for, so the Clear Path leads.
// scroll-mt-16 lands it below the fixed 64px navbar. The Email Spoofing
// Check and Threat Check live higher up, in HomeCheck.
// While the client work section above renders nothing (app/page.js decides),
// `workLink` ("See the work") sits beside "All free tools", and `field` is
// false so this band turns white instead of meeting the Field White "One
// person" section with a second gray band.
export default function HomeFreeTools({ start, workLink = null, field = true }) {
  return (
    <DaySection
      field={field}
      id="start"
      aria-labelledby="start-heading"
      className={`scroll-mt-16 py-16 sm:py-24 border-[#E2E8F0] ${field ? "border-y" : "border-b"}`}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 items-start">
        <div>
          <FoldRule />
          {start.eyebrow ? (
            <Readout label className="mt-7">
              {start.eyebrow}
            </Readout>
          ) : null}
          <h2 id="start-heading" className={`${start.eyebrow ? "mt-3" : "mt-7"} ${H2}`}>
            {start.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{start.lede}</p>
        </div>
        <div className={`border border-[#E2E8F0] p-6 ${field ? "bg-white" : "bg-[#F8FAFC]"}`}>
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
      <div className="mt-12 flex flex-col sm:flex-row sm:flex-wrap gap-x-10 gap-y-4">
        <ArrowLink href={start.link.href}>{start.link.label}</ArrowLink>
        {workLink ? <ArrowLink href={workLink.href}>{workLink.label}</ArrowLink> : null}
      </div>
    </DaySection>
  )
}
