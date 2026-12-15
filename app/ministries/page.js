import Link from "next/link"
import { ArrowRight, Check, ChevronDown, Mail } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import SchemaScript from "@/app/components/SchemaScript"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import NamedCard from "@/app/components/brand/NamedCard"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import { breadcrumbSchema } from "@/lib/schema"
import { PRICES, TUNE_UP } from "@/lib/content/tune-up"

// The Ministry Tech & Security Tune-Up: one page for a hands-on service,
// run as a 90-day test beside the platform (decisions log in
// design/strategy/business-plan-2026.md). Copy and prices live in
// lib/content/tune-up.js. It is linked from the footer, the Business hub and
// the About page, and stays out of the navbar, the menu and the homepage.

export const metadata = libraryMetadata({
  title: TUNE_UP.metaTitle,
  description: TUNE_UP.metaDescription,
  path: TUNE_UP.path,
})

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

// Copy names prices by token so a price change happens once, in PRICES.
function fillPrices(text) {
  return text
    .replaceAll("{carePlan}", usd.format(PRICES.carePlanFrom))
    .replaceAll("{founding}", `${PRICES.foundingDiscountPercent}%`)
}

const H2 = "font-display font-semibold text-[1.875rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-balance"
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"

export default function MinistriesPage() {
  const { hero, situation, freeStep, work, deliverables, rules, price, who, faq, closing } = TUNE_UP

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: TUNE_UP.shortName, path: TUNE_UP.path },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        {/* Hero */}
        <NightSection aria-labelledby="tune-up-title" className="pt-28 sm:pt-36 pb-16 sm:pb-24">
          <FoldRule tone="night" draw />
          <Readout tone="night" label className="mt-7">
            {hero.eyebrow}
          </Readout>
          <Statement id="tune-up-title" className="mt-4 max-w-5xl">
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
        </NightSection>

        {/* The situation */}
        <DaySection field aria-labelledby="situation-heading" className="py-16 sm:py-24 border-b border-[#E2E8F0]">
          <FoldRule />
          <Readout label className="mt-7">
            {situation.eyebrow}
          </Readout>
          <h2 id="situation-heading" className={`mt-3 max-w-3xl ${H2}`}>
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
            <Readout label>{freeStep.eyebrow}</Readout>
            <h2 id="free-step-heading" className={`mt-3 ${H2}`}>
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
          <Readout label className="mt-7">
            {work.eyebrow}
          </Readout>
          <h2 id="work-heading" className={`mt-3 ${H2}`}>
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

        {/* What you receive */}
        <DaySection field aria-labelledby="deliverables-heading" className="py-16 sm:py-24 border-y border-[#E2E8F0]">
          <Readout label>{deliverables.eyebrow}</Readout>
          <h2 id="deliverables-heading" className={`mt-3 ${H2}`}>
            {deliverables.heading}
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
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
        </DaySection>

        {/* The ground rules */}
        <NightSection aria-labelledby="rules-heading" className="py-16 sm:py-24">
          <FoldRule tone="night" />
          <Readout tone="night" label className="mt-7">
            {rules.eyebrow}
          </Readout>
          <h2 id="rules-heading" className={`mt-3 ${H2}`}>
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
          <Readout tone="night" className="mt-10">
            {rules.readout}
          </Readout>
        </NightSection>

        {/* Price */}
        <DaySection
          aria-labelledby="price-heading"
          className="py-16 sm:py-24"
          innerClassName="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16 items-start"
        >
          <div>
            <FoldRule />
            <Readout label className="mt-7">
              {price.eyebrow}
            </Readout>
            <h2 id="price-heading" className={`mt-3 ${H2}`}>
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
                {PRICES.tiers.map((tier) => (
                  <tr key={tier.label} className="border-b border-[#E2E8F0]">
                    <th scope="row" className="py-4 text-left font-medium text-[1.0625rem] text-[#0F172A]">
                      {tier.label}
                    </th>
                    <td className="py-4 text-right font-display font-semibold text-[1.5rem] tracking-[-0.01em] text-[#0F172A]">
                      {usd.format(tier.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[0.9375rem] text-[#475569]">{price.larger}</p>
            <div className="mt-8 max-w-2xl space-y-4 text-[#475569] leading-relaxed">
              {price.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="text-[#334155]">{fillPrices(price.founding)}</p>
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
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#475569]">{fillPrices(price.excluded.body)}</p>
          </div>
        </DaySection>

        {/* Who does the work */}
        <DaySection field aria-labelledby="who-heading" className="py-16 sm:py-24 border-y border-[#E2E8F0]">
          <div className="max-w-3xl">
            <FoldRule />
            <Readout label className="mt-7">
              {who.eyebrow}
            </Readout>
            <h2 id="who-heading" className={`mt-3 ${H2}`}>
              {who.heading}
            </h2>
            <div className="mt-6 space-y-4 text-[#475569] text-lg leading-relaxed">
              {who.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <Readout className="mt-6">{who.readout}</Readout>
          </div>
        </DaySection>

        {/* FAQ */}
        <DaySection aria-labelledby="faq-heading" className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <Readout label>{faq.eyebrow}</Readout>
            <h2 id="faq-heading" className={`mt-3 ${H2}`}>
              {faq.heading}
            </h2>
            <div className="mt-8 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white">
              {faq.items.map(({ q, a }) => (
                <details key={q} className="group px-5 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-semibold text-[#0F172A] [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown className="w-4 h-4 shrink-0 text-[#475569] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 text-[15px] leading-relaxed text-[#334155]">{fillPrices(a)}</p>
                </details>
              ))}
            </div>
          </div>
        </DaySection>

        {/* Closing call to action */}
        <DaySection
          aria-labelledby="closing-heading"
          className="py-16 sm:py-24 border-t border-[#E2E8F0]"
          innerClassName="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <h2 id="closing-heading" className={`mb-3 ${H2}`}>
              {closing.heading}
            </h2>
            <p className="text-[#475569] leading-relaxed">{closing.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <Link
              href={closing.primary.href}
              className={`group inline-flex items-center justify-center gap-2 bg-[#1D4ED8] text-white font-semibold text-[15px] px-6 h-12 hover:bg-[#1E40AF] transition-colors ${FOCUS}`}
            >
              {closing.primary.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              href={closing.secondary.href}
              className="text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              {closing.secondary.label}
            </Link>
          </div>
        </DaySection>
      </main>
      <Footer />
    </>
  )
}
