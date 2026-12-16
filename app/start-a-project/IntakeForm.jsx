"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, Copy, Loader2 } from "lucide-react"
import { currentRef } from "@/app/components/RefCapture"
import { EVENTS, track } from "@/lib/analytics"
import { CONTACT } from "@/lib/content/studio"
import { HANDOFF_KEY, NEEDS, QUESTIONS, STEPS, answerLines, cleanRef, showsBudget } from "@/lib/intake/fields"
import { HONEYPOT_FIELD, firstName, stepWithError, validateStep } from "@/lib/intake/validate"

// The studio intake: three short steps, answers kept in this component until
// the final send (studio plan 5.1). Every choice in steps 1 and 2 is a large
// button-sized box holding a real checkbox or radio, so the form works with
// the keyboard alone and with a screen reader; never a dropdown. "Required"
// and "Optional" are written in words. Back never clears an answer.
//
// Choosing "Something is wrong right now" goes to /urgent at once.
//
// On success the form leaves the visitor's name, email and needs in
// sessionStorage for the thank-you page (which reads them once and removes
// them) and goes to /start-a-project/thanks. Nothing personal goes in a URL.
// If the send fails, the answers stay on screen with Hunter's plain email
// address and a way to copy them.
//
// The send also carries the link tag the visitor arrived with (?ref=, kept
// by app/components/RefCapture.jsx), checked again on the server. It is
// never shown on the page or in the copied answers.
//
// Analytics (lib/analytics.js), buckets only: intake_started on the
// visitor's first answer in step 1, { source }; intake_submitted when the
// API says yes, { org_type, logins_band, need, not_sure }.

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
const INPUT =
  "mt-2 block w-full min-h-12 border bg-white px-3.5 py-3 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-2 focus:outline-offset-1 focus:outline-[#1D4ED8]"
const SEND_TIMEOUT_MS = 40000

const URGENT = NEEDS.find((need) => need.value === "urgent")

function initialAnswers(preset) {
  return {
    needs: Array.isArray(preset?.needs) ? [...preset.needs] : [],
    org_type: preset?.org_type || "",
    logins_band: "",
    email_host: "",
    sensitive_data: "",
    timeline: "",
    budget_band: "",
    approvers: "",
    name: "",
    org_name: "",
    email: "",
    domain: "",
    phone: "",
    reach_by: "",
    heard_from: "",
    notes: "",
  }
}

function without(object, key) {
  if (!(key in object)) return object
  const next = { ...object }
  delete next[key]
  return next
}

// The answers that would be sent: the budget only where it's asked.
function submittedAnswers(answers) {
  return showsBudget(answers) ? answers : { ...answers, budget_band: "" }
}

function answersAsText(answers) {
  return answerLines(submittedAnswers(answers))
    .map(([question, answer]) => `${question}\n${answer}`)
    .join("\n\n")
}

export default function IntakeForm({ preset }) {
  const router = useRouter()
  const source = preset?.source || "direct"
  const [answers, setAnswers] = useState(() => initialAnswers(preset))
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sending | sent | failed
  const [failure, setFailure] = useState(null)
  const [copied, setCopied] = useState(false)
  const [trap, setTrap] = useState("")
  const openedAt = useRef(null)
  const started = useRef(false)
  const inFlight = useRef(false)
  const stepHeading = useRef(null)
  const failureBox = useRef(null)
  const formRef = useRef(null)
  const pendingFocus = useRef(null)
  const trapId = useId()

  useEffect(() => {
    openedAt.current = performance.now()
  }, [])

  // After a step change or a failed check, move keyboard focus: to the first
  // field with an error, or else to the new step's heading.
  useEffect(() => {
    const target = pendingFocus.current
    pendingFocus.current = null
    if (!target) return
    if (target === "heading") {
      stepHeading.current?.scrollIntoView?.({ block: "start" })
      stepHeading.current?.focus({ preventScroll: true })
      return
    }
    const field = formRef.current?.querySelector(`[data-field="${target}"]`)
    field?.scrollIntoView?.({ block: "center" })
    field?.querySelector("input, textarea")?.focus({ preventScroll: true })
  }, [step, errors])

  useEffect(() => {
    if (status === "failed") failureBox.current?.focus()
  }, [status])

  function markStarted() {
    if (started.current) return
    started.current = true
    track(EVENTS.intakeStarted, { source })
  }

  function clearError(field) {
    setErrors((current) => without(current, field))
  }

  function toggleNeed(value) {
    if (step === 1) markStarted()
    setAnswers((current) => ({
      ...current,
      needs: current.needs.includes(value) ? current.needs.filter((need) => need !== value) : [...current.needs, value],
    }))
    clearError("needs")
  }

  function setField(field, value) {
    if (QUESTIONS[field]?.step === 1) markStarted()
    setAnswers((current) => ({ ...current, [field]: value }))
    clearError(field)
    if (field === "reach_by" || field === "phone") clearError("phone")
  }

  function goTo(next, focusTarget = "heading") {
    pendingFocus.current = focusTarget
    setStep(next)
  }

  function onBack() {
    setErrors({})
    goTo(Math.max(1, step - 1))
  }

  function onSubmit(event) {
    event.preventDefault()
    if (status === "sending" || status === "sent") return
    const stepErrors = validateStep(answers, step)
    const firstBad = STEPS[step - 1].fields.find((field) => stepErrors[field])
    if (firstBad) {
      pendingFocus.current = firstBad
      setErrors(stepErrors)
      return
    }
    setErrors({})
    if (step < STEPS.length) {
      goTo(step + 1)
      return
    }
    send()
  }

  async function send() {
    if (inFlight.current) return
    inFlight.current = true
    setStatus("sending")
    setFailure(null)
    setCopied(false)

    const ref = cleanRef(currentRef())
    const payload = {
      kind: "project",
      source,
      ...(ref ? { ref } : {}),
      ...submittedAnswers(answers),
      [HONEYPOT_FIELD]: trap,
      elapsed_ms: openedAt.current === null ? undefined : Math.round(performance.now() - openedAt.current),
    }
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS)
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      const data = await response.json().catch(() => null)

      if (response.ok && data?.ok) {
        try {
          sessionStorage.setItem(
            HANDOFF_KEY,
            JSON.stringify({
              firstName: firstName(answers.name),
              name: answers.name.trim(),
              email: answers.email.trim(),
              needs: answers.needs,
            })
          )
        } catch {
          // Storage blocked: the thank-you page shows its general version.
        }
        track(EVENTS.intakeSubmitted, {
          org_type: answers.org_type,
          logins_band: answers.logins_band,
          need: answers.needs[0] || "none",
          not_sure: answers.needs.includes("not_sure"),
        })
        setStatus("sent")
        router.push("/start-a-project/thanks")
        return
      }

      if (response.status === 400 && data?.fields && Object.keys(data.fields).length) {
        const back = stepWithError(data.fields) || step
        const firstBad = STEPS[back - 1].fields.find((field) => data.fields[field])
        pendingFocus.current = firstBad || "heading"
        setErrors(data.fields)
        setStep(back)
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

  async function copyAnswers() {
    try {
      await navigator.clipboard.writeText(answersAsText(answers))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const current = STEPS[step - 1]
  const sending = status === "sending" || status === "sent"
  const budgetShown = showsBudget(answers)

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="min-w-0">
      {/* Progress */}
      <div aria-hidden="true" className="grid grid-cols-3 gap-1.5">
        {STEPS.map((s) => (
          <span key={s.number} className={`h-1 ${s.number <= step ? "bg-[#1D4ED8]" : "bg-[#E2E8F0]"}`} />
        ))}
      </div>
      <h2
        ref={stepHeading}
        tabIndex={-1}
        className="mt-5 scroll-mt-24 font-display font-semibold text-[1.5rem] sm:text-[1.75rem] leading-tight tracking-[-0.01em] text-[#0F172A] focus:outline-none"
      >
        {current.label}
      </h2>

      <div className="mt-8 space-y-10">
        {step === 1 ? (
          <>
            <ChoiceGroup
              field="needs"
              type="checkbox"
              value={answers.needs}
              error={errors.needs}
              onToggle={toggleNeed}
              choices={NEEDS.filter((need) => need.value !== "urgent")}
              extra={
                <Link
                  href={URGENT.routesTo}
                  className={`group flex items-center justify-between gap-3 min-h-12 px-4 py-3 border border-[#CBD5E1] bg-white text-left text-[1rem] leading-snug text-[#0F172A] hover:border-[#1D4ED8] sm:col-span-2 ${FOCUS}`}
                >
                  <span>{URGENT.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#1D4ED8] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              }
            />
            <ChoiceGroup field="org_type" type="radio" value={answers.org_type} error={errors.org_type} onPick={setField} />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <ChoiceGroup field="logins_band" type="radio" value={answers.logins_band} error={errors.logins_band} onPick={setField} />
            <ChoiceGroup field="email_host" type="radio" value={answers.email_host} error={errors.email_host} onPick={setField} />
            <ChoiceGroup field="sensitive_data" type="radio" value={answers.sensitive_data} error={errors.sensitive_data} onPick={setField} />
            <ChoiceGroup field="timeline" type="radio" value={answers.timeline} error={errors.timeline} onPick={setField} />
            {budgetShown ? (
              <ChoiceGroup field="budget_band" type="radio" value={answers.budget_band} error={errors.budget_band} onPick={setField} />
            ) : null}
            <ChoiceGroup field="approvers" type="radio" value={answers.approvers} error={errors.approvers} onPick={setField} />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <TextField field="name" value={answers.name} error={errors.name} onChange={setField} autoComplete="name" />
            <TextField field="org_name" value={answers.org_name} error={errors.org_name} onChange={setField} autoComplete="organization" />
            <TextField
              field="email"
              type="email"
              inputMode="email"
              value={answers.email}
              error={errors.email}
              onChange={setField}
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
            />
            <TextField
              field="domain"
              inputMode="url"
              value={answers.domain}
              error={errors.domain}
              onChange={setField}
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
            />
            <TextField field="phone" type="tel" inputMode="tel" value={answers.phone} error={errors.phone} onChange={setField} autoComplete="tel" />
            <ChoiceGroup field="reach_by" type="radio" value={answers.reach_by} error={errors.reach_by} onPick={setField} />
            <ChoiceGroup field="heard_from" type="radio" value={answers.heard_from} error={errors.heard_from} onPick={setField} />
            <TextField field="notes" multiline value={answers.notes} error={errors.notes} onChange={setField} />
          </>
        ) : null}
      </div>

      {/* A field people never see. A bot that fills it in gets a polite answer and nothing is sent. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={trapId}>Leave this field empty</label>
        <input
          id={trapId}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      {status === "failed" ? (
        <FailureBox
          boxRef={failureBox}
          message={failure}
          text={answersAsText(answers)}
          copied={copied}
          onCopy={copyAnswers}
        />
      ) : null}

      <div className="mt-10 flex items-stretch gap-3">
        {step > 1 ? (
          <button
            type="button"
            onClick={onBack}
            disabled={sending}
            className={`inline-flex shrink-0 items-center justify-center gap-2 min-h-12 px-5 border border-[#CBD5E1] bg-white text-base font-semibold text-[#0F172A] hover:border-[#0F172A] disabled:opacity-60 ${FOCUS}`}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back
          </button>
        ) : null}
        <button
          type="submit"
          disabled={sending}
          className={`group inline-flex flex-1 sm:flex-none items-center justify-center gap-2 min-h-12 px-6 bg-[#1D4ED8] text-base font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-70 ${FOCUS}`}
        >
          {sending ? (
            <>
              <Loader2 className="w-4 h-4 motion-safe:animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : step < STEPS.length ? (
            <>
              Next
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </>
          ) : (
            <>
              Send to Hunter
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <p role="status" className="sr-only">
        {status === "sending" ? "Sending your answers to Hunter." : status === "sent" ? "Sent. Opening the next page." : ""}
      </p>
    </form>
  )
}

function RequiredTag({ required }) {
  return (
    <span className="ml-2 align-middle readout-label text-day-readout whitespace-nowrap">{required ? "Required" : "Optional"}</span>
  )
}

function ErrorText({ id, children }) {
  if (!children) return null
  return (
    <p id={id} className="mt-2 text-[0.9375rem] font-medium text-[#B91C1C]">
      {children}
    </p>
  )
}

// One question answered by tapping. `type` "checkbox" (pick any) or "radio"
// (pick one). Each choice is a label at least 48px tall around a real input.
function ChoiceGroup({ field, type, value, error, onToggle, onPick, choices, extra }) {
  const question = QUESTIONS[field]
  const list = choices || question.choices
  const base = useId()
  const hintId = `${base}-hint`
  const errorId = `${base}-error`
  const describedBy = [question.hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined

  return (
    <fieldset data-field={field} className="min-w-0 border-0 p-0 m-0">
      <legend className="p-0 font-display font-semibold text-[1.1875rem] leading-snug text-[#0F172A]">
        {question.label}
        <RequiredTag required={question.required} />
      </legend>
      {question.hint ? (
        <p id={hintId} className="mt-1 text-[0.9375rem] text-[#475569]">
          {question.hint}
        </p>
      ) : null}
      <ErrorText id={errorId}>{error}</ErrorText>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {list.map((choice) => {
          const checked = type === "checkbox" ? value.includes(choice.value) : value === choice.value
          return (
            <label
              key={choice.value}
              className={`flex cursor-pointer items-center gap-3 min-h-12 px-4 py-3 border text-[1rem] leading-snug text-[#0F172A] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#1D4ED8] ${
                checked ? "border-[#1D4ED8] bg-[#EFF6FF]" : error ? "border-[#B91C1C] bg-white" : "border-[#CBD5E1] bg-white hover:border-[#1D4ED8]"
              }`}
            >
              <input
                type={type}
                name={field}
                value={choice.value}
                checked={checked}
                onChange={() => (type === "checkbox" ? onToggle(choice.value) : onPick(field, choice.value))}
                aria-describedby={describedBy}
                aria-invalid={error ? true : undefined}
                className="h-5 w-5 shrink-0 accent-[#1D4ED8] focus:outline-none"
              />
              <span>{choice.label}</span>
            </label>
          )
        })}
        {extra}
      </div>
    </fieldset>
  )
}

function TextField({ field, value, error, onChange, multiline = false, type = "text", ...inputProps }) {
  const question = QUESTIONS[field]
  const base = useId()
  const inputId = `${base}-input`
  const hintId = `${base}-hint`
  const errorId = `${base}-error`
  const describedBy = [question.hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined
  const shared = {
    id: inputId,
    name: field,
    value,
    onChange: (event) => onChange(field, event.target.value),
    maxLength: question.max,
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
    "aria-required": question.required || undefined,
    className: `${INPUT} ${error ? "border-[#B91C1C]" : "border-[#CBD5E1]"}`,
  }

  return (
    <div data-field={field}>
      <label htmlFor={inputId} className="block font-display font-semibold text-[1.1875rem] leading-snug text-[#0F172A]">
        {question.label}
        <RequiredTag required={question.required} />
      </label>
      {question.hint ? (
        <p id={hintId} className="mt-1 text-[0.9375rem] text-[#475569]">
          {question.hint}
        </p>
      ) : null}
      {multiline ? <textarea rows={5} {...shared} /> : <input type={type} {...shared} {...inputProps} />}
      <ErrorText id={errorId}>{error}</ErrorText>
    </div>
  )
}

// Shown only when the send failed: the answers stay on screen, Hunter's
// plain email address, and the answers as text to paste into an email.
function FailureBox({ boxRef, message, text, copied, onCopy }) {
  const base = useId()
  return (
    <div
      ref={boxRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby={`${base}-title`}
      className="mt-10 border border-[#B91C1C] bg-[#FEF2F2] p-5 sm:p-6 focus:outline-none"
    >
      <p id={`${base}-title`} className="font-display font-semibold text-[1.1875rem] text-[#7F1D1D]">
        Your message didn&apos;t reach Hunter
      </p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#334155]">
        {message ? `${message} ` : null}
        Your answers are still here. Try Send to Hunter again in a minute, or email them to Hunter yourself at:
      </p>
      <a
        href={`mailto:${CONTACT.email}`}
        className={`mt-2 inline-block font-display font-semibold text-[1.25rem] text-[#1D4ED8] underline underline-offset-4 break-words ${FOCUS}`}
      >
        {CONTACT.email}
      </a>
      <div className="mt-5">
        <button
          type="button"
          onClick={onCopy}
          className={`inline-flex items-center gap-2 min-h-12 px-4 border border-[#CBD5E1] bg-white text-[0.9375rem] font-semibold text-[#0F172A] hover:border-[#0F172A] ${FOCUS}`}
        >
          {copied ? <Check className="w-4 h-4 text-[#0F766E]" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
          {copied ? "Copied. Paste them into your email" : "Copy my answers"}
        </button>
        <label htmlFor={`${base}-text`} className="mt-4 block text-[0.875rem] text-[#475569]">
          Your answers, to paste into an email
        </label>
        <textarea
          id={`${base}-text`}
          readOnly
          rows={6}
          value={text}
          className="mt-1 block w-full border border-[#CBD5E1] bg-white px-3 py-2 text-[0.875rem] text-[#334155] focus:outline-2 focus:outline-[#1D4ED8]"
        />
      </div>
    </div>
  )
}
