import Link from "next/link"
import { ArrowRight } from "lucide-react"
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
import { OFFERS } from "@/lib/content/studio"
import { FREE_TOOLS } from "@/lib/content/free-tools"

// The free tools hub (studio plan of Dec 15, 2026, section 3.7). The free
// tools first, as proof of work; then the library; then a quiet block for
// existing members; then one line to the Tune-Up. Copy lives in
// lib/content/free-tools.js.
//
// The member tools under /tools/* keep their own URLs and stay behind
// proxy.js. Their links here are plain links, so a signed-out visitor is sent
// to sign-in with ?next= set by proxy.js, and a member goes straight in.
// #clear-path is a stored URL (menu, footer, hubs, old /#start links).

export const metadata = libraryMetadata({
  title: FREE_TOOLS.metaTitle,
  description: FREE_TOOLS.metaDescription,
  path: FREE_TOOLS.path,
})

const H2 = "font-display font-semibold text-[1.875rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-balance"
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"
const TEXT_LINK =
  "text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"

function ArrowLink({ href, children, prefetch }) {
  return (
    <Link href={href} prefetch={prefetch} className={`group inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
      {children}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
    </Link>
  )
}

export default function ToolsPage() {
  const { hero, lead, tools, library, members, studio } = FREE_TOOLS
  const studioLinks = studio.offers.map((key) => OFFERS[key]).filter(Boolean)

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: "Free tools", path: FREE_TOOLS.path },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        {/* Hero */}
        <NightSection aria-labelledby="tools-title" className="pt-28 sm:pt-36 pb-16 sm:pb-24">
          <FoldRule tone="night" draw />
          <Readout tone="night" label className="mt-7">
            {hero.eyebrow}
          </Readout>
          <Statement id="tools-title" className="mt-4 max-w-5xl">
            {hero.statement}
          </Statement>
          <p className="mt-7 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{hero.lede}</p>
        </NightSection>

        {/* The lead tool: the Email Spoofing Check */}
        <DaySection className="py-16 sm:py-24">
          <Readout label>{lead.eyebrow}</Readout>
          <div className="mt-5 max-w-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
            <NamedCard tone="day" headingLevel={2} name={lead.name} imperative={lead.imperative} readout={lead.readout}>
              {lead.body}
            </NamedCard>
            <Link
              href={lead.cta.href}
              className={`group mt-7 inline-flex items-center justify-center gap-2 h-12 px-6 bg-[#1D4ED8] text-white text-[15px] font-semibold hover:bg-[#1E40AF] transition-colors ${FOCUS}`}
            >
              {lead.cta.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </DaySection>

        {/* The rest of the free tools, with the Clear Path anchor */}
        <DaySection field aria-labelledby="more-tools-heading" className="py-16 sm:py-24 border-y border-[#E2E8F0]">
          <FoldRule />
          <h2 id="more-tools-heading" className={`mt-7 ${H2}`}>
            {tools.heading}
          </h2>
          <ul className="mt-12 grid md:grid-cols-2 gap-x-10 gap-y-14 list-none p-0 m-0">
            {tools.items.map((tool) => (
              <li key={tool.key} id={tool.id} className={tool.id ? "scroll-mt-24" : undefined}>
                <NamedCard tone="day" name={tool.name} imperative={tool.imperative} readout={tool.readout}>
                  {tool.body}
                </NamedCard>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 list-none p-0 m-0">
                  {tool.links.map((link) => (
                    <li key={link.href}>
                      <ArrowLink href={link.href}>{link.label}</ArrowLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </DaySection>

        {/* The library */}
        <DaySection aria-labelledby="library-heading" className="py-16 sm:py-24">
          <FoldRule />
          <h2 id="library-heading" className={`mt-7 ${H2}`}>
            {library.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{library.intro}</p>
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 list-none p-0 m-0">
            {library.links.map((link) => (
              <li key={link.href}>
                <NamedCard tone="day" name={link.label} href={link.href}>
                  {link.description}
                </NamedCard>
              </li>
            ))}
          </ul>
        </DaySection>

        {/* Member tools: quiet, for existing accounts. No join call to action,
            no prices. Prefetch is off so a visitor's browser doesn't fetch
            protected pages it may never open. */}
        <DaySection field aria-labelledby="member-tools-heading" className="py-12 sm:py-16 border-y border-[#E2E8F0]">
          <h2 id="member-tools-heading" className="font-display font-semibold text-[1.375rem] leading-tight tracking-[-0.01em] text-[#0F172A]">
            {members.heading}
          </h2>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#475569]">{members.intro}</p>
          <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 list-none p-0 m-0">
            {members.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className={TEXT_LINK}>
                  {link.label}
                </Link>
                {link.description ? <p className="mt-1 text-sm leading-relaxed text-[#64748B]">{link.description}</p> : null}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-[#64748B]">
            {members.membership.text}{" "}
            <Link
              href={members.membership.link.href}
              prefetch={false}
              className="font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              {members.membership.link.label}
            </Link>
          </p>
        </DaySection>

        {/* The one studio line */}
        <DaySection aria-labelledby="studio-line-heading" className="py-12 sm:py-16">
          <h2 id="studio-line-heading" className="font-display font-semibold text-[1.375rem] sm:text-[1.5rem] leading-tight tracking-[-0.01em] text-[#0F172A]">
            {studio.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-[#475569] leading-relaxed">{studio.body}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 list-none p-0 m-0">
            {studioLinks.map((offer) => (
              <li key={offer.key}>
                <ArrowLink href={offer.path}>{offer.shortName}</ArrowLink>
              </li>
            ))}
          </ul>
        </DaySection>
      </main>
      <Footer />
    </>
  )
}
