import NamedCard from "@/app/components/brand/NamedCard"
import { DaySection } from "@/app/components/brand/Surface"
import { ArrowLink, DraftNote, H2, SHOW_DRAFTS } from "./HomeParts"

// 6. Work a visitor can open for themselves. Client projects appear only with
// `approved: true` in lib/content/studio-home.js (or in local review with
// NEXT_PUBLIC_SHOW_DRAFTS=1, under the draft note); the free tools card
// always does, so the section stands with one card or three.

const GRID = {
  1: "max-w-md",
  2: "md:grid-cols-2 max-w-4xl",
  3: "md:grid-cols-3",
}

export default function HomeWork({ work }) {
  const projects = work.projects.filter((project) => project.approved || SHOW_DRAFTS)
  const cards = [...projects, work.tools]

  return (
    <DaySection aria-labelledby="work-heading" className="py-16 sm:py-24">
      <h2 id="work-heading" className={H2}>
        {work.heading}
      </h2>
      <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{work.lede}</p>
      <ul className={`mt-10 grid gap-x-8 gap-y-10 list-none p-0 m-0 ${GRID[cards.length] || GRID[3]}`}>
        {cards.map((card) => (
          <li key={card.name}>
            {card.approved === false ? <DraftNote className="mb-4">{work.draftNote}</DraftNote> : null}
            <NamedCard tone="day" name={card.name} imperative={card.imperative} href={card.href}>
              {card.body}
            </NamedCard>
          </li>
        ))}
      </ul>
      <ArrowLink href={work.link.href} className="mt-12">
        {work.link.label}
      </ArrowLink>
    </DaySection>
  )
}
