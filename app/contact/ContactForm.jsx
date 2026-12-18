"use client"

import { useId, useRef, useState } from "react"
import { Loader2 } from "lucide-react"

// The contact form. It posts JSON to Formspree with fetch: name, email and
// message, plus `topic` and `_subject` when the page was opened with a known
// ?topic= (app/contact/topics.js). The server page validates the topic and
// passes it in, so nothing from the URL reaches this component unchecked.

const FORMSPREE_URL = "https://formspree.io/f/mdkeovqy"
const EMPTY = { name: "", email: "", message: "" }

const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
const FIELD = `mt-2 block w-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 text-base text-[#0F172A] placeholder:text-[#94A3B8] hover:border-[#CBD5E1] focus:bg-white focus:border-[#1D4ED8] ${FOCUS_RING}`
const LABEL = "block font-display font-semibold text-[1.0625rem] text-[#0F172A]"

export default function ContactForm({ topic = null }) {
  const [formData, setFormData] = useState(EMPTY)
  const [status, setStatus] = useState("idle")
  const inFlight = useRef(false)
  const ids = { name: useId(), email: useId(), message: useId(), hint: useId() }

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (inFlight.current) return
    inFlight.current = true
    setStatus("sending")

    const body = topic ? { ...formData, topic: topic.field, _subject: topic.subject } : formData

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      })
      if (response.ok) {
        setStatus("sent")
        setFormData(EMPTY)
      } else {
        setStatus("failed")
      }
    } catch {
      setStatus("offline")
    } finally {
      inFlight.current = false
    }
  }

  const sending = status === "sending"

  return (
    <form onSubmit={handleSubmit} className="border border-[#E2E8F0] bg-white p-5 sm:p-7">
      {topic ? (
        <p className="mb-6 border-l-2 border-[#0F8F83] pl-3 text-[0.9375rem] leading-snug text-[#0F172A]">
          <span className="block sm:inline readout-label text-day-readout">About:</span>{" "}
          <span className="block sm:inline mt-1 sm:mt-0 font-semibold">{topic.label}</span>
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.name} className={LABEL}>
            What&apos;s your name?
          </label>
          <input
            id={ids.name}
            type="text"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={FIELD}
          />
        </div>
        <div>
          <label htmlFor={ids.email} className={LABEL}>
            What&apos;s your email address?
          </label>
          <input
            id={ids.email}
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
            className={FIELD}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={ids.message} className={LABEL}>
          What would you like to tell us?
        </label>
        {topic?.hint ? (
          <p id={ids.hint} className="mt-1 text-[0.9375rem] text-[#475569]">
            {topic.hint}
          </p>
        ) : null}
        <textarea
          id={ids.message}
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          aria-describedby={topic?.hint ? ids.hint : undefined}
          className={`${FIELD} resize-y`}
        />
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#1D4ED8] px-6 py-3 text-base font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-70 ${FOCUS_RING}`}
        >
          {sending ? (
            <>
              <Loader2 className="w-4 h-4 motion-safe:animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            "Send message"
          )}
        </button>

        <div aria-live="polite" className="text-[0.9375rem] leading-snug">
          {status === "sent" ? (
            <p className="font-medium text-[#0F766E]">
              Thanks, it&apos;s sent. We&apos;ll reply by the end of the next business day, to the email address you gave.
            </p>
          ) : null}
        </div>
      </div>

      {status === "failed" || status === "offline" ? (
        <p role="alert" className="mt-4 text-[0.9375rem] font-medium text-[#B91C1C]">
          {status === "failed"
            ? "Your message didn't send, but it's still here. Wait a minute and try again."
            : "We couldn't reach the form service. Check your internet connection and try again. Your message is still here."}
        </p>
      ) : null}

      <p className="mt-6 text-[0.875rem] leading-relaxed text-[#64748B]">
        Messages reach us through Formspree, the form service this site uses. Please leave out passwords, codes and
        account numbers. We never need them.
      </p>
    </form>
  )
}
