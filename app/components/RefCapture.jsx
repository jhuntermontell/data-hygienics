"use client"

import { useEffect } from "react"

// Keeps the link tag a visitor arrived with, so the intake form can send it
// (owner's decision of Dec 16, 2026, memo section 5, item 6). A link such as
// https://datahygienics.com/ministries?ref=li-page can land on any page, and
// the visitor may click through to /start-a-project later, so this runs once
// in app/layout.js on the first page a tab loads. First touch: the first safe
// tag a tab lands with is kept in sessionStorage for that tab and never
// replaced. Nothing is sent anywhere until the visitor sends the form; the
// tag is never shown on the page.
//
// Only lowercase letters, digits and hyphens, at most 32 characters, are
// kept; anything else is ignored. The same rule is REF_PATTERN in
// lib/intake/fields.js, which the API route runs again. It is copied here,
// not imported, so every page's shell doesn't load the intake fields file:
// change both together.

export const REF_STORAGE_KEY = "dh.intake.ref"
const REF_PARAM = "ref"
const SAFE_REF = /^[a-z0-9-]{1,32}$/

function safeRef(value) {
  return typeof value === "string" && SAFE_REF.test(value) ? value : null
}

function refInAddress() {
  try {
    return safeRef(new URLSearchParams(window.location.search).get(REF_PARAM))
  } catch {
    return null
  }
}

function storedRef() {
  try {
    return safeRef(window.sessionStorage.getItem(REF_STORAGE_KEY))
  } catch {
    return null
  }
}

// The tag to send with an inquiry: the first one this tab landed with, or
// else a ?ref= on the current address (a visitor who reached
// /start-a-project?ref=... without a full page load). Null when there's none.
export function currentRef() {
  if (typeof window === "undefined") return null
  return storedRef() || refInAddress()
}

export default function RefCapture() {
  useEffect(() => {
    const ref = refInAddress()
    if (!ref || storedRef()) return
    try {
      window.sessionStorage.setItem(REF_STORAGE_KEY, ref)
    } catch {
      // Storage blocked: the form can still read ?ref= from its own address.
    }
  }, [])
  return null
}
