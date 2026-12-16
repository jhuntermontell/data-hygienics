import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import SchemaScript from "@/app/components/SchemaScript"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import Statement from "@/app/components/brand/Statement"
import NamedCard from "@/app/components/brand/NamedCard"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { libraryMetadata } from "@/app/components/libraryHelpers"
import ContactPaths from "@/app/components/studio/ContactPaths"
import { breadcrumbSchema } from "@/lib/schema"
import { WORK } from "@/lib/content/work"

// Work you can check: live sites, the free tools on this site, the apps in
// progress and an honest line about reviews. Copy lives in lib/content/work.js.
//
// Permission gate: a project built for someone else shows in production only
// once its entry has `approved: true`. With NEXT_PUBLIC_SHOW_DRAFTS=1 every
// entry shows, and unapproved ones carry the draft note, so the owner can
// preview them before asking. The studio's own entry (`own: true`) always
// shows, so the page is never empty. Reviews follow the same rule.

const SHOW_DRAFTS = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1"
const isApproved = (entry) => Boolean(entry.own || entry.approved)
const isShown = (entry) => isApproved(entry) || SHOW_DRAFTS

const H2 = "font-display font-semibold text-[1.875rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-balance"
const TEXT_LINK =
  "text-[15px] font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"

// One card reads as a single column; two or three share the row.
const PROJECT_GRID = {
  1: "max-w-2xl",
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
}

export const metadata = libraryMetadata({ title: WORK.metaTitle, description: WORK.metaDescription, path: "/work" })

function DraftNote({ className = "" }) {
  return (
    <Readout label className={`inline-block border border-dashed border-[#94A3B8] px-2.5 py-1 ${className}`}>
      {WORK.draftNote}
    </Readout>
  )
}

function ProjectLink({ link }) {
  if (/^https?:/.test(link.href)) {
    return (
      <a href={link.href} target="_blank" rel="noopener" className={`group inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
        {link.label}
        <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }
  return (
    <Link href={link.href} className={`group inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
      {link.label}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
    </Link>
  )
}

function ProjectCard({ project }) {
  const headingId = `project-${project.key}`
  return (
    <article aria-labelledby={headingId} className="flex flex-col border border-[#E2E8F0] bg-white p-6 sm:p-7">
      <FoldRule />
      <Readout label className="mt-5">
        {project.audience}
      </Readout>
      <h3 id={headingId} className="mt-2 font-display font-semibold text-[1.5rem] leading-tight tracking-[-0.01em] text-[#0F172A]">
        {project.name}
      </h3>
      <p className="mt-1 font-display font-medium text-[1.0625rem] text-[#0F766E]">{project.summary}</p>
      {isApproved(project) ? null : <DraftNote className="mt-4 self-start" />}
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#475569]">{project.body}</p>
      <Readout className="mt-5">
        <span className="sr-only">Built with </span>
        {project.stack.join(" · ")}
      </Readout>
      <div className="mt-auto pt-6">
        <ProjectLink link={project.link} />
      </div>
    </article>
  )
}

export default function WorkPage() {
  const { hero, projects, tools, apps, reviews, closing } = WORK
  const shownProjects = projects.items.filter(isShown)
  const shownReviews = reviews.items.filter(isShown)

  return (
    <>
      <SchemaScript
        schema={[
          breadcrumbSchema([
            { name: "Data Hygienics", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        ]}
      />
      <Navbar surface="night" />
      <main className="bg-white text-[#0F172A]">
        {/* Hero */}
        <NightSection aria-labelledby="work-title" className="pt-28 sm:pt-36 pb-16 sm:pb-24">
          <FoldRule tone="night" draw />
          <Readout tone="night" label className="mt-7">
            {hero.eyebrow}
          </Readout>
          <Statement id="work-title" className="mt-4 max-w-5xl">
            {hero.statement}
          </Statement>
          <p className="mt-7 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">{hero.lede}</p>
        </NightSection>

        {/* Live sites */}
        <DaySection field aria-labelledby="projects-heading" className="py-16 sm:py-24 border-b border-[#E2E8F0]">
          <FoldRule />
          <Readout label className="mt-7">
            {projects.eyebrow}
          </Readout>
          <h2 id="projects-heading" className={`mt-3 ${H2}`}>
            {projects.heading}
          </h2>
          <div className={`mt-10 grid gap-6 ${PROJECT_GRID[shownProjects.length] || PROJECT_GRID[3]}`}>
            {shownProjects.map((project) => (
              <ProjectCard key={project.key} project={project} />
            ))}
          </div>
        </DaySection>

        {/* The tools on this site */}
        <DaySection aria-labelledby="tools-heading" className="py-16 sm:py-24">
          <Readout label>{tools.eyebrow}</Readout>
          <h2 id="tools-heading" className={`mt-3 ${H2}`}>
            {tools.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-[#475569] text-lg leading-relaxed">{tools.body}</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {tools.items.map((tool) => (
              <NamedCard key={tool.name} tone="day" name={tool.name} imperative={tool.imperative} href={tool.href} />
            ))}
          </div>
        </DaySection>

        {/* Apps in progress, and the reviews that aren't here yet */}
        <DaySection
          field
          aria-label="In progress and still to come"
          className="py-16 sm:py-24 border-y border-[#E2E8F0]"
          innerClassName="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start"
        >
          <div className="max-w-2xl">
            <FoldRule />
            <h2 className={`mt-7 ${H2}`}>{apps.heading}</h2>
            <p className="mt-5 text-[#475569] text-lg leading-relaxed">{apps.body}</p>
          </div>
          <div className="max-w-2xl">
            <FoldRule />
            {shownReviews.length > 0 ? (
              <>
                <h2 className={`mt-7 ${H2}`}>{reviews.itemsHeading}</h2>
                <div className="mt-6 space-y-8">
                  {shownReviews.map((review) => (
                    <figure key={review.quote} className="m-0">
                      {isApproved(review) ? null : <DraftNote className="mb-3" />}
                      <blockquote className="border-l-[3px] border-[#0F8F83] pl-5">
                        <p className="font-display font-medium text-[1.25rem] leading-[1.4] tracking-[-0.01em] text-[#0F172A]">
                          &ldquo;{review.quote}&rdquo;
                        </p>
                      </blockquote>
                      <figcaption className="readout mt-3 pl-5 text-day-readout">
                        {[review.name, review.role, review.org].filter(Boolean).join(" · ")}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2 className={`mt-7 ${H2}`}>{reviews.heading}</h2>
                <p className="mt-5 text-[#475569] text-lg leading-relaxed">{reviews.body}</p>
              </>
            )}
            <Link href={reviews.link.href} className={`group mt-5 inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
              {reviews.link.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </DaySection>

        {/* The ask */}
        <NightSection aria-labelledby="closing-heading" className="py-16 sm:py-24">
          <div className="max-w-2xl">
            <FoldRule tone="night" />
            <h2 id="closing-heading" className={`mt-7 mb-3 ${H2}`}>
              {closing.heading}
            </h2>
            <p className="text-lg leading-relaxed text-night-ink-2">{closing.body}</p>
          </div>
          <ContactPaths tone="night" className="mt-10" formLabel={closing.form.label} />
        </NightSection>
      </main>
      <Footer />
    </>
  )
}
