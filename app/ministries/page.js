import TuneUpPage, { tuneUpMetadata } from "@/app/components/studio/TuneUpPage"
import { TUNE_UP } from "@/lib/content/tune-up"

// The Ministry Tech & Security Tune-Up. Copy lives in lib/content/tune-up.js,
// prices in lib/content/studio.js; app/components/studio/TuneUpPage.jsx
// renders it, the same layout /offices uses.

export const metadata = tuneUpMetadata(TUNE_UP)

export default function MinistriesPage() {
  return <TuneUpPage content={TUNE_UP} />
}
