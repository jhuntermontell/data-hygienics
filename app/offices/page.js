import TuneUpPage, { tuneUpMetadata } from "@/app/components/studio/TuneUpPage"
import { OFFICE_TUNE_UP } from "@/lib/content/office-tune-up"

// The Business Tech & Security Tune-Up (named the Office Tune-Up until
// Dec 2026; the URL and file names keep "office"). Copy lives in
// lib/content/office-tune-up.js, prices in lib/content/studio.js;
// app/components/studio/TuneUpPage.jsx renders it, the same layout
// /ministries uses.

export const metadata = tuneUpMetadata(OFFICE_TUNE_UP)

export default function OfficesPage() {
  return <TuneUpPage content={OFFICE_TUNE_UP} />
}
