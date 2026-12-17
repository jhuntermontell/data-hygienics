"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import FoldRule from "@/app/components/brand/FoldRule"
import Readout from "@/app/components/brand/Readout"
import { NightSection, DaySection } from "@/app/components/brand/Surface"
import { EVENTS, track } from "@/lib/analytics"
import { ACCESS_RULES, RESPONSE } from "@/lib/content/studio"
import { CAL_ORIGIN, HANDOFF_KEY, NEEDS, bookingFor, needsPhrase } from "@/lib/intake/fields"

// The thank-you page body (studio plan 3.5 and 5.3). It restates what the
// visitor chose, offers the Cal.com calendar prefilled with their name and
// email, and always keeps the plain promise: do nothing and we reply by the
// end of the next business day.
//
// The form leaves { firstName, name, email, needs } in
// sessionStorage (HANDOFF_KEY). This page reads it once and removes it, so
// nothing personal ever sits in this site's URL. Name and email reach the
// calendar through the embed's config in JS (Cal.com puts them in its own
// iframe's address, on cal.com). A reload shows the general version.
//
// `cal` is { 20, 45 }: NEXT_PUBLIC_CAL_LINK_20 and _45 parsed by
// parseCalLink() on the server. With neither set, or when the embed fails
// to load, the page shows the plain promise alone.
//
// Analytics: call_booked, { length: "20" | "45" }, when the embed reports a
// booking. Nothing else from the booking is sent.

const EMBED_SCRIPT = "https://app.cal.com/embed/embed.js"
const SLOW_MS = 20000

// ── The hand-off ─────────────────────────────────────────────────────────
// Read through useSyncExternalStore so the static HTML renders the general
// version and the browser swaps in the visitor's answers without a
// hydration mismatch. The value is cached here once read, because the
// storage item is removed on that first read.
let handoffCache = null
const KNOWN_NEEDS = new Set(NEEDS.map((need) => need.value))

function text(value, max) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : null
}

function readHandoff() {
  try {
    const raw = window.sessionStorage.getItem(HANDOFF_KEY)
    if (raw !== null) {
      window.sessionStorage.removeItem(HANDOFF_KEY)
      const value = JSON.parse(raw)
      handoffCache = {
        firstName: text(value?.firstName, 40),
        name: text(value?.name, 120),
        email: text(value?.email, 254),
        needs: Array.isArray(value?.needs) ? value.needs.filter((need) => KNOWN_NEEDS.has(need)) : [],
      }
    }
  } catch {
    // Storage blocked or the value unreadable: the general version.
  }
  return handoffCache
}

const noSubscribe = () => () => {}
const serverHandoff = () => null
const onClient = () => true
const onServer = () => false

// ── The Cal.com embed ────────────────────────────────────────────────────
// Cal.com's own loader, written out so the script tag can report a failure
// to load. The first call adds the script; every call before it loads is
// queued for it. Listeners are added once per page load and forward to
// whichever Booking is on screen, so returning to this page never counts a
// booking twice.
let calInitialised = false
let calListening = false
let activeEmbed = null

function getCal() {
  const w = window
  if (w.Cal) return w.Cal
  const queue = (api, args) => api.q.push(args)
  const Cal = function (...args) {
    const cal = w.Cal
    if (!cal.loaded) {
      cal.ns = {}
      cal.q = cal.q || []
      const script = document.createElement("script")
      script.src = EMBED_SCRIPT
      script.async = true
      script.onerror = () => activeEmbed?.failed()
      document.head.appendChild(script)
      cal.loaded = true
    }
    if (args[0] === "init") {
      const api = function (...apiArgs) {
        queue(api, apiArgs)
      }
      const namespace = args[1]
      api.q = api.q || []
      if (typeof namespace === "string") {
        cal.ns[namespace] = cal.ns[namespace] || api
        queue(cal.ns[namespace], args)
        queue(cal, ["initNamespace", namespace])
      } else {
        queue(cal, args)
      }
      return
    }
    queue(cal, args)
  }
  w.Cal = Cal
  return Cal
}

export default function Booking({ cal }) {
  const handoff = useSyncExternalStore(noSubscribe, readHandoff, serverHandoff)
  // False while hydrating the static HTML, so the calendar starts once, with
  // the visitor's details, instead of once without them and again with.
  const hydrated = useSyncExternalStore(noSubscribe, onClient, onServer)
  const booking = bookingFor(handoff?.needs || [], cal)
  const [calState, setCalState] = useState("loading") // loading | slow | ready | failed
  const host = useRef(null)
  const booked = useRef(false)

  const calendarOn = Boolean(booking) && calState !== "failed"
  const calLink = booking?.calLink || null
  const length = booking?.length || null
  const name = handoff?.name || null
  const email = handoff?.email || null
  const notes = handoff?.needs?.length
    ? NEEDS.filter((need) => handoff.needs.includes(need.value))
        .map((need) => need.label)
        .join("; ")
    : null

  useEffect(() => {
    if (!hydrated || !calLink || !host.current) return
    // A fresh element per run, so a re-run never stacks two calendars.
    const target = document.createElement("div")
    target.className = "w-full"
    host.current.appendChild(target)

    const embed = {
      ready: () => setCalState("ready"),
      failed: () => setCalState((state) => (state === "ready" ? state : "failed")),
      booked: () => {
        if (booked.current) return
        booked.current = true
        track(EVENTS.callBooked, { length })
      },
    }
    activeEmbed = embed

    const Cal = getCal()
    if (!calInitialised) {
      Cal("init", { origin: CAL_ORIGIN })
      calInitialised = true
    }
    if (!calListening) {
      calListening = true
      // bookingSuccessfulV2 replaces bookingSuccessful; both are heard, and
      // booked() counts one booking once.
      Cal("on", { action: "bookingSuccessfulV2", callback: () => activeEmbed?.booked() })
      Cal("on", { action: "bookingSuccessful", callback: () => activeEmbed?.booked() })
      Cal("on", { action: "linkReady", callback: () => activeEmbed?.ready() })
      Cal("on", { action: "linkFailed", callback: () => activeEmbed?.failed() })
    }
    const config = { layout: "month_view" }
    if (name) config.name = name
    if (email) config.email = email
    if (notes) config.notes = notes
    Cal("inline", { elementOrSelector: target, calLink, config })
    Cal("ui", { theme: "light", hideEventTypeDetails: false, layout: "month_view" })

    const slow = setTimeout(() => setCalState((state) => (state === "loading" ? "slow" : state)), SLOW_MS)
    return () => {
      clearTimeout(slow)
      if (activeEmbed === embed) activeEmbed = null
      target.remove()
    }
  }, [hydrated, calLink, length, name, email, notes])

  const first = handoff?.firstName
  const thanks = first ? `Thanks, ${first}.` : "Thanks."
  const heading = calendarOn ? `${thanks} Pick a time that suits you` : `${thanks} We've got your message`
  const needs = handoff?.needs?.length ? needsPhrase(handoff.needs) : null
  const notSure = handoff?.needs?.includes("not_sure")

  return (
    <>
      <NightSection aria-labelledby="thanks-title" className="pt-28 sm:pt-32 pb-12 sm:pb-16">
        <FoldRule tone="night" draw />
        {/* Only beside the calendar heading, which doesn't say the message
            arrived; the other heading ("We've got your message") does. */}
        {calendarOn ? (
          <Readout tone="night" label className="mt-7">
            Message sent
          </Readout>
        ) : null}
        <h1
          id="thanks-title"
          className={`${calendarOn ? "mt-4" : "mt-7"} max-w-4xl font-display font-semibold text-[2.25rem] sm:text-[3.25rem] leading-[1.04] tracking-[-0.03em] text-balance`}
        >
          {heading}
        </h1>
        {needs ? (
          <p className="mt-6 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-night-ink-2">
            You asked for help with {needs}.
          </p>
        ) : null}
        {notSure ? (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-night-ink-2">
            That&apos;s fine. We&apos;ll use the call to work out what&apos;s going on, and we won&apos;t try to sell you
            anything.
          </p>
        ) : null}
        {!calendarOn ? (
          <p className="mt-6 max-w-2xl text-lg sm:text-[1.1875rem] leading-relaxed text-white">
            We&apos;ll reply {RESPONSE.phrase}.
          </p>
        ) : null}
      </NightSection>

      <DaySection aria-label={calendarOn ? "Pick a time" : "What happens next"} className="py-12 sm:py-16">
        {booking ? (
          <div hidden={!calendarOn}>
            <Readout label>
              Free {length === "45" ? "45-minute project call" : "20-minute call"} · Nothing to prepare
            </Readout>
            <div
              aria-busy={calState === "loading" || calState === "slow"}
              className={`mt-5 w-full overflow-auto border border-[#E2E8F0] bg-white ${calState === "ready" ? "" : "min-h-[40rem]"}`}
            >
              {calState === "loading" || calState === "slow" ? (
                <p className="p-6 text-[0.9375rem] text-[#475569]">
                  {calState === "slow"
                    ? `The calendar is taking a while to load. You don't need it, though. We'll reply ${RESPONSE.phrase} either way.`
                    : "Loading the calendar"}
                </p>
              ) : null}
              {/* Cal.com's iframe goes in here. React never renders into it. */}
              <div ref={host} />
            </div>
          </div>
        ) : null}

        <div className={`max-w-2xl ${calendarOn ? "mt-10" : ""}`}>
          {calendarOn ? (
            <p className="text-[1.0625rem] leading-relaxed text-[#334155]">
              Would you rather we call or email? Then skip the calendar. We&apos;ll reply {RESPONSE.phrase}.
            </p>
          ) : (
            <p className="text-[1.0625rem] leading-relaxed text-[#334155]">
              There&apos;s nothing else you need to do. Watch for our reply, and check your spam folder if it hasn&apos;t
              shown up by then.
            </p>
          )}
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-[#475569]">{ACCESS_RULES.passwordLine}</p>
        </div>
      </DaySection>
    </>
  )
}
