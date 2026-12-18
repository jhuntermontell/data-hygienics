import { SITE } from "@/lib/site"
import { CONTACT, OFFERS, PERSON, RESPONSE, STUDIO } from "@/lib/content/studio"
import { fill } from "@/lib/studio"
import { guides } from "@/lib/guides"
import { threats } from "@/lib/threats"
import { verdicts } from "@/lib/verdicts"

// /llms.txt (https://llmstxt.org): a plain-text summary of the business for
// AI assistants and search crawlers, so they can describe us accurately. It
// is built from the same data the pages render (OFFERS, CONTACT, RESPONSE,
// PERSON and the published library), so a price or fact changes here when it
// changes on the site, and never by hand. Facts only: it asks no assistant to
// do anything, and it carries no statistics (those live on the sourced pages
// it links to). Static at build time.

export const dynamic = "force-static"

const url = (path) => `${SITE.url}${path}`
const line = (title, path, note) => `- [${title}](${url(path)})${note ? `: ${note}` : ""}`

function body() {
  const { ministryTuneUp, officeTuneUp, carePlan, websites, aiGroundRules } = OFFERS
  const money = (amount) => `$${amount.toLocaleString("en-US")}`
  // "up to 10, $750; 11 to 25, $1,100; 26 to 40, $1,500"
  const tiers = (offer) =>
    offer.tiers.map((t) => `${t.label.charAt(0).toLowerCase()}${t.label.slice(1)}, ${money(t.amount)}`).join("; ")

  return [
    `# ${SITE.name}`,
    "",
    `> ${STUDIO.kicker} for US nonprofits, including churches and ministries, and small businesses with up to about 40 people who have a login. We map the accounts an organization depends on, put each one back in its own name and lock it down, for a fixed price in writing. ${SITE.name} is one person, ${PERSON.name}, in ${STUDIO.place}.`,
    "",
    `- Service area: ${STUDIO.serviceArea.onSite}; ${STUDIO.serviceArea.remote.charAt(0).toLowerCase()}${STUDIO.serviceArea.remote.slice(1)}.`,
    `- Response time: ${RESPONSE.we} It is not an emergency line or a help desk.`,
    `- Capacity: ${STUDIO.capacity.toLowerCase().replace(/^taking/, "Takes")}.`,
    `- How AI is used: ${STUDIO.ai.short} AI never signs in to a client's accounts and never decides what gets changed.`,
    `- Independence: ${STUDIO.independence}`,
    `- Not offered: help desk or per-user managed IT, emergency incident response, hourly billing, systems that hold health records covered by HIPAA.`,
    "",
    "## Services",
    "",
    line(ministryTuneUp.name, ministryTuneUp.path, `for ${ministryTuneUp.audience.toLowerCase()}. Two to three weeks. Fixed price by people with logins: ${tiers(ministryTuneUp)}.`),
    line(officeTuneUp.name, officeTuneUp.path, `for ${officeTuneUp.audience.toLowerCase()}. The same work as the Ministry Tune-Up. Fixed price by people with logins: ${tiers(officeTuneUp)}.`),
    line(carePlan.name, carePlan.path, fill(`a monthly check after a Tune-Up, from {careMinistryFrom} a month for ministries and nonprofits and {careOfficeFrom} for businesses.`)),
    line(websites.name, websites.path, fill(`moving a site onto an account the organization owns, from {rescueFrom} to {rescueTo}. Custom builds start with a paid roadmap.`)),
    line(aiGroundRules.name, aiGroundRules.path, fill(`a written rule for what stays out of AI tools, from {aiAddOnFrom} with a Tune-Up or {aiAloneFrom} on its own.`)),
    line("Book a free call", CONTACT.formPath, "a free 20-minute call, then a fixed price in writing by the end of the next business day."),
    "",
    "## Free tools",
    "",
    line("Email Spoofing Check", "/email-check", "reads a domain's public SPF, DKIM and DMARC records and says what other mail servers are told to do with forged mail. Nothing is stored."),
    line("Threat Check", "/check", "what to do about a specific suspicious message, one page per message type."),
    ...verdicts.map((v) => line(v.title, `/check/${v.slug}`, v.tldr)),
    line("Clear Path", "/tools#clear-path", "an ordered list of security steps for a home or a business, saved in the browser."),
    line("Home map", "/map", "a list of household devices and the accounts that control them, kept on the visitor's device."),
    line("Cyber Audit quick check", "/tools/cyber-audit", "a short self-assessment for small organizations."),
    "",
    "## Library",
    "",
    "Every figure in the library names a dated source.",
    "",
    ...guides.map((g) => line(g.title, `/guides/${g.slug}`, g.metaDescription || g.tldr)),
    ...threats.map((t) => line(t.title, `/threats/${t.slug}`, t.metaDescription || t.tldr)),
    line("Glossary", "/glossary"),
    line("How the research is done", "/how-it-works"),
    "",
    "## About",
    "",
    line(`About ${PERSON.name}`, "/about", `${PERSON.jobTitle}. ${PERSON.credentials.map((c) => c.name).join(", ")}.`),
    line("Contact", CONTACT.messagePath, `or email ${CONTACT.email}.`),
    "",
  ].join("\n")
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  })
}
