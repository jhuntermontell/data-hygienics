"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ArrowRight, Loader2 } from "lucide-react"
import { CONTACT } from "@/lib/content/studio"
import { URGENT } from "@/lib/content/urgent"
import { URGENT_QUESTIONS } from "@/lib/intake/fields"
import { HONEYPOT_FIELD } from "@/lib/intake/validate"
import { currentRef } from "@/app/components/RefCapture"

// The short form at the end of /urgent (studio plan section 6, block 7):
// name, email or phone, and one line about what happened. It posts to
// app/api/inquiries with kind "urgent", and Hunter's notification subject
// starts "URGENT ROUTE". The server does the checking; errors come back by
// field and show beside it. If the send fails, the answers stay and Hunter's
// plain email address shows. No analytics event: page views are enough.

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
const INPUT =
  "mt-2 block w-full min-h-12 border bg-white px-3.5 py-3 text-base text-[#0F172A] focus:outline-2 focus:outline-offset-1 focus:outline-[#1D4ED8]"
const FIELDS = ["name", "contact", "what_happened"]
const AUTOCOMPLETE = { name: "name", contact: "email", what_happened: "off" }
const SEND_TIMEOUT_MS = 40000

export default function UrgentForm() {
  const [values, setValues] = useState({ name: "", contact: "", what_happened: "" })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sending | sent | failed
  const [failure, setFailure] = useState(null)
  const [trap, setTrap] = useState("")
  const openedAt = useRef(null)
  const inFlight = useRef(false)
  const formRef = useRef(null)
  const doneRef = useRef(null)
  const failRef = useRef(null)
  const pendingFocus = useRef(null)
  const base = useId()

  useEffect(() => {
    openedAt.current = performance.now()
  }, [])

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus()
    if (status === "failed") failRef.current?.focus()
  }, [status])

  useEffect(() => {
    const field = pendingFocus.current
    pendingFocus.current = null
    if (field) formRef.current?.querySelector(`[name="${field}"]`)?.focus()
  }, [errors])

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!(field in current)) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  async function onSubmit(event) {
    event.preventDefault()
    if (inFlight.current || status === "sent") return
    inFlight.current = true
    setStatus("sending")
    setFailure(null)

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS)
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "urgent",
          ...values,
          // The first-touch link tag (app/components/RefCapture.jsx), if any; the
          // server checks its shape again before storing it.
          ref: currentRef() || undefined,
          [HONEYPOT_FIELD]: trap,
          elapsed_ms: openedAt.current === null ? undefined : Math.round(performance.now() - openedAt.current),
        }),
        signal: controller.signal,
      })
      const data = await response.json().catch(() => null)
      if (response.ok && data?.ok) {
        setStatus("sent")
        return
      }
      if (response.status === 400 && data?.fields && Object.keys(data.fields).length) {
        pendingFocus.current = FIELDS.find((field) => data.fields[field]) || null
        setErrors(data.fields)
        setStatus("idle")
        return
      }
      setFailure(data?.error === "rate_limited" ? data.message : null)
      setStatus("failed")
    } catch {
      setFailure(null)
      setStatus("failed")
    } finally {
      clearTimeout(timer)
      inFlight.current = false
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="border border-[#0F766E] bg-white p-5 sm:p-6 focus:outline-none">
        <p className="font-display font-semibold text-[1.25rem] text-[#0F172A]">{URGENT.tellHunter.sentHeading}</p>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-[#334155]">{URGENT.tellHunter.sentBody}</p>
      </div>
    )
  }

  const sending = status === "sending"

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative border border-[#E2E8F0] bg-white p-5 sm:p-7">
      <div className="space-y-6">
        {FIELDS.map((field) => {
          const question = URGENT_QUESTIONS[field]
          const inputId = `${base}-${field}`
          const hintId = `${inputId}-hint`
          const errorId = `${inputId}-error`
          const error = errors[field]
          const describedBy = [question.hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined
          return (
            <div key={field}>
              <label htmlFor={inputId} className="block font-display font-semibold text-[1.125rem] leading-snug text-[#0F172A]">
                {question.label}
                <span className="ml-2 align-middle readout-label text-day-readout whitespace-nowrap">
                  {question.required ? "Required" : "Optional"}
                </span>
              </label>
              {question.hint ? (
                <p id={hintId} className="mt-1 text-[0.9375rem] text-[#475569]">
                  {question.hint}
                </p>
              ) : null}
              <input
                id={inputId}
                name={field}
                type="text"
                value={values[field]}
                onChange={(event) => update(field, event.target.value)}
                maxLength={question.max}
                autoComplete={AUTOCOMPLETE[field]}
                autoCapitalize={field === "contact" ? "none" : undefined}
                spellCheck={field === "contact" ? false : undefined}
                aria-required="true"
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy}
                className={`${INPUT} ${error ? "border-[#B91C1C]" : "border-[#CBD5E1]"}`}
              />
              {error ? (
                <p id={errorId} className="mt-2 text-[0.9375rem] font-medium text-[#B91C1C]">
                  {error}
                </p>
              ) : null}
            </div>
          )
        })}
      </div>

      {/* A field people never see. A bot that fills it in gets a polite answer and nothing is sent. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${base}-trap`}>Leave this field empty</label>
        <input
          id={`${base}-trap`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      {status === "failed" ? (
        <div ref={failRef} tabIndex={-1} role="alert" className="mt-6 border border-[#B91C1C] bg-[#FEF2F2] p-4 focus:outline-none">
          <p className="font-semibold text-[#7F1D1D]">Your message didn&apos;t reach Hunter</p>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-[#334155]">
            {failure ? `${failure} ` : null}
            What you typed is still here. Try again in a minute, or email Hunter yourself at:
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className={`mt-1 inline-block font-display font-semibold text-[1.125rem] text-[#1D4ED8] underline underline-offset-4 break-words ${FOCUS}`}
          >
            {CONTACT.email}
          </a>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className={`group mt-7 inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-12 px-6 bg-[#1D4ED8] text-base font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-70 ${FOCUS}`}
      >
        {sending ? (
          <>
            <Loader2 className="w-4 h-4 motion-safe:animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          <>
            {URGENT.tellHunter.button}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="mt-4 text-[0.875rem] text-[#64748B]">{URGENT.passwordLine} Don&apos;t include one here either.</p>
      <p role="status" className="sr-only">
        {sending ? "Sending to Hunter." : ""}
      </p>
    </form>
  )
}
