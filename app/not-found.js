import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import FoldRule from "@/app/components/brand/FoldRule"
import Illustration from "@/app/components/brand/Illustration"
import NamedCard from "@/app/components/brand/NamedCard"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { NOT_FOUND } from "@/lib/content/not-found"

// The 404 page: any address the site doesn't have, and every notFound()
// call (an unknown guide, verdict, step and so on). Copy lives in
// lib/content/not-found.js. Next.js adds the noindex tag and the 404 status
// itself. It ships with every route, so it stays a Server Component with
// plain links: nothing interactive beyond the header every page already has.
// `robots` is set here so the root layout's "index, follow" doesn't sit
// beside Next's noindex in the same head.

export const metadata = {
  title: NOT_FOUND.metaTitle,
  description: NOT_FOUND.metaDescription,
  robots: { index: false, follow: true },
}

const H2 = "font-display font-semibold text-[1.5rem] sm:text-[1.875rem] leading-tight tracking-[-0.015em] text-[#0F172A] text-balance"
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"

export default function NotFound() {
  const { hero, places } = NOT_FOUND

  return (
    <>
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        <NightSection
          aria-labelledby="not-found-title"
          className="pt-28 sm:pt-32 pb-12 sm:pb-16"
          innerClassName="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] lg:gap-12 lg:items-center"
        >
          <div>
            <FoldRule tone="night" />
            <Readout tone="night" label className="mt-7">
              {hero.eyebrow}
            </Readout>
            <Statement id="not-found-title" className="mt-4 max-w-4xl">
              {hero.statement}
            </Statement>
            <p className="mt-6 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{hero.lede}</p>
            <div className="mt-9">
              <Link
                href={hero.home.href}
                className={`group inline-flex items-center justify-center gap-2 h-12 px-6 bg-white text-[#0F172A] text-[15px] font-semibold hover:bg-[#F1F5F9] transition-colors ${FOCUS}`}
              >
                {hero.home.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>
          {hero.illustration ? (
            <div className="hidden lg:block">
              <Illustration name={hero.illustration} sizes="16rem" />
            </div>
          ) : null}
        </NightSection>

        <DaySection aria-labelledby="not-found-places" className="py-12 sm:py-16">
          <h2 id="not-found-places" className={H2}>
            {places.heading}
          </h2>
          <ul className="mt-8 list-none m-0 p-0 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {places.items.map((place) => (
              <li key={place.href}>
                <NamedCard tone="day" name={place.name} imperative={place.imperative} href={place.href} />
              </li>
            ))}
          </ul>
        </DaySection>
      </main>
      <Footer />
    </>
  )
}
