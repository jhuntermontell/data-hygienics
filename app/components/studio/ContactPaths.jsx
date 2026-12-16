import Link from "next/link"
import { ArrowRight } from "lucide-react"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import { CONTACT, RESPONSE, STUDIO } from "@/lib/content/studio"
import { telHref } from "@/lib/studio"

// The three ways to reach Hunter, side by side: the intake form, a number to
// call or text, and plain email. The phone path stays hidden while
// CONTACT.phone is null (lib/content/studio.js), so the row shows two paths
// until the number exists. Under the paths, the one response promise the site
// makes, and with `showCapacity` the capacity line (STUDIO.capacity) beside
// it. Works on day and night surfaces.
//
//   <ContactPaths formHref="/start-a-project?for=ministry" showCapacity />

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83]"

const TONES = {
  day: {
    button: "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]",
    link: "text-[#1D4ED8] decoration-[#1D4ED8]/40 hover:decoration-[#1D4ED8]",
  },
  night: {
    button: "bg-white text-[#0F172A] hover:bg-[#F1F5F9]",
    link: "text-white decoration-night-line-2 hover:decoration-white",
  },
}

export default function ContactPaths({
  tone = "day",
  formHref = CONTACT.formPath,
  formLabel = "Book a free call",
  showResponse = true,
  showCapacity = false,
  className = "",
}) {
  const t = TONES[tone] || TONES.day
  const big = `font-display font-semibold text-[1.25rem] sm:text-[1.375rem] leading-tight tracking-[-0.01em] underline underline-offset-[6px] decoration-1 break-words rounded-sm ${FOCUS} ${t.link}`

  const paths = [
    {
      key: "form",
      lead: "Two-minute form, then pick a time",
      action: (
        <Link
          href={formHref}
          className={`group inline-flex items-center justify-center gap-2 h-12 px-6 text-[15px] font-semibold transition-colors ${FOCUS} ${t.button}`}
        >
          {formLabel}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </Link>
      ),
    },
    CONTACT.phone
      ? {
          key: "phone",
          lead: "Prefer to talk?",
          action: (
            <a href={telHref(CONTACT.phone)} className={big}>
              Call or text {CONTACT.phone}
            </a>
          ),
        }
      : null,
    {
      key: "email",
      lead: "Or email",
      action: (
        <a href={`mailto:${CONTACT.email}`} className={big}>
          {CONTACT.email}
        </a>
      ),
    },
  ].filter(Boolean)

  return (
    <div className={className}>
      <ul className={`list-none m-0 p-0 grid gap-x-8 gap-y-10 ${paths.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 max-w-4xl"}`}>
        {paths.map((path) => (
          <li key={path.key} className="min-w-0">
            <FoldRule tone={tone} />
            <Readout tone={tone} label className="mt-4 mb-3">
              {path.lead}
            </Readout>
            {path.action}
          </li>
        ))}
      </ul>
      {showResponse ? (
        <Readout tone={tone} className="mt-8">
          {showCapacity ? `${RESPONSE.readout} · ${STUDIO.capacity}` : RESPONSE.readout}
        </Readout>
      ) : null}
    </div>
  )
}
