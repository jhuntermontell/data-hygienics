import NamedCard from "@/app/components/brand/NamedCard"
import { DaySection } from "@/app/components/brand/Surface"
import { WORK } from "@/lib/content/work"
import { ArrowLink, DraftNote, H2, SHOW_DRAFTS } from "./HomeParts"

// 6. Client work a visitor can open for themselves. The client projects and
// their permission flags come from lib/content/work.js, the same entries
// /work lists, so one `approved` flag decides both pages. Each project that
// isn't the studio's own shows once it is approved (or in local review with
// NEXT_PUBLIC_SHOW_DRAFTS=1, under the draft note), worded by its card in
// lib/content/studio-home.js. While none may show, the section renders
// nothing and app/page.js hands its "See the work" link to the free tools
// band instead (homeWorkVisible). The free tools have their own section right
// after this one, so they get no card here.

const GRID = {
  1: "max-w-md",
  2: "md:grid-cols-2 max-w-4xl",
  3: "md:grid-cols-3",
}

const CLIENT_PROJECTS = WORK.projects.items.filter((project) => !project.own)
const VISIBLE_PROJECTS = CLIENT_PROJECTS.filter((project) => Boolean(project.approved) || SHOW_DRAFTS)

// True when at least one client project may show, so the section renders.
export const homeWorkVisible = VISIBLE_PROJECTS.length > 0

// A homepage card for a project that /work doesn't list would never show, so
// a stale or mistyped key fails the build instead of vanishing.
function checkCardKeys(cards) {
  const known = new Set(CLIENT_PROJECTS.map((project) => project.key))
  for (const key of Object.keys(cards || {})) {
    if (!known.has(key)) throw new Error(`HomeWork: card "${key}" matches no client project in lib/content/work.js`)
  }
}

export default function HomeWork({ work }) {
  checkCardKeys(work.cards)
  if (!homeWorkVisible) return null
  const cards = VISIBLE_PROJECTS.map((project) => {
    const card = work.cards?.[project.key]
    return {
      key: project.key,
      approved: Boolean(project.approved),
      name: card?.name ?? project.name,
      imperative: card?.imperative ?? project.summary,
      body: card?.body ?? project.body,
      href: project.link.href,
    }
  })

  return (
    <DaySection aria-labelledby="work-heading" className="py-16 sm:py-24">
      <h2 id="work-heading" className={H2}>
        {work.heading}
      </h2>
      <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{work.lede}</p>
      <ul className={`mt-10 grid gap-x-8 gap-y-10 list-none p-0 m-0 ${GRID[cards.length] || GRID[3]}`}>
        {cards.map((card) => (
          <li key={card.key}>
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
