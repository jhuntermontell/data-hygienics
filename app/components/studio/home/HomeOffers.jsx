import Link from "next/link"
import { ArrowRight } from "lucide-react"
import FoldRule from "@/app/components/brand/FoldRule"
import NamedCard from "@/app/components/brand/NamedCard"
import { DaySection } from "@/app/components/brand/Surface"
import { OFFERS } from "@/lib/content/studio"
import { ArrowLink, H2 } from "./HomeParts"

// 4. The two Tune-Ups as large cards under a line that says what a Tune-Up
// is, then the other offers as a row of smaller ones. Names, imperatives,
// audiences and links come from OFFERS (lib/content/studio.js); the price
// lines arrive already filled. Each Tune-Up card is one link: who it's for
// in plain text, then the starting price set large, since that is what a
// reader compares. The other offers state their price as a sentence.

// "Churches, ministries and small nonprofits" → "For churches, ministries…"
function forAudience(audience = "") {
  return audience ? `For ${audience.charAt(0).toLowerCase()}${audience.slice(1)}` : ""
}

function offerFor(key) {
  const offer = OFFERS[key]
  if (!offer) throw new Error(`HomeOffers: unknown offer "${key}"`)
  return offer
}

export default function HomeOffers({ offers }) {
  return (
    <DaySection aria-labelledby="offers-heading" className="py-16 sm:py-24">
      <h2 id="offers-heading" className={H2}>
        {offers.heading}
      </h2>
      {offers.lede ? <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{offers.lede}</p> : null}
      <ul className="mt-10 grid gap-6 md:grid-cols-2 list-none p-0 m-0">
        {offers.doors.map((door) => {
          const offer = offerFor(door.offer)
          return (
            <li key={door.offer} className="border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0F172A] motion-safe:transition-colors">
              <Link
                href={offer.path}
                className="group flex h-full flex-col p-6 sm:p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <FoldRule />
                <h3 className="mt-5 font-display font-semibold text-[1.625rem] sm:text-[1.875rem] leading-tight tracking-[-0.02em] text-[#0F172A]">
                  {offer.shortName}
                </h3>
                <p className="mt-1 font-display font-medium text-[1.0625rem] text-[#0F766E]">{offer.imperative}</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#475569]">{forAudience(offer.audience)}</p>
                <p className="mt-auto pt-8 font-display font-semibold text-[2rem] sm:text-[2.25rem] leading-none tracking-[-0.03em] text-[#0F172A]">
                  {door.price}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 decoration-[#BFDBFE] group-hover:decoration-[#1D4ED8]">
                  {offers.doorAction}
                  <ArrowRight className="w-4 h-4 motion-safe:transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <h3 className="mt-16 font-display font-semibold text-[1.5rem] sm:text-[1.75rem] leading-tight tracking-[-0.015em] text-[#0F172A]">
        {offers.subheading}
      </h3>
      <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 list-none p-0 m-0">
        {offers.after.map((item) => {
          const offer = offerFor(item.offer)
          return (
            <li key={item.offer}>
              <NamedCard
                tone="day"
                headingLevel={4}
                name={offer.name}
                imperative={offer.imperative}
                href={offer.path}
              >
                {item.price}
              </NamedCard>
            </li>
          )
        })}
      </ul>
      <ArrowLink href={offers.link.href} className="mt-12">
        {offers.link.label}
      </ArrowLink>
    </DaySection>
  )
}
