# Open source tools for domain, DNS, certificate and website health (as of December 17, 2026)

Method note: license, archive status, latest release and last push for every GitHub project below were read live from the GitHub REST API on 2026-12-17 (`gh api repos/<owner>/<repo>` and `/releases/latest`), and published security advisories from `/security-advisories`. Repo URLs are given as the source for those facts. npm package facts were read with `npm view` the same day. RDAP, MDN Observatory and SSL Labs endpoints were called live once each against example.com / github.com / wikipedia.org to confirm they work. "Upkeep hours" figures are my estimates, not sourced, and are labeled as inferences.

Use codes used throughout: (1) engine for a free stateless check on the studio site; (2) run from the studio laptop during an engagement; (3) installed in the client's own account; (4) hosted by the studio for several clients.

## Domain registration: RDAP versus WHOIS, Node libraries, redaction, and "registered to a person, not your organization"

### Takeaway
RDAP is now the authoritative source for gTLD registration data and is easy to call from a Node serverless function with plain `fetch` plus the IANA bootstrap file; expiry date, registrar and lock (status) flags come back reliably, but registrant identity usually does not, because the ICANN Registration Data Policy (in force since August 21, 2025) publishes Registrant Organization only with the holder's consent. A check can therefore say "we can't see an organization on this record, so confirm it's in your organization's name", not "this domain belongs to a person".

### Cited Findings
- ICANN: as of 28 January 2025 RDAP became "the definitive source" for gTLD registration data, replacing sunsetted WHOIS — [ICANN announcement](https://icann.org/en/announcements/details/icann-update-launching-rdap-sunsetting-whois-27-01-2025-en); APNIC (Feb 2026) says RDAP query volume and adoption keep growing after the sunset — [APNIC blog](https://blog.apnic.net/2026/02/10/the-current-state-of-rdap/)
- Conflicting date: Censys's changelog dates the WHOIS deactivation requirement to August 21, 2025 — [Censys](https://docs.censys.com/changelog/asm-whois-to-rdap-migration). That is the effective date of the Registration Data Policy, which is likely the source of the confusion (inference; see next items).
- ICANN Registration Data Policy took effect 21 August 2025 — [ICANN blog](https://www.icann.org/en/blogs/details/how-icann-implemented-the-registration-data-policy-into-operational-practice-28-08-2025-en); [INWX registrar blog](https://www.inwx.com/en/blog/icann-rdp-update)
- Under the policy, if a registrant enters a Registrant Organization, it is published only if the holder agrees; and when present, the Registrant Organization "will be considered the Registered Name Holder" (i.e., the legal owner) — [ICANN Registration Data Policy page](https://www.icann.org/en/contracted-parties/consensus-policies/registration-data-policy); [INWX](https://www.inwx.com/en/blog/icann-rdp-update). One registrar (INWX) redacts organization by default and shows it on request — [INWX](https://www.inwx.com/en/blog/icann-rdp-update)
- ICANN posted a redline of the policy dated 12-05-2026, so the text may have moved since August 2025 — [ICANN redline PDF](https://itp.cdn.icann.org/en/files/consensus-policies/registration-data-policy-redline-12-05-2026-en.pdf) (not read in full)
- Individuals' contact details are hidden from public queries; ICANN's Registration Data Request Service (RDRS) is the route for legitimate disclosure requests — [Dynadot](https://www.dynadot.com/hub/domain-management/whois-vs-rdap)
- Rate limits: SAC101 discusses RDAP rate limiting as a way to limit how much and how fast a requester gets data — [SAC101 PDF](https://new.icann.org/en/system/files/files/sac-101-en.pdf); an ICANN85 deck lists "unlimited queries" among things RDAP users may not get — [ICANN85 slides](https://static.sched.com/hosted_files/icann85/bd/From%20WHOIS%20to%20RDAP%20After%2028%20January%202025%20%5BHuy%20Nhat%20Nguyen%5D.pdf). No published numeric limits found.
- Live test 2026-12-17: IANA bootstrap file `https://data.iana.org/rdap/dns.json` lists 594 service entries (publication 2026-12-02), mapping `com` to `https://rdap.verisign.com/com/v1/` and `org` to Public Interest Registry. A Verisign query for example.com returned status flags (client delete/transfer/update prohibited) and registration/expiration/last-changed dates; a github.com query returned a `related` link to the registrar's RDAP (MarkMonitor), which is where registrar-held contact data lives for thin .com. A PIR query for wikipedia.org returned only the registrar entity, no registrant — [IANA RDAP bootstrap](https://data.iana.org/rdap/dns.json); [Verisign RDAP example.com](https://rdap.verisign.com/com/v1/domain/example.com)
- Node libraries (npm, read 2026-12-17): `rdapper` 0.18.0, MIT, updated 2026-10-04 — [repo](https://github.com/jakejarvis/rdapper); `rdap` 0.0.15, MIT, updated 2026-11-28 (funish/axis) — [repo](https://github.com/funish/axis); `whoiser` 2.0.0-beta.10, MIT, updated 2025-11-30 (WHOIS-oriented, beta) — [repo](https://github.com/LayeredStudio/whoiser); `node-rdap` 1.0.0, MIT, 2026-08 — [repo](https://github.com/dcoffey-zengenti/node-rdap); `rdap-client` 1.0.5, MIT, last change 2023 (stale) — [repo](https://github.com/mwguerra/rdap-client). Go CLI `openrdap/rdap`: MIT, v0.10.2 released 2026-09-04 — [repo](https://github.com/openrdap/rdap)
- ccTLDs: RDAP coverage of country-code TLDs is uneven (they are outside ICANN contracts); IETF blog on the state of RDAP — [IETF blog](https://ietf.org/blog/current-state-of-rdap/) (not read in full; coverage detail unverified)

### Inferences
- For use (1), a stateless RDAP lookup is ideal: public-record data, no probing of the visitor's systems, two HTTP calls (bootstrap, registry, optionally registrar `related` link), well within Vercel's limits. Cache the bootstrap file. License risk nil (MIT libraries, or no library at all).
- What a check can say honestly: expiry date and days left; registrar name; whether transfer/delete/update locks are set; DNSSEC delegation flag (`secureDNS`); "Registrant organization: not shown publicly" versus "shown as X". It cannot prove a domain is held by an individual; redaction hides both people and many organizations. Best phrasing: "The public record doesn't name your organization. Check your registrar account to see whose name it's in." The real ownership check happens in engagement use (2), logged into the registrar.
- Expiry plus lock status is a good fit for a quiet scheduled watch (use 4): a daily cron over a client list, alerting at 60/30/14 days, needs no always-on server. Upkeep estimate: under 1 hour a month once built.
- Hosted alternatives: every registrar's own renewal emails; ICANN Lookup (lookup.icann.org) is the free hosted RDAP viewer (not separately verified in this pass).

### Gaps
- Numeric rate limits for Verisign, PIR and major registrar RDAP servers were not found published.
- Whether the 12-05-2026 policy redline changes Registrant Organization publication was not read.
- RDAP availability for .us (common for small US orgs) was not tested.

## Certificates: expiry and misconfiguration tools, and the move to 47-day certificates

### Takeaway
The certificate scanners are healthy and released in the last two months, but their licenses differ in ways that matter: SSLyze is AGPL-3.0 (network clause bites use 1 and 4 if modified), testssl.sh and sslscan are GPL and are CLI tools better suited to the laptop (use 2). For a free web check, a plain Node TLS handshake to read the certificate's dates, issuer and chain covers the high-value questions; Certificate Transparency watching (certspotter) fits a quiet watch. The CA/Browser Forum schedule (200 days since March 15, 2026; 100 days from March 15, 2027; 47 days from March 15, 2029) makes manual renewal untenable, so the useful check becomes "is renewal automated?" rather than "when does it expire?".

### Cited Findings
- Ballot SC-081v3 passed April 2025: maximum public TLS validity 398 days before March 15, 2026; 200 days until March 15, 2027; 100 days until March 15, 2029; 47 days after — [DigiCert KB](https://knowledge.digicert.com/alerts/public-tls-certificates-199-day-validity); [DigiCert blog](https://www.digicert.com/blog/tls-certificate-lifetimes-will-officially-reduce-to-47-days); [Sectigo](https://www.sectigo.com/blog/200-day-ssl-certificate-expiration-risk). Domain-validation reuse shrinks in parallel to 10 days in 2029 — [SSL.com](https://www.ssl.com/article/preparing-for-47-day-ssl-tls-certificates/amp/). Sources disagree on the vote tally (25-0 vs 29-0); immaterial.
- DigiCert issues one day under each limit (199, then 99 days) — [DigiCert KB](https://knowledge.digicert.com/alerts/public-tls-certificates-199-day-validity)
- testssl.sh: GPL-2.0, v3.2.5 released 2026-11-04, pushed 2026-12-15, ~9.3k stars — [GitHub](https://github.com/testssl/testssl.sh)
- SSLyze: AGPL-3.0, 7.0.1 released 2026-12-06 — [GitHub](https://github.com/nabla-c0d3/sslyze)
- sslscan: GPL-3.0, 2.2.5 released 2026-12-17 — [GitHub](https://github.com/rbsec/sslscan)
- certspotter (SSLMate CT log monitor): MPL-2.0, latest tag v0.26.4 (no GitHub "release" object), pushed 2026-12-12 — [GitHub](https://github.com/SSLMate/certspotter)
- crt.sh database schema (certwatch_db): GPL-3.0, pushed 2026-09-14 — [GitHub](https://github.com/crtsh/certwatch_db)
- zlint (certificate linting): Apache-2.0, v3.7.4 2026-12-13 — [GitHub](https://github.com/zmap/zlint); cfssl: BSD-2-Clause, v1.7.2 2026-11-19 — [GitHub](https://github.com/cloudflare/cfssl)
- Qualys SSL Labs API is live and free "subject to our terms and conditions"; live `/api/v4/info` call returned `maxAssessments: 7`, `newAssessmentCoolOff: 1000` ms — [SSL Labs API](https://api.ssllabs.com/api/v4/info); the terms are in a PDF that was not read — [SSL Labs terms](https://www.ssllabs.com/about/terms.html)

### Inferences
- Use (1): a Node `tls.connect` reading the peer certificate (notAfter, issuer, SANs, chain validity, protocol) is a passive, polite check equivalent to a browser visit; no third-party license at all. Add a CT lookup (crt.sh) to show issuance history, which also hints at which hosts/subdomains exist.
- Use (2): testssl.sh is the best single laptop tool for a full TLS configuration review (GPL use on own laptop imposes nothing). SSLyze if a Python library is wanted, but avoid embedding modified SSLyze in a hosted service without publishing source (AGPL).
- Use (4): certspotter (MPL-2.0, run as a cron job) or a Node cron reading cert dates is enough. As lifetimes fall to 100 days in March 2027, a cert-expiry alert mostly fires when automation (Let's Encrypt/ACME, host-managed TLS) has broken, which is exactly the useful signal. Small sites on Vercel, Netlify, Squarespace, Wix and most modern hosts already auto-renew; the exposure is cPanel/self-managed hosting and manually bought certificates.
- SSL Labs already gives a full TLS grade for free; rebuilding a grader adds little. Link to it instead of wrapping its API, at least until its terms PDF is read (I recall the terms restrict commercial and bulk use, but that is unverified).
- Upkeep: Node cert check near zero; certspotter cron about 1 hour a month.

### Gaps
- SSL Labs terms PDF (commercial use, embedding, registration for API v4) not read.
- certspotter hosted (SSLMate) pricing not checked.
- No source checked for the share of small-business sites still on manually renewed certificates.

## Uptime and change monitoring

### Takeaway
Uptime Kuma (MIT) is by far the most popular self-hosted monitor but needs an always-on server and had several high-severity advisories in October-November 2026; Gatus (Apache-2.0) is a lighter always-on alternative with no published advisories; Upptime runs entirely in GitHub Actions with no server; Healthchecks (BSD-3) is for cron "dead man's switch" checks, not website uptime; changedetection.io (Apache-2.0) is actively released but had a burst of advisories in December 2026. Hosted free tiers already cover basic uptime for small sites, so the studio adds value by deciding who gets the alert and what happens next, not by hosting a monitor.

### Cited Findings
- Uptime Kuma: MIT, 2.5.13 released 2026-12-01, ~95.7k stars — [GitHub](https://github.com/louislam/uptime-kuma). Advisories include 2026-11-02 high "Authenticated RCE via Apprise CLI Argument Injection", 2026-10-27 high "Rootless privilege escalation", 2026-10-09 high unauthenticated DoS in ping badge endpoint, 2026-10-31 medium Host-header injection, 2026-03 and 2025-10 medium SSTI in notification templates allowing file read — [GitHub advisories](https://github.com/louislam/uptime-kuma/security/advisories)
- Gatus: Apache-2.0, v5.38.0 released 2026-10-28, pushed 2026-12-12; no published GitHub security advisories — [GitHub](https://github.com/TwiN/gatus)
- Upptime: MIT; the template repo's last formal release is v2.0.0 (2020) but it was pushed 2026-12-17; the engine action `upptime/uptime-monitor` released v1.46.5 on 2026-10-25 — [Upptime](https://github.com/upptime/upptime); [uptime-monitor](https://github.com/upptime/uptime-monitor)
- Healthchecks: BSD-3-Clause, v5.1 released 2026-12-14; one 2023 medium advisory (email enumeration) — [GitHub](https://github.com/healthchecks/healthchecks)
- changedetection.io: Apache-2.0, 0.71.4 released 2026-12-17. December 11-15, 2026 advisories include a high path traversal (incomplete fix of CVE-2026-43891), medium SSRF-guard bypass via proxies, medium CSRF, several stored XSS, and a "critical" flag for a pinned `orjson` dependency with unpatched CVEs — [GitHub](https://github.com/dgtlmoon/changedetection.io); [advisories](https://github.com/dgtlmoon/changedetection.io/security/advisories)
- statping-ng: GPL-3.0, last release v0.93.0 2025-06-04, no pushes since June 2025 (stale) — [GitHub](https://github.com/statping-ng/statping-ng)
- UptimeRobot free plan: official pricing lists 50 monitors at 5-minute intervals and says the ToS allow any use including commercial — [UptimeRobot pricing](https://uptimerobot.com/pricing.md); [help center](https://help.uptimerobot.com/en/articles/11604710-who-should-use-uptimerobot-s-free-plan); contradicted by third-party posts claiming the free plan became non-commercial in late 2024 and new accounts get 10 monitors — [DEV Community](https://dev.to/r0tten0x/uptimerobot-free-plan-in-2026-the-limits-thatll-actually-bite-you-445g)
- Vercel cron jobs and functions: Hobby functions run up to 300 s; Pro up to 800 s (1800 s beta) — [Vercel limits](https://vercel.com/docs/functions/limitations)

### Inferences
- Always-on server required: Uptime Kuma, Gatus, changedetection.io, Healthchecks (self-hosted). None runs inside a Vercel function. Serverless/scheduled-friendly: Upptime (GitHub Actions, every 5 minutes, results in a repo; free for public repos), or a hand-built Vercel cron doing HTTP GETs and writing to Supabase.
- Use (3), client-owned: Upptime in a GitHub repo owned by the client's organization is the cleanest "client owns it" monitor (MIT, no server, status page on GitHub Pages). Or a free UptimeRobot account in the client's name.
- Use (4): hosting Uptime Kuma for several clients would make the studio responsible for patching a tool that shipped three high-severity fixes in a month (Oct-Nov 2026), and alerts would arrive at night with no one to act. Upkeep estimate 2-4 hours a month plus security updates. Given hosted free tiers, this is weak value.
- Given no 24/7 availability, alerts should go to the client (and their host) first, with the studio getting a daily digest. That is a policy choice the tools support (all have multiple notification channels).
- changedetection.io is useful on the laptop or for watching a client's privacy page/terms for unexpected edits, but its December 2026 advisory burst argues against exposing an instance on the internet.

### Gaps
- Exact GitHub Actions minute allowances for private repos in Dec 2026 and Vercel Hobby cron frequency limits were not re-verified this pass (the limits page fetched covers functions, not cron).
- Better Stack, Healthchecks.io hosted and Cronitor free-tier terms not checked.
- UptimeRobot ToS text itself not read; conflict above unresolved.

## Website security posture: headers, scanners and WordPress exposure

### Takeaway
MDN HTTP Observatory (MPL-2.0, Node, active) is the ideal engine or link for a free headers check: it is passive (one page fetch) and its public API answered a live scan. Nuclei (MIT) and OWASP ZAP (Apache-2.0) are active scanners for the laptop with written permission, not for strangers' sites. WPScan is not open source for commercial use: its own license says commercial/SaaS/value-added use needs a paid license, and the API free tier is 25 calls/day, non-commercial. WordPress version and plugin detection from outside is possible passively (generator tags, asset `?ver=` strings) but anything that enumerates plugin paths is active probing.

### Cited Findings
- MDN HTTP Observatory: MPL-2.0, v1.7.2 released 2026-10-26, pushed 2026-12-16; npm package `@mdn/mdn-http-observatory` 1.7.2 — [GitHub](https://github.com/mdn/mdn-http-observatory). The original `mozilla/http-observatory` (MPL-2.0) is archived (last push 2024-10-22) — [GitHub](https://github.com/mozilla/http-observatory)
- Live call 2026-12-17: `POST https://observatory-api.mdn.mozilla.net/api/v2/scan?host=example.com` returned grade F, score 10, 7 of 12 tests passed, with a details URL on developer.mozilla.org — [MDN Observatory](https://developer.mozilla.org/en-US/observatory/analyze?host=example.com)
- Nuclei: MIT, latest release v3.11.1 (2026-08-08), pushed 2026-12-17, ~33.9k stars. Advisories 2026-07-16 include a high "Arbitrary Code Execution via Goja JavaScript Engine" and several medium local-file-read/env-disclosure bypasses (some in DAST/fuzz mode); 2024 high template-signature bypass — [GitHub](https://github.com/projectdiscovery/nuclei); [advisories](https://github.com/projectdiscovery/nuclei/security/advisories)
- OWASP ZAP: Apache-2.0, v2.17.1 released 2026-11-29; no GitHub-published advisories — [GitHub](https://github.com/zaproxy/zaproxy)
- WPScan: GitHub license NOASSERTION; LICENSE is the "WPScan Public Source License": dual-licensed, commercial use "requires a commercial, non-free license"; examples of commercial use include "Using WPScan to provide commercial managed/Software-as-a-Service services" and "Using WPScan as a value added service/product"; examples of free use include penetration testers using it as part of their assessment toolkit and "Using WPScan to test your own systems". v4.2.1 released 2026-11-19 — [WPScan LICENSE](https://github.com/wpscanteam/wpscan)
- WPScan pricing page: free Researcher plan is non-commercial, API capped at 25 calls/day; "requires a paid license for commercial use"; Enterprise priced per number of sites on quote — [WPScan pricing](https://wpscan.com/pricing/)
- Wordfence CLI: GPL-3.0, v5.0.6 released 2026-09-14, pushed 2026-10-07 — [GitHub](https://github.com/wordfence/wordfence-cli)
- WhatWeb (technology fingerprinting): GPL-2.0, v0.6.4 2026-04-02 — [GitHub](https://github.com/urbanadventurer/WhatWeb)
- Web-Check (all-in-one OSINT site checker, many passive checks): MIT, 2.4.0 released 2026-11-05, ~35.8k stars — [GitHub](https://github.com/lissy93/web-check)

### Inferences
- Passive (one normal page load, polite to run on any site a visitor types): HTTP security headers, HTTPS redirect, cookie flags, TLS certificate, `meta generator` WordPress version, visible `ver=` query strings on plugin assets, `robots.txt`, `security.txt`. These fit use (1) in a Node function.
- Active (requests a normal visitor wouldn't make, or many of them): Nuclei templates, ZAP active scan, WPScan plugin enumeration, directory brute forcing. Run only with the client's written permission (engagement letter), use (2). Running them against a domain typed by an anonymous visitor risks complaints to Vercel, the target's WAF blocking Vercel IPs, and possible CFAA/ToS exposure; I did not find a primary legal source in this pass, so treat the legal risk as unverified but the operational risk as real.
- WPScan in a free public check (use 1) or hosted for clients (use 4) would need a commercial license from WPScan. Use (2) as a penetration-test toolkit appears allowed by the license's own examples, but the API's vulnerability data needs a paid plan for commercial use. Building an independent "outdated WordPress" check means matching passive version strings against a vulnerability feed; the WordPress.org API publishes current core/plugin versions (not verified this pass), and Wordfence publishes a vulnerability data feed (license terms not verified this pass).
- MDN Observatory: linking to its result page or calling its public API is lower effort than self-hosting; self-hosting the npm package inside a Vercel function looks feasible (Node, MPL-2.0 only obliges sharing modified MPL files), but not tested.
- Wordfence CLI scans files on the server (malware/vulnerability), so it is an inside-the-host tool for use (2) during a website rescue, not an outside check. Its free license key terms were not verified.
- Nuclei's July 2026 advisories mean templates from untrusted sources must not run on the studio laptop; pin the version and use only the official template repo.
- Upkeep: a hand-built passive check, 1-2 hours a month keeping header rules current; Nuclei/ZAP on the laptop, an hour per engagement plus updates.

### Gaps
- No primary legal source (statute, case or DOJ CFAA charging policy) was read on scanning sites without permission.
- WPScan commercial prices not published; Wordfence Intelligence feed license and Wordfence CLI license-key terms not read.
- Nuclei latest release is August 2026; whether a newer v3.11.x/v3.12 is out as a tag only was not confirmed beyond tags list (latest tag v3.11.1).

## Accessibility: automated checkers, what they catch, the legal backdrop, and serverless feasibility

### Takeaway
axe-core (MPL-2.0) is the standard engine, with Pa11y (LGPL-3.0), Lighthouse (Apache-2.0, uses axe) and IBM Equal Access (Apache-2.0) all active in late 2026. The maker of axe claims automated tests find about 57% of issues by volume (a vendor study), so a free scan is a conversation starter, not a compliance answer. The DOJ pushed the Title II (state and local government) compliance dates out a year in April 2026 to April 26, 2027 and April 26, 2028; that rule does not cover private small businesses, but Title III website lawsuits rose 27% in 2025. A headless Chromium scan fits in a Vercel function using `puppeteer-core` plus `@sparticuz/chromium`, with memory of at least 1,600 MB.

### Cited Findings
- axe-core: MPL-2.0, v4.14.1 released 2026-11-16; `@axe-core/playwright` 4.14.1 MPL-2.0 — [GitHub](https://github.com/dequelabs/axe-core)
- Pa11y: LGPL-3.0, 10.0.0 released 2026-08-28; pa11y-ci LGPL-3.0, 5.0.0 released 2026-10-05 — [Pa11y](https://github.com/pa11y/pa11y); [pa11y-ci](https://github.com/pa11y/pa11y-ci)
- Lighthouse: Apache-2.0, v13.9.0 released 2026-12-17 — [GitHub](https://github.com/GoogleChrome/lighthouse)
- IBM Equal Access checker: Apache-2.0, 4.0.36 released 2026-12-11 — [GitHub](https://github.com/IBMa/equal-access)
- Unlighthouse (site-wide Lighthouse): MIT, v0.20.0 2026-11-20 — [GitHub](https://github.com/harlan-zw/unlighthouse); sitespeed.io: MIT, v44.3.0 2026-12-15 — [GitHub](https://github.com/sitespeedio/sitespeed.io)
- Deque: 57.38% of total issues found by automated axe-core tests, from over 2,000 audits, 13,000+ pages, ~300,000 issues; measured by issue volume, not WCAG criteria count; adding Deque's paid guided tests raised it to 80.39% — [Deque study](https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues); [Deque coverage report](https://www.deque.com/automated-accessibility-coverage-report/). This is a vendor study; criteria-based estimates commonly cited are 20-30%, which Deque disputes — [Deque](https://www.deque.com/automated-accessibility-testing-coverage/)
- DOJ interim final rule of April 20, 2026 moved Title II web compliance dates: entities serving 50,000+ population from April 24, 2026 to April 26, 2027; smaller entities and special districts from April 26, 2027 to April 26, 2028; WCAG 2.1 AA standard unchanged; DOJ signaled further review; comments closed June 22, 2026 — [Federal Register](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web); [Seyfarth ADA Title III blog](https://www.adatitleiii.com/2026/04/doj-extends-ada-title-ii-website-accessibility-deadlines-for-governmental-entities-but-litigation-and-compliance-risks-remain/); [Reed Smith](https://www.reedsmith.com/articles/doj-extends-digital-accessibility-compliance-dates-under-title-ii-of-the-ada/). Whether the IFR has been finalized was not found.
- Title III: Seyfarth counted 3,117 federal website accessibility lawsuits in 2025, up 27% from 2024, 36% of 8,667 federal Title III filings — [Seyfarth ADA Title III blog](https://www.adatitleiii.com/2026/03/federal-court-website-accessibility-lawsuit-filings-bounce-back-in-2025/). UsableNet counted 2,019 digital accessibility suits (federal and state) in the first half of 2025, and about two in three were against companies under $50 million revenue — [UsableNet](https://blog.usablenet.com/2025-midyear-accessibility-lawsuit-report-key-legal-trends)
- Vercel: `puppeteer` downloads ~280 MB Chrome, over the 250 MB bundle limit; use `puppeteer-core` with `@sparticuz/chromium` (counts toward bundle; enable "large functions" beta up to 5 GB if needed) or `@sparticuz/chromium-min` with a self-hosted Chromium archive; Chromium docs recommend 1,600 MB+ memory; Hobby max 2 GB and 300 s; Pro 4 GB and 800 s — [Vercel limits](https://vercel.com/docs/functions/limitations). `@sparticuz/chromium`: MIT, v158.0.1 2026-12-07 — [GitHub](https://github.com/Sparticuz/chromium)

### Inferences
- Use (1): axe-core in a Vercel function with headless Chromium, scanning one page (the homepage) a visitor types, is feasible on Hobby or Pro. One page load is passive and polite. Cold start and Chromium memory make it the most expensive check per run; rate-limit it.
- License: axe-core MPL-2.0 is file-level copyleft; using it unmodified in a hosted check obliges nothing beyond notices. Pa11y LGPL-3.0 likewise fine when used as a library. Lighthouse and IBM Apache-2.0.
- Message discipline: report "issues an automated check can find" and say plainly that a person must test the rest (keyboard, screen reader). The 57% figure is a vendor claim by issue volume; a careful page should cite it as Deque's.
- The Title II rule matters to clients that are public entities (rarely the studio's ICP) but churches and nonprofits that take government money, and small businesses, face Title III suits instead; there is no federal Title III web regulation (inference from the sources focusing on Title II only; not separately sourced).
- Hosted free alternatives: Google PageSpeed Insights (Lighthouse), WAVE (WebAIM, free web tool, not open source). Rebuilding a Lighthouse accessibility score adds little; a plain-English axe summary of the top five issues might add some.
- Upkeep: 1-2 hours a month (Chromium version bumps, axe updates).

### Gaps
- No primary source read for a Title III federal web regulation status or for DOJ's 2026 Title III guidance.
- Not tested: actual cold-start time and memory of axe + Chromium on Vercel.
- WAVE API pricing not checked.

## DNS health, dangling records, subdomain takeover, DNSSEC, and provider mapping

### Takeaway
Provider mapping from public records alone is straightforward (RDAP registrar, NS records, MX, A/CNAME with IP-to-ASN, SPF includes) and can be hand-built in Node with no license burden. For takeover risk, the community fingerprint list "can-i-take-over-xyz" (CC-BY-4.0) plus subjack/dnsReaper/Nuclei takeover templates exist, but finding subdomains to test needs enumeration (subfinder, amass, CT logs), which is fine on a client engagement but is reconnaissance when done for an anonymous visitor. DNSViz (GPL-2.0) and Zonemaster are the open DNSSEC/delegation validators.

### Cited Findings
- can-i-take-over-xyz: CC-BY-4.0, pushed 2026-12-12, ~5.9k stars — [GitHub](https://github.com/EdOverflow/can-i-take-over-xyz)
- subjack: MIT, v3.1.0 released 2026-10-12 — [GitHub](https://github.com/haccer/subjack)
- dnsReaper: AGPL-3.0, last release 2.0.3 and last push 2025-10-06 (no activity in 14 months) — [GitHub](https://github.com/punk-security/dnsReaper)
- subfinder (passive subdomain discovery): MIT, v2.17.0 2026-10-08 — [GitHub](https://github.com/projectdiscovery/subfinder)
- OWASP Amass: Apache-2.0 per LICENSE ("Copyright 2017-2026 Jeff Foley"), v5.1.3 2026-10-25 — [GitHub](https://github.com/owasp-amass/amass)
- assetfinder: MIT, last push 2024-06-07 (stale) — [GitHub](https://github.com/tomnomnom/assetfinder)
- DNSViz: GPL-2.0, v0.11.2 2026-10-03 — [GitHub](https://github.com/dnsviz/dnsviz)
- Zonemaster engine: license NOASSERTION on GitHub (not checked further), v9.0.1 2026-10-01 — [GitHub](https://github.com/zonemaster/zonemaster-engine)
- checkdmarc (SPF/DMARC/DNSSEC/MX checks): Apache-2.0, 6.0.4 2026-10-13 — [GitHub](https://github.com/domainaware/checkdmarc)
- dnstwist (lookalike domain discovery): Apache-2.0, last release 20250130, last push 2025-04-15 — [GitHub](https://github.com/elceef/dnstwist)
- Web-Check bundles DNS, DNSSEC, TLS, headers, ports and more in one self-hostable MIT app — [GitHub](https://github.com/lissy93/web-check)

### Inferences
- Use (1) "Who holds your domain's pieces": from RDAP (registrar), NS (DNS host), MX and SPF (mail host), A/CNAME plus reverse/ASN (web host), and the RDAP `secureDNS` flag (DNSSEC). All passive DNS/public-record reads; Node's `dns/promises` covers it in a few hundred milliseconds. This fits the studio's custody theme ("know who holds your keys") better than any other check in this note, and nobody among the free hosted names presents it as a plain list of providers (inference; not exhaustively compared).
- Takeover check: for the apex and `www` and any CNAMEs the visitor names, resolving the CNAME and matching against can-i-take-over-xyz fingerprints is passive enough for use (1); keep the CC-BY attribution. Enumerating all subdomains (subfinder/CT) belongs in use (2) or (4) for consenting clients.
- dnsReaper is AGPL and inactive; prefer subjack or Nuclei takeover templates on the laptop.
- Upkeep: fingerprint list refresh monthly, under 1 hour.

### Gaps
- Zonemaster's actual license (believed BSD-style) not read.
- No check made of IP-to-ASN data sources and their licenses (e.g., free ASN databases) for web-host identification.

## Free hosted checks from trusted names that already do the job

### Takeaway
Free hosted checks from trusted names already cover TLS grading (SSL Labs), security headers (MDN Observatory), a combined standards score (internet.nl), page speed and accessibility scoring (PageSpeed Insights/Lighthouse), and DNSSEC visualization (DNSViz). Hardenize's free status is unclear after Red Sift absorbed it. The gap they leave is plain-English interpretation for a small organization, and custody: who holds the domain, DNS, mail and website accounts.

### Cited Findings
- internet.nl is open source (Apache-2.0 code plus CC-BY-4.0 content per its LICENSE files and LICENSE.spdx), v1.12.2 released 2026-12-16 — [GitHub](https://github.com/internetstandards/Internet.nl)
- MDN HTTP Observatory public API responds and gives a grade with a shareable result URL — [MDN Observatory](https://developer.mozilla.org/en-US/observatory/analyze?host=example.com)
- SSL Labs API v4 responds and states the service is free "subject to our terms and conditions" — [SSL Labs API](https://api.ssllabs.com/api/v4/info)
- Hardenize joined Red Sift in October 2022 — [Hardenize about](https://hardenize.com/about); TrustRadius lists "Red Sift ASM (formerly Hardenize)" — [TrustRadius](https://www.trustradius.com/vendors/red-sift); a competitor claims the self-serve free option is gone and pricing starts around $5,000/year (unverified, marketing) — [Guardr blog](https://guardr-astro.pages.dev/blog/vs-hardenize)
- WPScan offers a free non-commercial API at 25 calls/day — [WPScan pricing](https://wpscan.com/pricing/)
- UptimeRobot free tier lists 50 monitors at 5-minute checks — [UptimeRobot pricing](https://uptimerobot.com/pricing.md)

### Inferences
- Rebuilding a TLS grader, a header grader or a Lighthouse score adds nothing; link out to SSL Labs, MDN Observatory and PageSpeed with a one-line explanation of what each grade means for a small office.
- What does not exist as a trusted free hosted check (inference): a single page that, from public records, lists registrar and expiry, DNS host, mail host, web host, certificate auto-renewal status, and whether the record shows the organization's name, in plain English with "who should hold this account". That is the defensible free check, and every piece of it is passive.
- Overall recommendations by use:
  - (1) Free check on the site: RDAP + DNS + TLS cert + headers (own Node code, or MDN Observatory package) + optional single-page axe-core. All passive, all permissive or file-level copyleft licenses.
  - (2) Laptop toolkit: testssl.sh, Nuclei (pinned, official templates), OWASP ZAP, subfinder/amass, DNSViz, WPScan (allowed by its license for pen-test toolkits; API data paid for commercial use), Wordfence CLI on the server during rescues, Pa11y/axe for a fuller accessibility pass.
  - (3) Client-owned: Upptime in the client's GitHub org, or free UptimeRobot in the client's name; registrar auto-renew and lock.
  - (4) Studio-hosted quiet watch: a Vercel cron over Supabase rows checking domain expiry, locks, cert expiry and header drift daily, emailing a weekly digest. Avoid hosting Uptime Kuma/changedetection.io (always-on, recent high-severity advisories, night alerts no one answers).

### Gaps
- internet.nl API access terms (it requires an account for batch API) not verified this pass.
- Hardenize/Red Sift current free offering not confirmed on a primary page.
- Google PageSpeed Insights API quota and terms not re-checked.
