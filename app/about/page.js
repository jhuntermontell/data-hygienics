import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import SchemaScript from "@/app/components/SchemaScript"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import ContactPaths from "@/app/components/studio/ContactPaths"
import Portrait from "@/app/components/studio/Portrait"
import { breadcrumbSchema, personSchema } from "@/lib/schema"
import { ACCESS_RULES, CONTACT, PERSON, RESPONSE, STUDIO } from "@/lib/content/studio"
import { ABOUT } from "@/lib/content/about"

// About Hunter Montell, in the first person: the page where a visitor learns
// that the site's "we" is one person. Copy lives in
// lib/content/about.js; the shared facts (the AI paragraph, capacity,
// response promise, credentials, access rules) come from
// lib/content/studio.js. Nine sections: who, the story, what he kept seeing,
// how he uses AI, how he works, background, the free tools, the faith
// statement (third person on purpose, see ABOUT.faith), and the ask.
//
// Unconfirmed facts: the specific background (story.confirmed and
// PERSON.background) renders only when PERSON.factsConfirmed is true, or in
// local review with NEXT_PUBLIC_SHOW_DRAFTS=1, where it is marked as a draft.
// Production shows the general line (story.safe) until then.
//
// The page reads complete without a photo: Portrait renders nothing while
// PERSON.portrait is null, and the hero only becomes two columns once it isn't.

const SHOW_DRAFTS = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1"
const SHOW_FACTS = PERSON.factsConfirmed || SHOW_DRAFTS
const FACTS_ARE_DRAFTS = SHOW_FACTS && !PERSON.factsConfirmed
const HAS_PORTRAIT = Boolean(PERSON.portrait?.src)

const H2 = "font-display font-semibold text-[1.875rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-balance"
const H3 = "font-display font-semibold text-[1.3125rem] leading-tight tracking-[-0.01em] text-[#0F172A]"
const TEXT_LINK =
  "text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
const NIGHT_TEXT_LINK =
  "text-[15px] font-semibold text-white underline underline-offset-4 decoration-night-line-2 hover:decoration-white rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"

// Background columns: credentials and independence always, plus where he has
// worked once those facts may show.
const BACKGROUND_GRID = SHOW_FACTS ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2 max-w-5xl"

export const metadata = libraryMetadata({ title: ABOUT.metaTitle, description: ABOUT.metaDescription, path: "/about" })

function DraftNote({ className = "" }) {
  return (
    <Readout label className={`inline-block border border-dashed border-[#94A3B8] px-2.5 py-1 ${className}`}>
      {ABOUT.draftNote}
    </Readout>
  )
}

function Bullet() {
  return <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-[#0F8F83]" />
}

export default function About() {
  const { hero, story, seeing, ai, howIWork, background, library, faith, closing } = ABOUT

  return (
    <>
      <SchemaScript
        schema={[
          personSchema(),
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        {/* Who */}
        <NightSection
          aria-labelledby="about-title"
          className="pt-28 sm:pt-36 pb-16 sm:pb-24"
          innerClassName={HAS_PORTRAIT ? "grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16 items-end" : ""}
        >
          <div>
            <FoldRule tone="night" draw />
            {hero.eyebrow ? (
              <Readout tone="night" label className="mt-7">
                {hero.eyebrow}
              </Readout>
            ) : null}
            <Statement id="about-title" className={`${hero.eyebrow ? "mt-4" : "mt-7"} max-w-5xl`}>
              {hero.statement}
            </Statement>
            <p className="mt-7 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{hero.lede}</p>
            <Readout tone="night" className="mt-7">
              {STUDIO.serviceArea.onSite} · {STUDIO.serviceArea.remote}
            </Readout>
          </div>
          <Portrait preload />
        </NightSection>

        {/* The story */}
        <DaySection aria-labelledby="story-heading" className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <FoldRule />
            <h2 id="story-heading" className={`mt-7 ${H2}`}>
              {story.heading}
            </h2>
            {FACTS_ARE_DRAFTS ? <DraftNote className="mt-5" /> : null}
            <div className="mt-6 space-y-5 text-[#475569] text-lg leading-relaxed">
              {(SHOW_FACTS ? story.confirmed : story.safe).map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>{story.now}</p>
            </div>
          </div>
        </DaySection>

        {/* What he kept seeing */}
        <DaySection field aria-labelledby="seeing-heading" className="py-16 sm:py-24 border-y border-[#E2E8F0]">
          <div className="max-w-3xl">
            <h2 id="seeing-heading" className={H2}>
              {seeing.heading}
            </h2>
            <blockquote className="mt-8 border-l-[3px] border-[#0F8F83] pl-6 py-1">
              <p className="font-display font-medium text-[1.375rem] sm:text-[1.625rem] leading-[1.35] tracking-[-0.01em] text-[#0F172A]">
                &ldquo;{seeing.quote}&rdquo;
              </p>
            </blockquote>
            <div className="mt-8 space-y-4 text-[#475569] text-lg leading-relaxed">
              {seeing.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </DaySection>

        {/* How he uses AI */}
        <NightSection aria-labelledby="ai-heading" className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <FoldRule tone="night" />
            {ai.eyebrow ? (
              <Readout tone="night" label className="mt-7">
                {ai.eyebrow}
              </Readout>
            ) : null}
            <h2 id="ai-heading" className={`${ai.eyebrow ? "mt-3" : "mt-7"} ${H2}`}>
              {ai.heading}
            </h2>
            <p className="mt-6 text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{STUDIO.ai.long}</p>
          </div>
        </NightSection>

        {/* How he works, and how client access is handled */}
        <DaySection
          aria-labelledby="how-heading"
          className="py-16 sm:py-24"
          innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start"
        >
          <div>
            <FoldRule />
            <h2 id="how-heading" className={`mt-7 ${H2}`}>
              {howIWork.heading}
            </h2>
            <div className="mt-6 space-y-4 text-[#475569] text-lg leading-relaxed">
              <p>{howIWork.projects}</p>
              <p>
                {RESPONSE.firstPerson} {howIWork.notEmergency}
              </p>
              <p>{howIWork.price}</p>
            </div>
            <Readout className="mt-6">{STUDIO.capacity}</Readout>
            <div className="mt-7 flex flex-col items-start gap-3">
              <Link href={howIWork.servicesLink.href} className={`group inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
                {howIWork.servicesLink.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
              <Link href={CONTACT.urgentPath} className={TEXT_LINK}>
                {howIWork.urgentLink}
              </Link>
            </div>
          </div>
          <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7">
            <h3 className={H3}>{ACCESS_RULES.heading}</h3>
            <ul className="mt-5 space-y-3 list-none p-0 m-0">
              {howIWork.accessRules.map((rule) => (
                <li key={rule} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-[#475569]">
                  <Check className="mt-1 w-4 h-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-[#475569]">{ACCESS_RULES.note}</p>
          </div>
        </DaySection>

        {/* Background, credentials and independence */}
        <DaySection field aria-labelledby="background-heading" className="py-16 sm:py-24 border-y border-[#E2E8F0]">
          <FoldRule />
          <h2 id="background-heading" className={`mt-7 ${H2}`}>
            {background.heading}
          </h2>
          <div className={`mt-10 grid gap-x-10 gap-y-12 ${BACKGROUND_GRID}`}>
            {SHOW_FACTS ? (
              <div>
                <FoldRule />
                <h3 className={`mt-5 ${H3}`}>{background.workedHeading}</h3>
                {FACTS_ARE_DRAFTS ? <DraftNote className="mt-3" /> : null}
                <ul className="mt-4 space-y-3 list-none p-0 m-0">
                  {PERSON.background.map((line) => (
                    <li key={line} className="flex gap-3 text-[0.9375rem] leading-relaxed text-[#334155]">
                      <Bullet />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div>
              <FoldRule />
              <h3 className={`mt-5 ${H3}`}>{background.credentialsHeading}</h3>
              <ul className="mt-4 space-y-3 list-none p-0 m-0">
                {PERSON.credentials.map((credential) => (
                  <li key={credential.name} className="flex gap-3 text-[0.9375rem] leading-relaxed text-[#334155]">
                    <Bullet />
                    <span>
                      {credential.name}
                      {credential.url ? (
                        <>
                          {" · "}
                          <a
                            href={credential.url}
                            target="_blank"
                            rel="noopener"
                            className="group inline-flex items-center gap-1 font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                          >
                            {background.credentialLink}
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </>
                      ) : null}
                    </span>
                  </li>
                ))}
                <li className="flex gap-3 text-[0.9375rem] leading-relaxed text-[#334155]">
                  <Bullet />
                  <span>{background.frameworks}</span>
                </li>
                <li className="flex gap-3 text-[0.9375rem] leading-relaxed text-[#334155]">
                  <Bullet />
                  <span>{PERSON.apps}</span>
                </li>
              </ul>
            </div>
            <div>
              <FoldRule />
              <h3 className={`mt-5 ${H3}`}>{background.independenceHeading}</h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-[#334155]">{background.independence}</p>
              <Readout className="mt-4">{STUDIO.independenceReadout}</Readout>
            </div>
          </div>
        </DaySection>

        {/* The free tools and library */}
        <DaySection aria-labelledby="library-heading" className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <FoldRule />
            <h2 id="library-heading" className={`mt-7 ${H2}`}>
              {library.heading}
            </h2>
            <p className="mt-5 text-[#475569] text-lg leading-relaxed">{library.body}</p>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-3">
              <Link href={library.primary.href} className={`group inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
                {library.primary.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
              <Link href={library.secondary.href} className={TEXT_LINK}>
                {library.secondary.label}
              </Link>
            </div>
          </div>
        </DaySection>

        {/* Faith: the company's statement, in the third person on purpose */}
        <DaySection field aria-labelledby="faith-label" className="py-16 sm:py-20 border-t border-[#E2E8F0]">
          <div className="max-w-3xl">
            <FoldRule />
            <Readout as="h2" id="faith-label" label className="mt-7">
              {faith.label}
            </Readout>
            <p className="mt-4 font-display font-medium text-[1.375rem] sm:text-[1.75rem] leading-snug tracking-[-0.01em] text-[#0F172A] text-balance">
              {faith.body}
            </p>
          </div>
        </DaySection>

        {/* The ask: the three ways to reach Hunter */}
        <NightSection aria-labelledby="closing-heading" className="py-16 sm:py-24">
          <div className="max-w-2xl">
            <FoldRule tone="night" />
            <h2 id="closing-heading" className={`mt-7 mb-3 ${H2}`}>
              {closing.heading}
            </h2>
            <p className="text-lg leading-relaxed text-night-ink-2">{closing.body}</p>
            <Link href={closing.secondary.href} className={`mt-4 inline-block ${NIGHT_TEXT_LINK}`}>
              {closing.secondary.label}
            </Link>
          </div>
          <ContactPaths tone="night" className="mt-10" formLabel={closing.form.label} />
        </NightSection>
      </main>
      <Footer />
    </>
  )
}
