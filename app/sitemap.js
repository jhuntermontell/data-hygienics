import { CONTROLS } from "@/lib/controls"
import { threats } from "@/lib/threats"
import { guides } from "@/lib/guides"
import { explainers } from "@/lib/sovereignty"
import { hrefFor } from "@/lib/content"
import { verdicts } from "@/lib/verdicts"
import { allStepParams } from "@/lib/steps"

// Expand a YYYY-MM review month to an ISO Date pinned to day 01 of that
// month so sitemap lastModified values are stable across rebuilds. Without
// this, using new Date() would churn every entry on every deploy and tell
// crawlers everything changed, even when it didn't.
function reviewDate(yyyymm) {
  return new Date(`${yyyymm}-01T00:00:00.000Z`)
}

export default function sitemap() {
  const baseUrl = "https://datahygienics.com"

  // Static pages share one stable lastModified: the current month rollup.
  // Update this string (format YYYY-MM) whenever you intentionally want
  // crawlers to re-fetch the non-content pages.
  const staticReview = reviewDate("2026-10")
  // The studio rebrand (Dec 2026) rewrote or added these pages.
  const studioReview = reviewDate("2026-12")

  const staticPages = [
    { url: baseUrl, lastModified: studioReview, changeFrequency: "weekly", priority: 1.0 },
    // The studio: the services index, the two Tune-Up pages, the work, the
    // intake and the urgent route. /start-a-project/thanks is noindex, so it
    // stays out.
    { url: `${baseUrl}/services`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ministries`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/offices`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/work`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/start-a-project`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/urgent`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/check`, lastModified: staticReview, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/steps`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.7 },
    // The Home map landing. /map/home is the tool itself (noindex), so it stays out.
    { url: `${baseUrl}/map`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/household`, lastModified: staticReview, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/business`, lastModified: staticReview, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/digital-sovereignty`, lastModified: staticReview, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/threats`, lastModified: staticReview, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/guides`, lastModified: staticReview, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/toolkit`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/glossary`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/controls`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/how-it-works`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.7 },
    // The free tools hub.
    { url: `${baseUrl}/tools`, lastModified: studioReview, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/tools/cyber-audit`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/email-check`, lastModified: reviewDate("2026-11"), changeFrequency: "monthly", priority: 0.8 },
    // /pricing is noindex since the studio rebrand (membership is open but
    // not promoted), so it stays out of the sitemap. Never redirect it.
    { url: `${baseUrl}/contact`, lastModified: staticReview, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: studioReview, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: studioReview, changeFrequency: "yearly", priority: 0.3 },
  ]

  // sitemap.js runs at build time, so only published entries appear here
  // (the aggregators filter out drafts).
  const contentPages = [...threats, ...guides, ...explainers].map((entry) => ({
    url: `${baseUrl}${hrefFor(entry)}`,
    lastModified: reviewDate(entry.lastReviewed || "2026-10"),
    changeFrequency: "monthly",
    priority: entry.kind === "industry-brief" ? 0.7 : 0.8,
  }))

  const controlPages = CONTROLS.map((control) => ({
    url: `${baseUrl}/controls/${control.slug}`,
    lastModified: reviewDate(control.lastReviewed || "2026-04"),
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  // Threat Check verdicts (lib/content/verdicts) and the public step pages
  // (/steps/<id>, one per Clear Path step across both audiences).
  const verdictPages = verdicts.map((entry) => ({
    url: `${baseUrl}${hrefFor(entry)}`,
    lastModified: reviewDate(entry.lastReviewed || "2026-10"),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const stepPages = allStepParams().map(({ id }) => ({
    url: `${baseUrl}/steps/${id}`,
    lastModified: staticReview,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [...staticPages, ...verdictPages, ...contentPages, ...stepPages, ...controlPages]
}
