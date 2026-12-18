import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Readout from "@/app/components/brand/Readout"

// Shared pieces for the homepage sections (app/page.js), matching
// app/components/studio/TuneUpPage.jsx: the section heading style, the focus
// ring, the text link with an arrow, and the draft note for content that
// waits on the owner.

export const H2 = "font-display font-semibold text-[1.875rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-balance"
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"
// A night hero with an illustration: one column until xl, then the copy and a
// 24rem picture. Shared with the Tune-Up pages so the three heroes match.
export const HERO_GRID = "xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] xl:gap-10 xl:items-center"

// Local review (NEXT_PUBLIC_SHOW_DRAFTS=1) shows content that production
// holds back: unconfirmed facts and unapproved client projects. Same
// convention and note style as /about and /work.
export const SHOW_DRAFTS = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1"

export function DraftNote({ className = "", children }) {
  return (
    <Readout label className={`inline-block border border-dashed border-[#94A3B8] px-2.5 py-1 ${className}`}>
      {children}
    </Readout>
  )
}

const LINK_TONES = {
  day: "text-[#1D4ED8] hover:text-[#1E40AF] focus-visible:outline-[#1D4ED8]",
  night: "text-white decoration-night-line-2 hover:decoration-white focus-visible:outline-[#0F8F83]",
}

// A text link that ends in an arrow, in its own paragraph so margins apply.
export function ArrowLink({ href, tone = "day", className = "", children }) {
  return (
    <p className={className}>
      <Link
        href={href}
        className={`group inline-flex items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${LINK_TONES[tone] || LINK_TONES.day}`}
      >
        {children}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
      </Link>
    </p>
  )
}
