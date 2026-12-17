import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import SchemaScript from "@/app/components/SchemaScript"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import ContactPaths from "@/app/components/studio/ContactPaths"
import { breadcrumbSchema } from "@/lib/schema"
import { LOGIN_BANDS, OFFERS, STUDIO } from "@/lib/content/studio"
import { SERVICES } from "@/lib/content/services"
import { fillDeep, formatUsd, formatUsdRange } from "@/lib/studio"

// The services index: the studio's four offers in rank order (the order of
// OFFERS in lib/content/studio.js), each with its prices, then what we don't
// do and the ways to reach us. The page speaks as "we" and never names
// Hunter (owner decision, Dec 17, 2026). Copy lives in
// lib/content/services.js. Every price is rendered from OFFERS, either here
// (tables and ranges) or through a token that fillDeep() swaps in; none is
// typed. The anchors #keep-the-keys, #websites and #ai-ground-rules are
// linked from the navbar menu and footer, so never rename them.
//
// Design (matching the homepage, Dec 17, 2026): a section heading carries an
// eyebrow only when the copy gives it one, and the heading takes its space
// when it doesn't. Prices a reader compares (the Tune-Up tiers, the care
// plan) are set large in the display face, never only as a small readout.

const PATH = "/services"

// The image is the root site card (app/opengraph-image.js), as on the
// homepage, so a shared link carries the studio's promise on every network.
export const metadata = libraryMetadata({
  title: SERVICES.metaTitle,
  description: SERVICES.metaDescription,
  path: PATH,
  image: "/opengraph-image",
})

const H2 = "font-display font-semibold text-[1.875rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-balance"
const H3 = "font-display font-semibold text-[1.3125rem] leading-tight tracking-[-0.01em] text-[#0F172A]"
const PRICE = "font-display font-semibold text-[1.5rem] tracking-[-0.01em] text-[#0F172A]"
// The Tune-Up tier prices, as large as the Tune-Up cards on the homepage.
const TIER_PRICE = "font-display font-semibold text-[1.75rem] sm:text-[2rem] leading-none tracking-[-0.03em] text-[#0F172A]"
// The "From" line under each section heading.
const FROM = "font-display font-medium text-[1.375rem] sm:text-[1.625rem] leading-tight tracking-[-0.02em] text-[#0F172A]"
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"
const BUTTON = `group inline-flex items-center justify-center gap-2 h-12 px-6 text-[15px] font-semibold transition-colors ${FOCUS}`
const BUTTON_PRIMARY = "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
const BUTTON_SECONDARY = "border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#0F172A]"
const TEXT_LINK =
  "text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
const TH = "readout-label text-day-readout font-normal pb-3 border-b border-[#E2E8F0]"

// Rank order, matching OFFERS: the Tune-Up (both versions), the care plan,
// websites, AI Ground Rules. The hero's index numbers them.
const ORDER = ["tuneUp", "carePlan", "websites", "aiGroundRules"]
const rankOf = (key) => String(ORDER.indexOf(key) + 1).padStart(2, "0")

// A call to action names an offer key, and the intake link comes from that
// offer. A link with no offer uses its own `href`, or else the form tagged
// ?for=services (SERVICES.intakeHref).
function intakeHref({ offer, href } = {}) {
  if (!offer) return href || SERVICES.intakeHref
  const offerHref = OFFERS[offer]?.intakeHref
  if (!offerHref) throw new Error(`/services: offer "${offer}" has no intakeHref`)
  return offerHref
}

// "$2,500 to $4,500", plus "a month" for a monthly range.
function priceRange(range) {
  const text = formatUsdRange(range)
  return range.cadence === "month" ? `${text} ${SERVICES.perMonth}` : text
}

// "Churches, ministries and small nonprofits" → "For churches, ministries…",
// as on the homepage's Tune-Up cards.
function forAudience(audience = "") {
  return audience ? `For ${audience.charAt(0).toLowerCase()}${audience.slice(1)}` : ""
}

function bandAmount(rows, band) {
  const row = rows.find((r) => r.band === band)
  if (!row) throw new Error(`/services: no care plan price for the ${band} band`)
  return row.amount
}

// The heading, its starting price in the display face, and the lede. An
// eyebrow shows only if the copy has one.
function SectionHead({ section }) {
  return (
    <>
      <FoldRule />
      {section.eyebrow ? (
        <Readout label className="mt-7">
          {section.eyebrow}
        </Readout>
      ) : null}
      <h2 id={`${section.id}-heading`} className={`${section.eyebrow ? "mt-3" : "mt-7"} ${H2}`}>
        {section.heading}
      </h2>
      <p className={`mt-4 ${FROM}`}>{section.from}</p>
      <p className="mt-5 max-w-3xl text-[#475569] text-lg leading-relaxed">{section.lede}</p>
    </>
  )
}

function CheckList({ items, className = "" }) {
  return (
    <ul className={`space-y-2.5 list-none p-0 m-0 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-[#475569]">
          <Check className="mt-1 w-4 h-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// The lead line describes each button, so "For a business" still says what
// it starts when a screen reader lists the page's links.
function CtaRow({ id, cta, className = "" }) {
  const leadId = `${id}-cta`
  return (
    <div className={className}>
      <p id={leadId} className="mb-4 font-display font-semibold text-[1.125rem] leading-tight text-[#0F172A]">
        {cta.lead}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        {cta.links.map((link, i) => (
          <Link
            key={link.label}
            href={intakeHref(link)}
            aria-describedby={leadId}
            className={`${BUTTON} ${i === 0 ? BUTTON_PRIMARY : BUTTON_SECONDARY}`}
          >
            {link.label}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default function ServicesPage() {
  const { hero, tuneUp, carePlan, websites, aiGroundRules, notFor, closing } = fillDeep(SERVICES)
  const sections = { tuneUp, carePlan, websites, aiGroundRules }
  const index = ORDER.map((key) => ({ key, ...sections[key] }))
  const care = OFFERS.carePlan
  const site = OFFERS.websites
  const ai = OFFERS.aiGroundRules

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: "Services", path: PATH },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        {/* Hero, with the four offers as an in-page index */}
        <NightSection aria-labelledby="services-title" className="pt-28 sm:pt-36 pb-16 sm:pb-24">
          <FoldRule tone="night" draw />
          <Readout tone="night" label className="mt-7">
            {hero.eyebrow}
          </Readout>
          <Statement id="services-title" className="mt-4 max-w-5xl">
            {hero.statement}
          </Statement>
          <p className="mt-7 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{hero.lede}</p>
          <div className="mt-9">
            <Link
              href={SERVICES.intakeHref}
              className={`${BUTTON} bg-white text-[#0F172A] hover:bg-[#F1F5F9]`}
            >
              {hero.primary.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
          <Readout tone="night" className="mt-7">
            {STUDIO.serviceArea.onSite} · {STUDIO.serviceArea.remote}
          </Readout>
          <nav aria-label={hero.indexLabel} className="mt-14">
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 list-none p-0 m-0">
              {index.map((item) => (
                <li key={item.key}>
                  <a
                    href={`#${item.id}`}
                    className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F8F83]"
                  >
                    <FoldRule tone="night" />
                    <Readout as="span" tone="night" className="mt-4 block">
                      {rankOf(item.key)}
                    </Readout>
                    <span className="mt-1 block font-display font-semibold text-[1.1875rem] leading-tight text-white group-hover:text-night-accent transition-colors">
                      {item.heading}
                    </span>
                    <span className="mt-1.5 block font-display font-medium text-[1.0625rem] text-night-ink-2">{item.from}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </NightSection>

        {/* 1. Tech & Security Tune-Up: the two versions side by side */}
        <DaySection id={tuneUp.id} aria-labelledby={`${tuneUp.id}-heading`} className="scroll-mt-16 py-16 sm:py-24">
          <SectionHead section={tuneUp} />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {tuneUp.cards.map((card) => {
              const offer = OFFERS[card.offer]
              const headingId = `${offer.slug}-card-heading`
              return (
                <article
                  key={card.offer}
                  aria-labelledby={headingId}
                  className="flex flex-col border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <FoldRule />
                  <h3
                    id={headingId}
                    className="mt-5 font-display font-semibold text-[1.625rem] sm:text-[1.875rem] leading-tight tracking-[-0.02em] text-[#0F172A]"
                  >
                    {offer.shortName}
                  </h3>
                  <p className="mt-1 font-display font-medium text-[1.0625rem] text-[#0F766E]">{offer.imperative}</p>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#334155]">{forAudience(offer.audience)}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-[#475569]">{card.focus}</p>
                  <table className="mt-6 w-full border-collapse">
                    <caption className="sr-only">{offer.shortName} price by the number of people with logins</caption>
                    <thead>
                      <tr>
                        <th scope="col" className={`${TH} text-left`}>
                          {tuneUp.tableBand}
                        </th>
                        <th scope="col" className={`${TH} text-right`}>
                          {tuneUp.tablePrice}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {offer.tiers.map((tier) => (
                        <tr key={tier.band} className="border-b border-[#E2E8F0]">
                          <th scope="row" className="py-4 text-left font-medium text-[1.0625rem] text-[#0F172A]">
                            {tier.label}
                          </th>
                          <td className={`py-4 text-right ${TIER_PRICE}`}>{formatUsd(tier.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="mt-auto pt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <Link
                      href={offer.intakeHref}
                      aria-describedby={headingId}
                      className={`${BUTTON} ${BUTTON_PRIMARY} shrink-0 whitespace-nowrap`}
                    >
                      {card.cta}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </Link>
                    <Link href={offer.path} className={TEXT_LINK}>
                      {card.more}
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
          <ul className="mt-8 max-w-3xl space-y-1.5 list-none p-0 m-0 text-[0.9375rem] leading-relaxed text-[#475569]">
            {tuneUp.notes.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </DaySection>

        {/* 2. Keep the Keys care plan: a fixed list of work, by schedule */}
        <DaySection
          field
          id={carePlan.id}
          aria-labelledby={`${carePlan.id}-heading`}
          className="scroll-mt-16 py-16 sm:py-24 border-y border-[#E2E8F0]"
        >
          <SectionHead section={carePlan} />
          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {carePlan.schedule.map((group) => (
              <div key={group.title}>
                <FoldRule />
                <h3 className={`mt-5 ${H3}`}>{group.title}</h3>
                <CheckList items={group.items} className="mt-4" />
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 items-start">
            <div className="border border-[#E2E8F0] bg-white p-6 sm:p-7">
              <table className="w-full border-collapse">
                <caption className="sr-only">Keep the Keys care plan monthly price, by the number of people with logins</caption>
                <thead>
                  <tr>
                    <th scope="col" className={`${TH} pr-3 text-left`}>
                      {carePlan.tableBand}
                    </th>
                    <th scope="col" className={`${TH} pl-3 text-right`}>
                      {carePlan.tableMinistry}
                    </th>
                    <th scope="col" className={`${TH} pl-3 text-right`}>
                      {carePlan.tableOffice}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {LOGIN_BANDS.map((band) => (
                    <tr key={band.key} className="border-b border-[#E2E8F0]">
                      <th scope="row" className="py-4 pr-3 text-left font-medium text-[1rem] text-[#0F172A]">
                        {band.label}
                      </th>
                      {[care.ministry, care.office].map((rows, i) => (
                        <td key={i} className="py-4 pl-3 text-right">
                          <span className="block font-display font-semibold text-[1.375rem] sm:text-[1.5rem] leading-none tracking-[-0.02em] text-[#0F172A]">
                            {formatUsd(bandAmount(rows, band.key))}
                          </span>
                          <span className="mt-1 block text-[0.8125rem] text-[#475569]">{SERVICES.perMonth}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-[#475569]">{carePlan.tableNote}</p>
            </div>
            <div>
              <h3 className={H3}>{carePlan.termsTitle}</h3>
              <CheckList items={carePlan.terms} className="mt-4" />
              <p className="mt-8 border border-[#E2E8F0] bg-white p-5 sm:p-6 text-[#334155] leading-relaxed">{carePlan.notIncluded}</p>
            </div>
          </div>
          <CtaRow id={carePlan.id} cta={carePlan.cta} className="mt-12" />
        </DaySection>

        {/* 3. Website rescue and setup, then custom builds after a roadmap */}
        <DaySection id={websites.id} aria-labelledby={`${websites.id}-heading`} className="scroll-mt-16 py-16 sm:py-24">
          <SectionHead section={websites} />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
              {websites.rescue.label ? <Readout label className="mb-3">{websites.rescue.label}</Readout> : null}
              <h3 className={H3}>{websites.rescue.name}</h3>
              <p className={`mt-2 ${PRICE}`}>{priceRange(site[websites.rescue.price])}</p>
              <CheckList items={websites.rescue.items} className="mt-6" />
            </div>
            <div>
              <h3 className={H3}>{websites.custom.heading}</h3>
              <p className="mt-3 text-[#475569] leading-relaxed">{websites.custom.body}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {websites.custom.steps.map((step) => (
                  <div key={step.name}>
                    <FoldRule />
                    <h4 className="mt-4 font-display font-semibold text-[1.125rem] leading-tight text-[#0F172A]">{step.name}</h4>
                    <p className="mt-1 font-display font-semibold text-[1.25rem] tracking-[-0.01em] text-[#0F172A]">
                      {priceRange(site[step.price])}
                    </p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569]">{step.body}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 text-[#334155] leading-relaxed">
                {websites.custom.apps}
              </p>
            </div>
          </div>
          <div className="mt-12 max-w-3xl">
            <FoldRule />
            <h3 className={`mt-5 ${H3}`}>{websites.care.name}</h3>
            <p className="mt-1 font-display font-semibold text-[1.25rem] tracking-[-0.01em] text-[#0F172A]">
              {priceRange(site[websites.care.price])}
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569]">{websites.care.body}</p>
            <Link href={websites.link.href} className={`group mt-5 inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
              {websites.link.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
          <CtaRow id={websites.id} cta={websites.cta} className="mt-12" />
        </DaySection>

        {/* 4. AI Ground Rules: an add-on, or on its own for a business */}
        <DaySection
          field
          id={aiGroundRules.id}
          aria-labelledby={`${aiGroundRules.id}-heading`}
          className="scroll-mt-16 py-16 sm:py-24 border-y border-[#E2E8F0]"
        >
          <SectionHead section={aiGroundRules} />
          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16 items-start">
            <CheckList items={aiGroundRules.items} />
            <div className="border border-[#E2E8F0] bg-white p-6 sm:p-7">
              <dl className="m-0">
                {aiGroundRules.prices.map((row) => (
                  <div key={row.price} className="py-3.5 border-b border-[#E2E8F0] first:pt-0">
                    <dt className="text-[0.9375rem] font-medium text-[#0F172A]">{row.label}</dt>
                    <dd className={`m-0 mt-1 ${PRICE}`}>{priceRange(ai[row.price])}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-7 font-display font-semibold text-[1.125rem] leading-tight text-[#0F172A]">
                {aiGroundRules.aiLineLabel}
              </h3>
              <p className="mt-2 text-[#334155] leading-relaxed">{STUDIO.ai.short}</p>
            </div>
          </div>
          <CtaRow id={aiGroundRules.id} cta={aiGroundRules.cta} className="mt-12" />
        </DaySection>

        {/* What we don't do */}
        <DaySection aria-labelledby="not-for-heading" className="py-16 sm:py-24">
          <FoldRule />
          {notFor.eyebrow ? (
            <Readout label className="mt-7">
              {notFor.eyebrow}
            </Readout>
          ) : null}
          <h2 id="not-for-heading" className={`${notFor.eyebrow ? "mt-3" : "mt-7"} ${H2}`}>
            {notFor.heading}
          </h2>
          <ul className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 list-none p-0 m-0">
            {notFor.items.map((item) => (
              <li key={item.title}>
                <FoldRule />
                <h3 className={`mt-5 ${H3}`}>{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569]">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl text-[#475569] text-lg leading-relaxed">{notFor.after}</p>
          <Link href={notFor.urgent.href} className={`group mt-4 inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
            {notFor.urgent.label}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </DaySection>

        {/* Closing: the ways to reach us */}
        <NightSection aria-labelledby="closing-heading" className="py-16 sm:py-24">
          <FoldRule tone="night" />
          <h2 id="closing-heading" className={`mt-7 ${H2}`}>
            {closing.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-night-ink-2">{closing.body}</p>
          <ContactPaths tone="night" className="mt-10" formHref={SERVICES.intakeHref} formLabel={closing.primary.label} />
        </NightSection>
      </main>
      <Footer />
    </>
  )
}
