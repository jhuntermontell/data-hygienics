import NamedCard from "@/app/components/brand/NamedCard"
import { DaySection } from "@/app/components/brand/Surface"
import { OFFERS } from "@/lib/content/studio"
import { ArrowLink, H2 } from "./HomeParts"

// 3. The two Tune-Ups as large cards under a line that says what a Tune-Up
// is, then the other offers as a row of smaller ones. Names, imperatives,
// audiences and links come from OFFERS (lib/content/studio.js); the price
// lines arrive already filled.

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
            <li key={door.offer} className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
              <NamedCard
                tone="day"
                name={offer.shortName}
                imperative={offer.imperative}
                href={offer.path}
                readout={`${door.price} · ${offer.audience}`}
              />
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
                readout={item.price}
              />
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
