import Link from "next/link"
import { ArrowRight, Check, ChevronDown, Mail, X } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import SchemaScript from "@/app/components/SchemaScript"
import FoldRule from "@/app/components/brand/FoldRule"
import Illustration from "@/app/components/brand/Illustration"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import NamedCard from "@/app/components/brand/NamedCard"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import ContactPaths from "@/app/components/studio/ContactPaths"
import Portrait from "@/app/components/studio/Portrait"
import { HERO_GRID } from "@/app/components/studio/home/HomeParts"
import { breadcrumbSchema } from "@/lib/schema"
import { OFFERS } from "@/lib/content/studio"
import { fill, fillDeep, formatUsd } from "@/lib/studio"

// One Tech & Security Tune-Up page: /ministries (the Ministry Tune-Up) and
// /offices (shown as the Business Tune-Up). Each page is a thin wrapper that
// passes its content module (lib/content/tune-up.js,
// lib/content/office-tune-up.js) to this renderer. Eleven sections:
// hero, the situation, the free first step, the work, the scope, what you
// keep, the access rules, price, who does the work, questions, and the call
// to action.
//
// Voice (owner decision, Dec 17, 2026): the copy speaks as "we". Hunter's
// name stays out of the hero, every heading and the meta title. `who` is the
// bio beside his photo, in his own first person: it names him once and says
// the "we" is him.
//
// The content object (pure data, import-free):
//   offer          key in OFFERS (lib/content/studio.js): name, path, price tiers
//   metaTitle, metaDescription
//   hero           { eyebrow?, statement, lede, primary, secondary, readout, illustration? }
//   situation      { eyebrow?, heading, items[], after }
//   freeStep       { eyebrow?, heading, body, after, card: { name, imperative, readout, href } }
//   work           { eyebrow?, heading, lede, steps: [{ name, imperative, body }], limits }
//   scope?         { eyebrow?, heading, lede, found: { title, body }, inScope: { title, items[] },
//                    outOfScope: { title, items[] }, notes: [{ title, body }] }
//                  How accounts are found and where the work stops (strategy
//                  decision of Dec 16, 2026), so no page promises "every account".
//   deliverables   { eyebrow?, heading, illustration?, items: [{ title, body }], sample?: { label, href, note } }
//                  `sample` links a one-page PDF of a fictional organization's
//                  account map (public/samples/), so a visitor can see the
//                  deliverable before booking.
//   rules          { eyebrow?, heading, items[], note }
//   price          { eyebrow?, heading, notes[], body[], founding?, needs: { title, items[] }, excluded: { title, body } }
//   who            { eyebrow?, heading, body[], link?, readout }
//   faq            { eyebrow?, heading, items: [{ q, a }] }
//   closing        { heading, body, primary, secondary? }
// primary and secondary are { label, href }. An eyebrow is optional, and
// earns its place only when it tells the reader something the heading
// doesn't (who the page is for, that a step is free, the price basis); with
// none, the heading moves up into its space, as on the homepage. Readouts
// carry data (a duration, credentials), two items at most; a line that is a
// sentence is a `note`, set in plain small type. The tier prices are set
// large in the display face, since they are what a reader compares.
// Any string may name a price or the founding rate by token ({ministryFrom},
// {founding}); fillDeep() swaps them in, and tuneUpMetadata() fills the title
// and description the same way.
// Keep the title to 60 characters and the description to 155 once filled.
// The price table comes from the offer's tiers, never from copy. The closing
// readout adds the capacity line (STUDIO.capacity) beside the response
// promise. An `illustration` is a key in lib/content/illustrations.js: the
// hero's shows at xl and up (as on the homepage), the deliverables' sits
// between the heading and the list.

const H2 = "font-display font-semibold text-[1.875rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-balance"
const H3 = "font-display font-semibold text-[1.3125rem] leading-tight tracking-[-0.01em] text-[#0F172A]"
// The prices a reader compares, set large in the display face (as the
// Tune-Up cards on the homepage).
const TIER_PRICE = "font-display font-semibold text-[1.75rem] sm:text-[2rem] leading-none tracking-[-0.03em] text-[#0F172A]"
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"
const TEXT_LINK =
  "text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"

// Four deliverables sit in one row on desktop; five get their own row at xl.
const DELIVERABLE_GRID = {
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
}

// A section's optional eyebrow: nothing at all when the copy has none.
function Eyebrow({ text, tone = "day", className = "" }) {
  if (!text) return null
  return (
    <Readout tone={tone} label className={className}>
      {text}
    </Readout>
  )
}

// The heading's top margin: close under an eyebrow, or the eyebrow's own
// space when there is none (`bare`).
function headingGap(eyebrow, bare) {
  return eyebrow ? "mt-3" : bare
}

// The image is the root site card (app/opengraph-image.js), as on the
// homepage, so a shared link carries the studio's promise on every network.
export function tuneUpMetadata(content) {
  const offer = OFFERS[content.offer]
  return libraryMetadata({
    title: fill(content.metaTitle),
    description: fill(content.metaDescription),
    path: offer.path,
    image: "/opengraph-image",
  })
}

export default function TuneUpPage({ content }) {
  const offer = OFFERS[content.offer]
  if (!offer?.tiers) throw new Error(`TuneUpPage: unknown Tune-Up offer "${content.offer}"`)
  const { hero, situation, freeStep, work, scope, deliverables, rules, price, who, faq, closing } = fillDeep(content)

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: offer.shortName, path: offer.path },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        {/* Hero */}
        <NightSection aria-labelledby="tune-up-title" className="pt-28 sm:pt-36 pb-16 sm:pb-24" innerClassName={HERO_GRID}>
          <div>
            <FoldRule tone="night" draw />
            <Eyebrow tone="night" text={hero.eyebrow} className="mt-7" />
            <Statement id="tune-up-title" className={`${hero.eyebrow ? "mt-4" : "mt-7"} max-w-5xl`}>
              {hero.statement}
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
                <Mail className="w-4 h-4" aria-hidden="true" />
                {hero.secondary.label}
              </Link>
            </div>
            <Readout tone="night" className="mt-7">
              {hero.readout}
            </Readout>
          </div>
          {hero.illustration ? (
            <div className="hidden xl:block">
              <Illustration name={hero.illustration} sizes="24rem" />
            </div>
          ) : null}
        </NightSection>

        {/* The situation */}
        <DaySection field aria-labelledby="situation-heading" className="py-16 sm:py-24 border-b border-[#E2E8F0]">
          <FoldRule />
          <Eyebrow text={situation.eyebrow} className="mt-7" />
          <h2 id="situation-heading" className={`${headingGap(situation.eyebrow, "mt-7")} max-w-3xl ${H2}`}>
            {situation.heading}
          </h2>
          <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-8 list-none p-0 m-0">
            {situation.items.map((item) => (
              <li key={item}>
                <FoldRule />
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#334155]">{item}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl text-[#475569] leading-relaxed">{situation.after}</p>
        </DaySection>

        {/* The free first step */}
        <DaySection
          aria-labelledby="free-step-heading"
          className="py-16 sm:py-24"
          innerClassName="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16 items-start"
        >
          <div>
            <Eyebrow text={freeStep.eyebrow} />
            <h2 id="free-step-heading" className={`${headingGap(freeStep.eyebrow, "")} ${H2}`}>
              {freeStep.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{freeStep.body}</p>
            <p className="mt-4 max-w-2xl text-[#475569] leading-relaxed">{freeStep.after}</p>
          </div>
          <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <NamedCard
              tone="day"
              name={freeStep.card.name}
              imperative={freeStep.card.imperative}
              href={freeStep.card.href}
              readout={freeStep.card.readout}
            />
          </div>
        </DaySection>

        {/* The work */}
        <DaySection aria-labelledby="work-heading" className="py-16 sm:py-24 border-t border-[#E2E8F0]">
          <FoldRule />
          <Eyebrow text={work.eyebrow} className="mt-7" />
          <h2 id="work-heading" className={`${headingGap(work.eyebrow, "mt-7")} ${H2}`}>
            {work.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{work.lede}</p>
          <ol className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 list-none p-0 m-0">
            {work.steps.map((step, i) => (
              <li key={step.name}>
                <FoldRule />
                <span aria-hidden="true" className="readout mt-4 block text-day-readout">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display font-semibold text-[1.3125rem] leading-tight tracking-[-0.01em] text-[#0F172A]">
                  {step.name}
                </h3>
                <p className="mt-1 font-display font-medium text-[1.0625rem] text-[#0F766E]">{step.imperative}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569]">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 text-[#334155] leading-relaxed">
            {work.limits}
          </p>
        </DaySection>

        {/* The scope: how accounts are found, what's in and out, and two limits */}
        {scope ? (
          <DaySection aria-labelledby="scope-heading" className="py-16 sm:py-24 border-t border-[#E2E8F0]">
            <FoldRule />
            <Eyebrow text={scope.eyebrow} className="mt-7" />
            <h2 id="scope-heading" className={`${headingGap(scope.eyebrow, "mt-7")} max-w-3xl ${H2}`}>
              {scope.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{scope.lede}</p>
            <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              <div className="md:col-span-2 lg:col-span-1">
                <FoldRule />
                <h3 className={`mt-5 ${H3}`}>{scope.found.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#475569]">{scope.found.body}</p>
              </div>
              <div>
                <FoldRule />
                <h3 className={`mt-5 ${H3}`}>{scope.inScope.title}</h3>
                <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
                  {scope.inScope.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-[#475569]">
                      <Check className="mt-1 w-4 h-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <FoldRule />
                <h3 className={`mt-5 ${H3}`}>{scope.outOfScope.title}</h3>
                <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
                  {scope.outOfScope.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-[#475569]">
                      <X className="mt-1 w-4 h-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 max-w-5xl">
              {scope.notes.map((note) => (
                <div key={note.title} className="border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
                  <h3 className="font-display font-semibold text-[1.125rem] leading-tight text-[#0F172A]">{note.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#334155]">{note.body}</p>
                </div>
              ))}
            </div>
          </DaySection>
        ) : null}

        {/* What you receive */}
        <DaySection field aria-labelledby="deliverables-heading" className="py-16 sm:py-24 border-y border-[#E2E8F0]">
          <Eyebrow text={deliverables.eyebrow} />
          <h2 id="deliverables-heading" className={`${headingGap(deliverables.eyebrow, "")} ${H2}`}>
            {deliverables.heading}
          </h2>
          {deliverables.illustration ? (
            <div className="mt-10 max-w-4xl">
              <Illustration name={deliverables.illustration} sizes="(min-width: 1024px) 56rem, 100vw" />
            </div>
          ) : null}
          <div className={`mt-12 grid gap-x-6 gap-y-10 ${DELIVERABLE_GRID[deliverables.items.length] || DELIVERABLE_GRID[4]}`}>
            {deliverables.items.map((item) => (
              <div key={item.title}>
                <FoldRule />
                <h3 className="mt-5 font-display font-semibold text-[1.3125rem] leading-tight tracking-[-0.01em] text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569]">{item.body}</p>
              </div>
            ))}
          </div>
          {deliverables.sample ? (
            <p className="mt-10 flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1">
              <a
                href={deliverables.sample.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center gap-2 text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 decoration-[#1D4ED8]/30 hover:decoration-[#1D4ED8] ${FOCUS}`}
              >
                {deliverables.sample.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
              <span className="text-sm text-[#475569]">{deliverables.sample.note}</span>
            </p>
          ) : null}
        </DaySection>

        {/* The ground rules */}
        <NightSection aria-labelledby="rules-heading" className="py-16 sm:py-24">
          <FoldRule tone="night" />
          <Eyebrow tone="night" text={rules.eyebrow} className="mt-7" />
          <h2 id="rules-heading" className={`${headingGap(rules.eyebrow, "mt-7")} ${H2}`}>
            {rules.heading}
          </h2>
          <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-5 list-none p-0 m-0 max-w-5xl">
            {rules.items.map((item) => (
              <li key={item} className="flex gap-3 text-[1.0625rem] leading-relaxed text-night-ink-2">
                <Check className="mt-1 w-5 h-5 shrink-0 text-night-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[0.9375rem] leading-relaxed text-night-ink-2">{rules.note}</p>
        </NightSection>

        {/* Price */}
        <DaySection
          aria-labelledby="price-heading"
          className="py-16 sm:py-24"
          innerClassName="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16 items-start"
        >
          <div>
            <FoldRule />
            <Eyebrow text={price.eyebrow} className="mt-7" />
            <h2 id="price-heading" className={`${headingGap(price.eyebrow, "mt-7")} ${H2}`}>
              {price.heading}
            </h2>
            <table className="mt-8 w-full max-w-xl border-collapse">
              <caption className="sr-only">Tune-Up price by the number of people with logins</caption>
              <thead>
                <tr>
                  <th scope="col" className="readout-label text-day-readout text-left font-normal pb-3 border-b border-[#E2E8F0]">
                    People with logins
                  </th>
                  <th scope="col" className="readout-label text-day-readout text-right font-normal pb-3 border-b border-[#E2E8F0]">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {offer.tiers.map((tier) => (
                  <tr key={tier.label} className="border-b border-[#E2E8F0]">
                    <th scope="row" className="py-5 text-left font-medium text-[1.0625rem] text-[#0F172A]">
                      {tier.label}
                    </th>
                    <td className={`py-5 text-right ${TIER_PRICE}`}>{formatUsd(tier.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 max-w-xl space-y-1.5 text-[0.9375rem] text-[#475569]">
              {price.notes.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-8 max-w-2xl space-y-4 text-[#475569] leading-relaxed">
              {price.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {price.founding ? <p className="text-[#334155]">{price.founding}</p> : null}
            </div>
          </div>
          <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7">
            <h3 className="font-display font-semibold text-[1.25rem] text-[#0F172A]">{price.needs.title}</h3>
            <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
              {price.needs.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-[#475569]">
                  <Check className="mt-1 w-4 h-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-display font-semibold text-[1.25rem] text-[#0F172A]">{price.excluded.title}</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#475569]">{price.excluded.body}</p>
          </div>
        </DaySection>

        {/* Who does the work: the first-person bio beside the photo */}
        <DaySection
          field
          aria-labelledby="who-heading"
          className="py-16 sm:py-24 border-y border-[#E2E8F0]"
          innerClassName="grid gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,20rem)] lg:gap-16 items-start"
        >
          <div className="max-w-3xl">
            <FoldRule />
            <Eyebrow text={who.eyebrow} className="mt-7" />
            <h2 id="who-heading" className={`${headingGap(who.eyebrow, "mt-7")} ${H2}`}>
              {who.heading}
            </h2>
            <div className="mt-6 space-y-4 text-[#475569] text-lg leading-relaxed">
              {who.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            {who.link ? (
              <Link href={who.link.href} className={`group mt-5 inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
                {who.link.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            ) : null}
            <Readout className="mt-6">{who.readout}</Readout>
          </div>
          <Portrait />
        </DaySection>

        {/* FAQ */}
        <DaySection aria-labelledby="faq-heading" className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <Eyebrow text={faq.eyebrow} />
            <h2 id="faq-heading" className={`${headingGap(faq.eyebrow, "")} ${H2}`}>
              {faq.heading}
            </h2>
            <div className="mt-8 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white">
              {faq.items.map(({ q, a }) => (
                <details key={q} className="group px-5 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-[#0F172A] [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown className="w-4 h-4 shrink-0 text-[#475569] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 text-[15px] leading-relaxed text-[#334155]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </DaySection>

        {/* Closing call to action: the ways to reach us */}
        <DaySection aria-labelledby="closing-heading" className="py-16 sm:py-24 border-t border-[#E2E8F0]">
          <div className="max-w-2xl">
            <h2 id="closing-heading" className={`mb-3 ${H2}`}>
              {closing.heading}
            </h2>
            <p className="text-[#475569] leading-relaxed">{closing.body}</p>
            {closing.secondary ? (
              <Link href={closing.secondary.href} className={`mt-4 inline-block ${TEXT_LINK}`}>
                {closing.secondary.label}
              </Link>
            ) : null}
          </div>
          <ContactPaths className="mt-10" formHref={closing.primary.href} formLabel={closing.primary.label} showCapacity />
        </DaySection>
      </main>
      <Footer />
    </>
  )
}
