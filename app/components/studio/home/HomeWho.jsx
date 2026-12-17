import { Fragment } from "react"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import { DaySection } from "@/app/components/brand/Surface"
import Portrait from "@/app/components/studio/Portrait"
import { PERSON } from "@/lib/content/studio"
import { ArrowLink, DraftNote, H2, SHOW_DRAFTS } from "./HomeParts"

// 5. The bio: the one place on the homepage that names Hunter and shows his
// photo, in his first person, and says that the site's "we" is him. The
// background list and credentials come
// from PERSON and wait for PERSON.factsConfirmed (the owner's line-by-line
// check); local review with NEXT_PUBLIC_SHOW_DRAFTS=1 shows them early under
// the draft note. The portrait waits for PERSON.portrait. With neither, the
// section is a single column of text and still reads whole.

const SHOW_FACTS = PERSON.factsConfirmed || SHOW_DRAFTS

function Background({ label, draftNote }) {
  return (
    <div className="mt-8">
      {PERSON.factsConfirmed ? null : <DraftNote className="mb-3">{draftNote}</DraftNote>}
      <Readout label>{label}</Readout>
      <ul className="mt-3 space-y-2 list-none p-0 m-0">
        {PERSON.background.map((line) => (
          <li key={line} className="flex gap-3 text-[1.0625rem] leading-relaxed text-[#334155]">
            <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 bg-[#0F766E]" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      <Readout className="mt-5">
        {PERSON.credentials.map((credential, i) => (
          <Fragment key={credential.name}>
            {i > 0 ? " · " : null}
            {credential.url ? (
              <a
                href={credential.url}
                className="underline underline-offset-4 hover:text-[#0F172A] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                {credential.name}
              </a>
            ) : (
              credential.name
            )}
          </Fragment>
        ))}
      </Readout>
    </div>
  )
}

export default function HomeWho({ who }) {
  return (
    <DaySection
      field
      aria-labelledby="who-heading"
      className="py-16 sm:py-24 border-b border-[#E2E8F0]"
      innerClassName="grid gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,20rem)] lg:gap-16 items-start"
    >
      <div className="max-w-3xl">
        <FoldRule />
        {who.eyebrow ? (
          <Readout label className="mt-7">
            {who.eyebrow}
          </Readout>
        ) : null}
        <h2 id="who-heading" className={`${who.eyebrow ? "mt-3" : "mt-7"} ${H2}`}>
          {who.heading}
        </h2>
        <div className="mt-6 space-y-4 text-[#475569] text-lg leading-relaxed">
          {who.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {SHOW_FACTS ? <Background label={who.background.label} draftNote={who.background.draftNote} /> : null}
        <ArrowLink href={who.link.href} className="mt-6">
          {who.link.label}
        </ArrowLink>
      </div>
      <Portrait className="max-w-xs lg:max-w-none" sizes="20rem" />
    </DaySection>
  )
}
