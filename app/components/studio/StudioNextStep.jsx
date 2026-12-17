import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Readout from "@/app/components/brand/Readout"
import { LIBRARY_NEXT_STEP } from "@/lib/content/free-tools"
import { fill } from "@/lib/studio"

// The next step from a library page to the paid work (LIBRARY_NEXT_STEP in
// lib/content/free-tools.js). It renders only when the page's audience
// includes "business": households aren't clients, so a household-only page
// ends without a pitch. One block, after the article's own content and
// before its FAQs, related links and sources.
export default function StudioNextStep({ audience = [], className = "" }) {
  if (!audience?.includes("business")) return null
  const copy = LIBRARY_NEXT_STEP

  return (
    <aside aria-labelledby="studio-next-step" className={`mt-14 border-t-2 border-[#0F172A] pt-7 ${className}`}>
      <Readout label>{copy.eyebrow}</Readout>
      <h2
        id="studio-next-step"
        className="mt-2 font-display font-semibold text-[1.5rem] sm:text-[1.75rem] leading-tight tracking-[-0.02em] text-[#0F172A]"
      >
        {copy.heading}
      </h2>
      <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-[#475569]">{fill(copy.body)}</p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Link
          href={copy.primary.href}
          className="group inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#0F172A] text-white text-[15px] font-semibold hover:bg-[#1E293B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          {copy.primary.label}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </Link>
        <Link
          href={copy.secondary.href}
          className="inline-flex items-center justify-center h-11 px-5 border border-[#CBD5E1] text-[#0F172A] text-[15px] font-semibold hover:border-[#0F172A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          {copy.secondary.label}
        </Link>
      </div>
    </aside>
  )
}
