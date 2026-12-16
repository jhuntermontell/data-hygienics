# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Data Hygienics** is Hunter Montell's studio for US small businesses (1 to 50 staff) and nonprofits, including churches and ministries. He does hands-on, fixed-price work: putting an organization's accounts back in its own name, locking them down, and staying answerable for them. It is a custody business, not a construction business.

- **Services** (`/services`, `/ministries`, `/offices`): the Tech & Security Tune-Up in Ministry and Business versions (the Business Tune-Up keeps the `office` key, `/offices` and `?for=office`), the Keep the Keys care plan, website rescue and setup, and AI Ground Rules. Prices and copy live in `lib/content/studio.js` and the per-page content files; never type a price into copy. The governing plan is `design/strategy/studio-plan-2026.md` (owner's decision of 2026-12-15: it supersedes `business-plan-2026.md`).
- **Free tools and library**: the Threat Check, Email Spoofing Check, Clear Path, Home map, Cyber Audit quick check, the library, glossary and controls stay live and free as proof of work. They get maintained, not expanded.
- **Paused**: Data Hygienics Verified and the membership as a growth product. Existing members keep everything they bought. Membership is not promoted anywhere; `/pricing` still works.

Hunter is named in full, with his photo and story. He has 10 to 15 side hours a week: nothing on the site may promise a same-day response or emergency availability. The standing promise is "a reply by the end of the next business day". Never name his current employer. He is an Apple developer with first apps in progress; never imply a shipped app.

Independence still holds: no referral fees, no affiliate links, no sponsorships. Say "Verified" and "checked evidence", never "certified".

## Commands

```bash
npm run dev       # Start development server at http://localhost:3000
npm run build     # Build for production (runs validate first via prebuild)
npm run start     # Run production build
npm run lint      # ESLint (flat config; next lint no longer exists in Next 16)
npm run validate  # Validate research content: sources, citations, links, tone
```

There are no tests. Run `npm run validate` after any content change and `npm run build` before pushing; a content error fails the build. To review draft content locally, run `NEXT_PUBLIC_SHOW_DRAFTS=1 npm run dev`.

## Stack

Next.js 16 App Router, React 19, JavaScript (no TypeScript), Tailwind CSS v4, framer-motion, lucide-react, @react-pdf/renderer, Supabase (auth + data), Stripe (checkout + webhooks). `proxy.js` is the middleware; it guards the `PROTECTED_ROUTES` prefixes under `/tools/*`.

**Styling**: light theme. Tokens live in `app/globals.css` `:root` (primary `#1D4ED8` for Business, teal `#0F766E` for Home, text `#0F172A` / `#475569` / `#94A3B8`, surface `#F8FAFC`, border `#E2E8F0`). Tailwind utility classes inline in JSX. `public/output.css` is a stale compiled artifact.

**Brand** (Continuous Fold, `design/brand-book/`): navy `#0F172A` = Judgment, cobalt `#1D4ED8` = Clarity, Action Teal `#0F8F83` = Action, Field White `#F8FAFC`. Brand teal is about 4:1 on white, so use it for fills, icons and large type only; body-size teal text and white-on-teal buttons stay `#0F766E`. Never retype the wordmark: use `/logo.svg` (the outlined lockup), `app/components/BrandMark.jsx` for the inline mark, and `app/components/pdf/BrandLockupPdf.jsx` in PDFs. Mark geometry lives in `lib/brand/mark.js`; `node scripts/generate-icons.mjs` regenerates favicons, app icons, the OG image, `public/brand/*` and `lib/brand/wordmark.js` from the masters.

**Navbar**: `app/components/Navbar.jsx` is fixed-position (64px tall; pages offset for it) and must be imported and rendered at the top of each page. There is no global layout that includes it. Pass `surface="night"` on pages whose first screen is navy. Navigation and footer links come from `lib/site.js` (`NAV`, `FOOTER_COLUMNS`). The bar shows Services, Work, About and Free tools (`NAV.primary`), the "Book a free call" door (`NAV.project`, rendered by `DoorLink` in `app/components/nav/HeaderParts.jsx`), Sign in (`NAV.signIn`) or the signed-in account menu, and the Search and Menu squares. There is no Members link. On phones the bar shows the logo, Book a free call, Search and Menu. Menu opens a full-screen sheet (`app/components/nav/SiteMenu.jsx`) whose columns are Studio, Free tools and Library (`NAV.studio`, `NAV.freeTools`, `NAV.library`), then the "New in the library" teaser and a bottom row of account links, How the research is done and Contact. The footer's columns are Studio, Free tools, Library, Members (`NAV.memberTools`) and Company. Search opens `app/components/nav/SiteSearch.jsx`, which matches queries in the browser against `/search-index.json` (built at build time from published entries by `lib/search/build.js`, matched by `lib/search/match.js`) and falls back to the Threat Check (`NAV.threatCheck`). Queries never leave the device; keep it that way.

**Personality** (`design/brand-book/personality.md`): night surfaces (brand navy) for statements, day surfaces for reading. Primitives live in `app/components/brand/` (`FoldRule`, `Readout`, `Statement`, `NightSection`/`DaySection`, `NamedCard`); tokens `--night-*` and the `font-display` (Inter Tight) and `font-readout` (IBM Plex Mono) utilities are in `app/globals.css` and `app/layout.js`. Action Teal is 4.49:1 on navy, so never small text there.

**Contact form** (`/contact`) submits to Formspree via `fetch`. The intake form at `/start-a-project` posts to `app/api/inquiries`, which emails through Resend and logs to `project_inquiries`. Email first, table second, so a database failure never loses an inquiry. The questions, their wording and the stored keys live in `lib/intake/fields.js` (choice values are stored keys: never rename one); `lib/intake/validate.js` checks a submission (honeypot, minimum fill time) and `lib/intake/email.js` builds and sends the notification to Hunter and the auto-reply. The short form on `/urgent` posts to the same route with `kind: "urgent"`. `?for=` on `/start-a-project` pre-selects answers and is stored as `source` (`FOR_PRESETS` in `fields.js`: `ministry`, `office`, `services`, `website`, `ai`, `home`, `tool`; anything else is `direct`). Tag every new link to the form with the right value, and never put personal data in a URL.

## Site map

- `/` homepage, Hunter Montell's studio ("Know who holds your keys"): copy in `lib/content/studio-home.js`, one component per section in `app/components/studio/home/`. The statement, the situations people recognize, the offers with prices, the custody promise, the person, work you can check, the free tools band (`id="start"`, so old `/#start` links still land on the Clear Path links), how a project starts, and the ask. No statistics and no membership pitch. Library hubs `/household`, `/business`, `/digital-sovereignty` (in the menu's Library column and the footer, not the bar)
- Studio: `/services` (all four offers with prices, copy in `lib/content/services.js`; the anchors `#keep-the-keys`, `#websites` and `#ai-ground-rules` are linked from the menu and footer, so never rename them), `/offices` (the Business Tune-Up, `lib/content/office-tune-up.js`), `/work` (projects a visitor can check, `lib/content/work.js`), `/about` (first person, `lib/content/about.js`, `personSchema()` in `lib/schema.js`)
- Ministry Tune-Up: `/ministries`, the Ministry Tech & Security Tune-Up (copy and prices in `lib/content/tune-up.js`). It and `/offices` render through one shared renderer, `app/components/studio/TuneUpPage.jsx`. It carries no statistics, and it never names Verified.
- Intake: `/start-a-project` (the three-step form, `app/start-a-project/IntakeForm.jsx`) and `/start-a-project/thanks` (noindex; the Cal.com booking when `NEXT_PUBLIC_CAL_LINK_20` is set, otherwise the plain "reply by the end of the next business day" promise; the form hands name and email over in `sessionStorage`, never in a URL). `/start` still 301s to `/`, and browsers cache permanent redirects, which is why the intake lives at `/start-a-project`
- `/urgent` ("Something is wrong right now", `lib/content/urgent.js`): sends people to their bank, insurer and provider first, with a short form to tell Hunter last. Not an emergency line, and it says so
- Threat Check (secondary line "Is this real?"): `/check` (the grid of verdict chips) and `/check/[slug]` (one verdict per message type, with a share card and a Path chip). It sits in the menu's Free tools column, and Search falls back to it (`NAV.threatCheck`).
- Clear Path: `/path/home` and `/path/business` (personal paths, noindex; `?start=<option>` pre-picks the first answer and shows a provisional first step before any question, `app/components/path/FirstStep.jsx`). Linked from `/tools#clear-path`
- Step pages: `/steps` and `/steps/[id]`, one indexable public page per Path step across both audiences (`lib/steps.js`, `app/components/steps/StepArticle.jsx`). Step ids are public URLs now: never rename one.
- Home map: `/map` (landing) and `/map/home` (the tool, noindex, free, local-first: `app/components/map/*`, `lib/map.js`, `lib/map/*`). Devices and the accounts that control them, findings pointing at Path steps, a readout of counts per outcome. The map lives in the browser, a saved file and paper; only counts per outcome, an item count and a check date sync to `home_map_results`. AI reads of a label photo or device-list screenshot (`app/api/map/read`, members only, shares Ask's caps) send the downscaled image with nothing else and store nothing. No network scanning, no terminal commands, no installable app: see `design/strategy/home-scanner-decision.md`.
- Research library: `/threats`, `/threats/[slug]`, `/guides`, `/guides/[slug]`, `/digital-sovereignty/[slug]` (explainers), `/toolkit`, `/glossary`, `/controls`, `/controls/[slug]`
- Free tools hub: `/tools` (copy in `lib/content/free-tools.js`): the Email Spoofing Check first, then the Threat Check, Clear Path (`#clear-path`), Home map and Cyber Audit quick check, the library, a quiet Member tools block, and one studio line. `/email-check` adds one next-step line to a result with a gap (`EMAIL_CHECK_NEXT_STEP`) and still stores nothing
- Member tools (behind sign-in, unchanged): `/tools/cyber-audit/*`, `/tools/policies/*`, `/tools/ir-plan/*`, `/tools/ask`, and `/pricing` (noindex, out of the sitemap, never moved or redirected; see Membership surfaces)
- Company: `/how-it-works` ("How the research is done"), `/contact`, `/privacy`, `/terms`. Paid services are governed by the signed engagement letter, not the terms
- Retired URLs 301 in `next.config.mjs` (`/vendors*`, `/vendor-reviews`, `/tools/vendor-scorecard*` to `/toolkit`; `/threats/legal` to `/threats`; `/why-data-hygienics` to `/how-it-works`; `/start` and `/path` to `/`).

## Content system

All research content is pure-data JS modules under `lib/content/` (import-free so `scripts/validate-content.mjs` can load them in Node):

- `lib/content/threats/<slug>.js`, `guides/<slug>.js`, `explainers/<slug>.js`, `verdicts/<slug>.js`: one entry per file, `export default { kind, ... }`
- `lib/content/toolkit.js`, `glossary.js`, `sovereignty.js` (PRINCIPLES), `home.js` (`WHAT_CHANGED` and `LOSSES_BY_YEAR`: sourced figures that no page renders since the studio homepage replaced the old one; the validator still checks them, so keep them sourced or remove them together with its checks)
- `lib/content/manifesto.js`: the How the research is done page (`/how-it-works`), three numbered parts plus the method. Validated like the library (tier 1-2 markers, no uncited statistics, no detection claims).
- `lib/content/sources/<group>.js`: source records `{ id, label, publisher, url, published, type, tier, accessed, notes }`
- Studio copy (no sources, so no statistics): `lib/content/studio.js` holds the shared facts (`STUDIO`, `CONTACT`, `RESPONSE`, `LOGIN_BANDS`, `FOUNDING`, `TERMS`, `OFFERS` with every price, `ACCESS_RULES`, `PERSON`), and each studio page has its own copy module (`tune-up.js`, `office-tune-up.js`, `services.js`, `studio-home.js`, `about.js`, `work.js`, `urgent.js`, `free-tools.js`). Copy names a price by token (`From {ministryFrom}`) and renders through `fill()`/`fillDeep()` in `lib/studio.js`, which lists every token in `PRICE_TOKENS`. The validator's Studio section checks these files: no em dash, no label ending in a period, no "MSP", no percent sign, no typed dollar figure, and no "same day", "24/7" or "right away" outside the `excluded`, `notIncluded` and `notFor` fields.
- Drafts gating for the studio: facts about Hunter show only once `PERSON.factsConfirmed` is true in `lib/content/studio.js`, and a client project or review only once its `approved` flag is true in `lib/content/work.js` (the homepage's Work section reads the same entries and flags, so one flag decides both pages). `NEXT_PUBLIC_SHOW_DRAFTS=1` shows both early under a draft note. `PERSON.portrait` stays null until the photo lands (`Portrait` renders nothing), and `CONTACT.phone` stays null until the number exists (the call-or-text path hides everywhere). Never delete an entry to hide it.
- `lib/content/map/`: `categories.js` (device and account categories with up to three questions each; option values are stored keys), `catalog.js` (router and gateway models with support status, cited to maker end-of-life pages and CISA KEV; a person checks every date), `rules.js` (finding rules as data: condition, outcome, severity, Path `stepId`), `future.js` (dated, sourced lines on maker support laws). Sources in `lib/content/sources/devices.js`. Validated by the Home map section of the validator; `node scripts/map-check.mjs` is the logic harness.

Aggregators own registration and expose getters: `lib/threats.js`, `lib/guides.js`, `lib/sovereignty.js`, `lib/verdicts.js`, `lib/toolkit.js`, `lib/glossary.js`, `lib/sources.js`, plus `lib/library.js` (latest, related resolution, hub content). **Adding an entry means creating the file and importing it in its aggregator.** Helpers live in `lib/content.js`.

Rules:
- Prose fields are plain text. Cite inline with `[^source-id]` right after the claim; `citationOrder()` numbers sources by first appearance in the order given by `CITATION_FIELD_ORDER`, so article renderers must lay fields out in that order.
- Every statistic carries a marker, every cited id is listed in `sourceIds`, and published entries need at least two tier 1-2 sources (government, standards, regulation, or methodology-backed reports). Record `published` and `accessed` dates on every source.
- Entries have `status: "draft" | "published"`; only published entries render in production and appear in the sitemap.
- Toolkit URLs are clean vendor URLs. Never add affiliate or tracking parameters (the validator rejects them).
- Industry briefs (`kind: "industry-brief"`, healthcare and financial) keep hand-authored HTML in `content`; markers inside that HTML are converted by `htmlWithCitations()`.
- Verdicts (`kind: "verdict"`, the Threat Check, rendered at `/check/<slug>`): `tldr`, `verdict`, `nextTwoMinutes`, `whoToTell` and `sayThis` sit above the fold and may carry no statistic or marker at all (the validator errors); figures live only in `why` and `stats` with sources. `whoToTell[].href` must be an official `.gov` address or null, `pathChip.start` must be an option of that quiz's first question, and detection wording ("detect", "spot the fake") is rejected.

## Clear Path

The personal, ordered path for a home or business. Free, and local-first: answers and progress live in the browser (`lib/path/storage.js`, `lib/hooks/usePathRecord.js`) and sync to Supabase `path_profiles` only for signed-in users (`supabase/migrations/20261023_path_profiles.sql`; the Path keeps working locally if the table is missing).

- Content is pure data in `lib/content/path/`: `quiz.js` (questions; option values are stored keys), `home.js` and `business.js` (stages and steps; step ids are stored keys), `long-view.js` (end states, "What we cut", routines). Logic is in `lib/path.js` (inclusion via `when`/`unless`, stage and step ordering, "this week", "Where you stand"); `lib/path-links.js` resolves step link keys like `guide:slug` on the server.
- Steps are written once and told four ways (`do`, `simple`, `detail`, `story`); knowledge level adds `newcomer` or shows "go further". Steps carry no citations, so they carry no statistics; link to the sourced library entry instead. The validator checks links, quiz keys, enums and tone.
- Steps may carry optional `after` (one present-tense sentence of what is true afterwards), `sayThis` (an if-then line to say aloud) and `cadence: "once" | "ongoing"`; the "Set once" or "Ongoing" label otherwise derives from `type`. Add fields, never rename keys.
- Horizons (`lib/horizons.js`): `now`, `next`, `future` ("Long View", always five years out, never hard-coded). The glossary tags every term with one. Horizons are directions, never deadlines: no dates or countdowns on steps.
- Progress is counts per outcome (Hard to break into, Hard to fool, Quick to recover, In your control). No composite score or grade; the Cyber Audit does grading.
- The home map shows counts per outcome, never a score; findings link to step pages, never to vendors.
- Analytics (`lib/analytics.js`, Vercel Web Analytics): exactly ten events, `chip_clicked`, `path_completed`, `step_done`, `path_saved`, the membership funnel pair `join_viewed`, `join_started` (both fire only on `/pricing` now), `map_checked`, and the studio intake trio `intake_started`, `intake_submitted` and `call_booked` (the reasons for `map_checked` and the intake trio are recorded in `lib/analytics.js`; intake props are buckets only, never names, emails, domains or free text). Do not add events without a reason written down.

## Voice and terminology

- Plain English, second person, active voice, short paragraphs. Creative headlines, literal instructions. Translate acronyms on first use.
- Titles, headings, eyebrows, card titles, button and nav labels never end with a period (internal periods stay; question and exclamation marks stay). Body copy keeps its periods. The validator warns on content titles that end with one.
- No fear-mongering ("lurking", "unprecedented", "rapidly evolving landscape", "guarantee", countdowns). Numbers only with a named, dated source.
- **"AI" is the public term.** "SI" (superintelligence) appears only in the glossary, the stance explainer `/digital-sovereignty/ai-or-si-what-we-call-it`, the Digital Sovereignty hub's GlossaryTeaser that defines it, `SITE.terms` in `lib/site.js`, and when quoting US federal notices (Executive Order 14434 of Sept 29, 2026 directs federal agencies to say "Super Intelligence"; translate it for readers on first use). If the stance changes, change those places, not copy site-wide.
- Say "IT provider" or "outside IT company", never "MSP", in user-facing copy.
- **The studio voice** (studio plan, section 1). "Hunter Montell" in full on first mention per page, "Hunter" after. Offer pages and the homepage are third person ("Hunter finds every account"); the About page and every email are first person. The site is "Hunter Montell's studio", and the library and tools are "free tools and guides Hunter built and maintains". Naming rules from the Dec 2026 marketing review: the full name once in the first body sentence that mentions him on each page (again only to label his photo), never twice on the first screen and never in an H1 or H2; never "we", "our" or "us" for the studio, which is one person (the visitor's own voice, the legal pages and the library's editorial voice keep "we"); "Data Hygienics" as a sentence's subject only for facts about the business; "studio" in the footer and on About, while titles, descriptions and the homepage kicker say what the work is. Every button and link to the intake form says "Book a free call", and the calendar (Cal.com, `NEXT_PUBLIC_CAL_LINK_20` and `_45`) must be live in production so it keeps that promise. `SITE.tagline` is "Know who holds your keys"; `SITE.libraryTagline` keeps "Security, in order" for the library's fallback share card.
- The only response promise is "by the end of the next business day" (`RESPONSE` in `lib/content/studio.js`). Never "same day", "urgent", "24/7" or "right away", except where copy rules a same-day response out.
- Say what AI does, what it never does, and who signs: "AI drafts the paperwork. Hunter makes the changes and signs his name to them." Never "AI-powered", "human in the loop", "leveraging AI", "supercharged", "10x", "the future of", or any claim that AI makes the work safer.
- Apps are "first apps in progress". Never "apps we've shipped" or an App Store badge.
- Never name Hunter's current employer. Public wording: "By day he builds healthcare software". Past employers are described, never named.
- Independence wording: "Hunter sells his own time and his own tools. No referral fees, no affiliate links, no sponsorships."

## Business tools and entitlement

- `lib/stripe/access.js` `getPlanAccess(plan, status, purchases, isAdmin)` is the single source of truth for feature flags. `profiles.is_admin` short-circuits to full access.
- Current catalog: Data Hygienics Membership (plans `member_home` and `member_business`, monthly or annual, plus founding annual prices that sunset for new checkouts at `FOUNDING_UNTIL` in `lib/stripe/prices.js` while existing subscriptions keep their rate) and the Documentation Pack (one-time). Pitch copy and prices live in `lib/content/membership.js` (never type a price into copy: write `{home.monthly}` and render through `withPrices()`); products and prices are created idempotently by `node scripts/stripe-setup.mjs` (test mode by default, refuses live keys; `--live` reads `STRIPE_LIVE_SECRET_KEY`, requires typing LIVE, and also creates the `PACK_TO_MEMBER` coupon, billing portal configuration and production webhook endpoint). Ongoing Protection (`protection`) is retired from sale but still mapped and honored; it stays off sale while Verified is paused. Grandfathered plans `starter`, `professional`, `msp`, and `agency` keep their entitlements and render with "(Legacy)" labels; they are never offered for sale. `lib/stripe/prices.js` placeholders fail closed (checkout rejects them).
- The Cyber Audit appends a shared "AI Use and Data Handling" section (`lib/questions/shared/ai-use.js`) to every industry bank; unanswered sections marked `introduced` don't count against older assessments. The legal track is retired: it can't be chosen for new assessments, but `lib/questions/retired/legal.js` is a frozen copy that stored Legal assessments keep loading so their gaps, remediation, and grade stay accurate. Don't edit or extend it.
- The AI Acceptable Use Policy is free and featured first in the Policy Library. The IR Planner includes AI scenarios (`deepfake_wire`, `ai_data_leak`) and incident types (`deepfake_fraud`, `ai_data_exposure`).
- Don't rename stored keys (e.g. IR builder `is_msp`, remediation `mspQuestion`); saved plans and assessments depend on them.
- Verified is paused (studio plan): keep `lib/verified/` and its validator section exactly as they are, build nothing new for it, and name it on no public page. Verified is never issued to an organization Hunter did hands-on work for. Its rules engine lives in `lib/verified/` (spec `design/verified/baseline.md`): `baseline.js` (the seventeen controls as data, baseline `2027.1`), `rules.js` (one predicate per control over a plain facts object, the facts shape documented above each), `evaluate.js` (states `passed`, `open`, `expired`, `drifted`, `not_applicable`, the MFA tier, never a composite number) and `drift.js`. Pure and relative-import only: nothing there calls a network, a database or a model, and the rules alone decide a control's state. `node scripts/verified-check.mjs` runs the fixtures; the Verified section of the validator checks every field, library slug, reference and public word, and fails if a control id disappears without moving to `RETIRED` with a `retiredAt` date (control, state and proof ids are stored keys).

### Membership surfaces

Joining is not promoted on any page. Membership still works exactly as before: checkout, the billing portal and every plan's entitlements are unchanged, and existing members keep everything they bought. What remains:

- `/pricing` (`app/pricing/PricingPage.jsx`): the two doors, the Documentation Pack, what's free and the FAQ, under a status note (`MEMBERSHIP.status`) that says the site is now mainly Hunter's studio. It is noindex and out of the sitemap. Never move, rename or redirect it: the join sheet returns through `/auth/callback?next=/pricing?door=…&checkout=1` (allowed in `lib/utils/safe-redirect.js`), Stripe's cancel URL is `/pricing?canceled=1`, and Home members return from checkout to `/path/home?joined=1` (the JoinedBanner in `PathExperience`). `join_viewed` and `join_started` fire only here.
- The footer's Members column, with its Membership link to `/pricing`.
- The Member tools block on `/tools`, with one line that membership is still open.
- Ask's locked state (`app/components/assistant/AskChat.jsx`, copy in `MEMBERSHIP.ask`): sign in or search the library, no join pitch. A signed-in account without Ask gets "Sign in with another account", which signs out first.

The Path keeps only the free save (`SaveCard` in `app/components/path/PathView.jsx`, which replaced the `JoinCard`), and the third-step `MemberNudge` is gone. The keys they wrote, `answers.joinDismissedAt` and `answers.nudgedAt`, stay in saved paths: never rename or reuse them. The navbar has no Members link; Sign in stays so members can find their tools.

### Client money

Client payments use a separate Stripe account, the studio account, through the proposal tool's payment step or a Stripe Invoice. Never create a Payment Link or Checkout Session on the membership account outside `app/api/stripe/create-checkout-session`. The webhook (`app/api/stripe/webhook/route.js`) treats every completed checkout session as a membership purchase: a session with no `supabase_user_id` in its metadata gets a 500 so Stripe retries, so a client deposit taken there would fail for days and could get the production endpoint disabled, and renewals and cancellations would stop reaching the app. Nothing under `lib/stripe/` or `app/api/stripe/` changes for the studio.

### Member assistant

"Ask Data Hygienics" (`/tools/ask`, `app/components/assistant/AskChat.jsx`, `app/api/assistant`) answers members' questions from the published library only, gated by `canAccessAssistant` (both membership plans, every grandfathered paid plan and the Documentation Pack). Silo: our published research only, cite the page, "We don't know yet" when it's silent, cybersecurity and digital hygiene only, no outside statistics or vendor pitches, never ask for passwords, codes or account numbers. Logic lives in `lib/assistant/` (relative imports only, so the harness runs in plain Node): `corpus.js` (documents and chunks), `retrieve.js` (BM25), `prompt.js` (frozen `SYSTEM_PROMPT`, cached), `pipeline.js` (shared request shape: `claude-sonnet-5-5`, effort low, `fallbacks: "default"`), `limits.js` (model, caps, prices), `usage.js`. Caps (question length, 40 messages a day, 600,000 tokens a month, about fifty questions) live in `limits.js`; usage is counted per member per month in `assistant_usage` (`supabase/migrations/20261027_assistant_usage.sql`), and a missing table fails closed with a 503. Compare models with `node scripts/assistant-eval.mjs` (`--dry` for retrieval only, `--only sonnet|haiku`); reports land in `output/assistant-eval/`.

## The 2026-10 pivot and what the business plan brings back

The October 2026 pivot removed the Agency/MSP plan with its multi-client and branded reports, the legal industry track, insurance carrier mapping (carrier readiness, the proof pack, "insurance-ready" messaging) and vendor security scorecards. On 2026-11-04 the owner decided the business plan governs, which changes the list:

- **Returning:** insurance carrier mapping (the plan's carrier application pack and drift alerts) and neutral vendor security facts, under the plan's language rules: what was checked and when, never "insurance-ready" or "certified". The `/vendors*` and `/tools/vendor-scorecard*` redirects stay until the new pages exist.
- **Returning with the 17-control baseline:** the legal industry track. `lib/questions/retired/legal.js` stays frozen for stored assessments until then; don't extend it.
- **Still removed:** the per-client MSP plan and branded multi-client reports (paused to 2029, and only as a flat per-portfolio fee).
- **Household:** the Clear Path, Threat Check and Home map stay free and get finished, not expanded. No new household paid offer in 2027. The household custody rule stays: no device lists, account maps or recovery notes on our side. Business evidence is held on purpose, under the plan's data-handling rules.

Generic insurer context ("insurers often ask about this", the `cyber-insurance` control, IR plan insurance contacts) was always fine.

Since the studio plan of 2026-12-15, everything the November plan was bringing back (carrier mapping, vendor facts, the legal track and the 17-control baseline) is paused with Verified. The redirects and the frozen `lib/questions/retired/legal.js` stay as they are.

**Auth emails**: the sign-in, sign-up and password emails are set in the Supabase dashboard. Branded versions live in `supabase/templates/` (see its README); editing them changes nothing until they are pasted into the dashboard.

## Environment

The news feed route `app/api/news/refresh` is triggered externally with `CRON_SECRET` and uses `ANTHROPIC_API_KEY`. Supabase and Stripe keys come from Vercel environment variables (`vercel env pull`).

The intake (`app/api/inquiries/route.js`, documented at the top of the file) reads `RESEND_API_KEY` (unset in development: both emails print to the server console; unset in production: the email counts as failed and the row must take the inquiry), `INQUIRY_TO_EMAIL` (defaults to `CONTACT.email`), `INQUIRY_FROM_EMAIL` (defaults to Hunter's name and that address, which must be on a domain verified in Resend), `NEXT_PUBLIC_CAL_LINK_20` and `NEXT_PUBLIC_CAL_LINK_45` (the Cal.com 20-minute and 45-minute calls; unset means no calendar), and the existing `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to write `project_inquiries` (`supabase/migrations/20261216_project_inquiries.sql`: row-level security with no policies, service role only). Inquiries that didn't become a project (any status but `won`) are deleted 12 months after they arrive, as the privacy page says; until that runs on a schedule, run the query in the migration's header by hand once a month.
