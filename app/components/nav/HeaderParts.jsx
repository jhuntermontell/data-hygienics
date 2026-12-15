"use client"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { NAV } from "@/lib/site"

// The Start a project door: the one outlined action in the header and the
// menu sheet, on every page, signed in or not. It always reads NAV.project
// and takes no label (Overlay.jsx still passes the old Threat Check label,
// which is ignored). The arrow shows from 640px; from 360px to 639px only the
// label fits beside the wordmark; below 360px only the arrow shows and the
// label stays for screen readers.
export function DoorLink({ tone = "day", onClick, current = false }) {
  const colors =
    tone === "night"
      ? "border-white text-white hover:bg-night-raised"
      : "border-[#0F172A] text-[#0F172A] hover:bg-[#F8FAFC]"
  return (
    <Link
      href={NAV.project.href}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
      className={`group inline-flex items-center gap-2 h-10 px-2.5 sm:px-4 border text-[0.8125rem] sm:text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83] ${colors}`}
    >
      <span className="max-[359px]:sr-only">{NAV.project.label}</span>
      <ArrowRight
        aria-hidden="true"
        className="hidden max-[359px]:block sm:block w-4 h-4 shrink-0 text-[#0F8F83] group-hover:translate-x-0.5 transition-transform"
      />
    </Link>
  )
}

// A 40px square icon button with a 1px border; pairs sit flush together.
export function SquareButton({ tone = "day", label, onClick, expanded, controls, buttonRef, className = "", children }) {
  const colors =
    tone === "night"
      ? "border-night-line-2 text-white hover:bg-night-raised"
      : "border-[#E2E8F0] text-[#0F172A] hover:bg-[#F8FAFC]"
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-haspopup="dialog"
      className={`w-10 h-10 grid place-items-center border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8F83] ${colors} ${className}`}
    >
      {children}
    </button>
  )
}
