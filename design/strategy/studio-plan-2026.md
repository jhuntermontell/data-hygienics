# Data Hygienics Studio Plan

Dec 15, 2026 · Hunter Montell

This plan governs Data Hygienics from Dec 15, 2026. It replaces `business-plan-2026.md`, which is kept for history. It is written to be public: it names no employer, quotes no private research and states only prices that are on the site.

## 1. Decision

On Dec 15, 2026 the owner decided that Data Hygienics is Hunter Montell's studio. This plan governs. `business-plan-2026.md` is superseded and kept for the record. Where an older strategy note in this folder conflicts with this plan, this plan wins.

The name, the domain and the logo stay. The free tools and the library stay live. Verified and the membership as a growth product are paused (section 6).

## 2. Position

Data Hygienics is Hunter Montell's studio: he puts a small organization's domain, email, website and payment accounts back in its own name, locks them down, and stays answerable for them afterward.

The headline promise is **Know who holds your keys**. "Keys" is the thread through every page, the care plan's name and the access rules. This is a custody business, not a construction business: the asset in every engagement is the account map, the written record of who holds each key.

| For | Not for |
| --- | --- |
| US churches, ministries and small nonprofits with up to about 40 people who have a login and no IT person | Anyone who needs a same-day response, an emergency line or a help desk |
| US small businesses of 1 to 50 staff where someone "got handed IT" | Organizations that want per-user managed IT. Hunter will say an IT provider is the right fit |
| Owners, pastors, administrators and board members who want one named person, a fixed price and a written record | Systems that hold health records covered by HIPAA |
| On site in Broward, Miami-Dade and Palm Beach; the same work by video call elsewhere in the US | A brochure site at template prices, hourly work, "unlimited" support, live incident response |
| People who used a free tool on the site and want the fix made for them | Households as paying clients. The household tools stay free |

How the studio talks about AI: "AI drafts the paperwork. We make every change ourselves and put our name on it." AI never signs in to a client's accounts and never decides what gets changed.

## 3. Offers and public prices

Four offers, in the order most organizations need them. These are test prices for the 90 days in section 9, and they are reviewed on Mar 15, 2027 against the hours each job actually took. Every price lives in `lib/content/studio.js` and nowhere else in the code; the offer sheet and the engagement letter must say the same thing.

**1. Tech & Security Tune-Up.** Six fixes in two to three weeks at one fixed price: every account found and put in the organization's name, two-step sign-in turned on, email that's harder to forge, a backup tested, and a scam training that leaves a written payment-change rule behind. About 2 hours on site.

| People with logins | Ministry Tune-Up (`/ministries`) | Office Tune-Up (`/offices`) |
| --- | --- | --- |
| Up to 10 | $750 | $1,500 |
| 11 to 25 | $1,100 | $2,500 |
| 26 to 40 | $1,500 | $3,500 |

More than 40 people with logins get a written quote. Small nonprofits get the ministry price for the same work. Founding-partner rate: 25% off for the first three ministries and the first three businesses that share a testimonial.

**2. Keep the Keys care plan.** For organizations that have had a Tune-Up. A fixed list of work on a schedule, not open-ended support and not an emergency line.

| People with logins | Ministries and nonprofits, a month | Businesses, a month |
| --- | --- | --- |
| Up to 10 | $150 | $300 |
| 11 to 25 | $200 | $400 |
| 26 to 40 | $250 | $500 |

Month to month with 30 days' notice. A year paid up front costs ten months.

**3. Website rescue and setup.** Moving a site somewhere the organization owns, with giving, payments, events and forms wired in, and the staff shown how to run it: $2,500 to $4,500. Custom builds (member portals, subscriptions, web or iOS apps) start with a paid roadmap at $750 to $1,500, credited to the build if the client goes ahead within 60 days. Custom builds run $6,000 to $15,000. Website care, optional: $75 to $150 a month. Hunter is an Apple developer with first apps in progress, so app work always starts with the roadmap and a straight answer about whether an app is needed at all.

**4. AI Ground Rules.** A one-page rule for what never goes into an AI tool, a short list of approved tools, staff on business accounts with two-step sign-in, a 60-minute session and two everyday tasks written down step by step. $500 to $900 added to a Tune-Up; $1,500 to $2,500 on its own for a business. It has no page of its own (`/services#ai-ground-rules`) until paid demand shows.

Payment terms: a fixed fee under $1,000 is paid in full when the client signs. Above that, half at signing and half on delivery. Custom builds are paid in three parts: at signing, at design approval and at launch.

## 4. What we don't sell

- Per-user managed IT or a help desk
- An emergency line or live incident response
- Hourly billing or "unlimited" support
- Brochure sites at template prices
- Marketing copy or social media
- Work on systems that hold health records covered by HIPAA
- Paid work for households
- A client portal, a chatbot, an admin screen for inquiries or automated text messages, in any phase

When one of those is what a caller needs, Hunter says so on the call. When an IT provider is the right fit, he helps the client choose one and takes no referral fee.

## 5. How clients arrive

| Step | What happens | Where |
| --- | --- | --- |
| 1 | A visitor reads an offer page or uses a free tool. The Email Spoofing Check adds one next-step line only to a result with a gap | `/ministries`, `/offices`, `/services`, `/email-check` |
| 2 | Three short steps: what they need, about the organization, how to reach them. Choosing "Something is wrong right now" goes straight to `/urgent` | `/start-a-project` (`?for=` records the source page) |
| 3 | Hunter gets every answer by email; the visitor gets a short auto-reply in his voice; the inquiry is stored | Resend, then the `project_inquiries` table |
| 4 | The thank-you page offers a call: 20 minutes, or 45 for website, app or AI work | `/start-a-project/thanks`, Cal.com |
| 5 | Anyone who didn't book gets a personal reply by the end of the next business day | Hunter, by hand |
| 6 | Reminders before the call | Cal.com |
| 7 | The evening before, an outside check of the organization's domain | Hunter, with the site's own Email Spoofing Check |
| 8 | The call | Hunter |
| 9 | A fixed price in writing by the end of the next business day after the call, with a one-page summary a board or partner can read | A hosted proposal tool |
| 10 | Follow-up, timed to the board or partner's decision date | The tool's reminders, then Hunter |
| 11 | Signature and the first payment in one step; the payment holds the start date | The studio's own Stripe account |
| 12 | A welcome email within one business day, then kickoff | Hunter |
| 13 | Close-out: a walkthrough, Hunter's access removed and confirmed in writing, the care plan offered, a review requested | Hunter |

Two other ways in stay open: plain email to Hunter, and the message form at `/contact`. A phone number that takes calls and texts appears on the site once it exists.

Client money never touches the membership Stripe account. The membership webhook treats every completed checkout session as a membership purchase, so deposits, balances and care plans go through a separate studio Stripe account, by the proposal tool's payment step or a Stripe Invoice. No Payment Links on the membership account, ever.

## 6. What stays free, what is paused

**Free and live, maintained but not expanded:** the Threat Check, the Email Spoofing Check, the Clear Path, the Home map, the Cyber Audit quick check, the step pages, the library (threats, guides, digital sovereignty, toolkit, glossary, controls) and the free tools hub at `/tools`. They are proof of how Hunter thinks about the work. Every library URL is preserved.

**Paused: Verified.** No public page names it. `lib/verified/` and its validator section stay exactly as they are, and nothing new is built for it. Paused with it is everything the November plan was bringing back: insurance carrier mapping, neutral vendor security facts, the legal industry track and the 17-control baseline.

**Paused as a growth product: the membership.** Existing members keep everything they bought, and member tools stay behind sign-in at the same URLs. Joining is promoted nowhere. `/pricing` still works, is noindex and out of the sitemap, and must never move or redirect. Whether new checkouts stay open after Mar 15, 2027 is decided at the review.

## 7. Operating limits

- Hunter has 10 to 15 side hours a week. By day he builds healthcare software, so studio work happens on evenings and weekends.
- The only response promise is "a reply by the end of the next business day". Never same day, never 24/7, never right away.
- There is no emergency line. `/urgent` sends people to their bank, their insurer and their IT provider first, and says plainly that Hunter comes last.
- No more than two active projects at a time. The site states capacity in one line Hunter edits (`STUDIO.capacity`).
- No work on systems that hold health records covered by HIPAA.
- The platform gets maintenance only: security updates and nothing new.

## 8. Access and independence rules

How a client's access is handled, on every engagement:

1. Hunter never handles money, card data or bank details.
2. Only the client's point person can change where deposits and payments go.
3. Hunter signs in with his own named account, or with the point person sitting beside him.
4. He never asks for a password by email or text. A message like that with his name on it isn't from him.
5. Before any change that could interrupt email or the website, the point person hears about it and picks the time.
6. When the work is done, Hunter removes his own access and confirms it in writing.

Independence: Hunter sells his own time and his own tools. No referral fees, no affiliate links, no sponsorships. When a local incident-response or IT partner is listed on `/urgent`, it is unpaid in both directions and the page says so; until one exists, the page tells people to call a local IT provider. Verified is never issued to an organization Hunter did hands-on work for. Say "Verified" and "checked evidence", never "certified".

## 9. The 90-day test

The Ministry Tune-Up test that began on Dec 15, 2026 widens to the whole studio. The review stays Mar 15, 2027.

What gets measured:

- On the site, three analytics events with bucketed props only: `intake_started`, `intake_submitted` and `call_booked` (the reason is recorded in `lib/analytics.js`).
- Off the site, by hand in `project_inquiries`: each inquiry's status (booked, called, proposal sent, won, lost, no reply), the signed value, whether a care plan was taken, the hours the work actually took and the board's decision date.

From those come the numbers the review needs: conversion at each step from offer page to signature, delivery hours per tier, the care-plan attach rate, the share of inquiries that chose "not sure", and the days from proposal to approval.

The review on Mar 15, 2027: if at least one client has paid, the studio stays and the prices are reset against real delivery hours. If no one has paid, the studio pages come down and the site returns to free tools and library only. The analytics event list is reviewed at the same time, and anything that no longer informs a decision is retired.

## 10. Writing standards

Enforced everywhere, including code comments.

- No em dashes, ever.
- No groups of three for rhythm, and no staccato sentence patterns.
- No AI filler such as "robust", "comprehensive" or "in today's digital landscape".
- Active voice, plain English, short paragraphs. A warm expert voice, never salesy.
- Headings, labels and buttons never end with a period.
- No statistic without a named, dated source. The studio pages carry no sources, so they carry no statistics.
- "IT provider" or "outside IT company", never "MSP".
- Public pages speak as "we". The homepage bio, the About page and the bio beside his photo say, in Hunter's first person, that the "we" is one person. His name stays out of heroes, H1s, H2s and page titles. Every email is first person. Never invent a team (decision of Dec 17, 2026).
- Write like a person: contractions, mixed sentence length, concrete examples, no contrast formulas ("not just X"), no colon reveals and no slogan readouts.
- The response promise is always "by the end of the next business day".
- Say what AI does, what it never does, and who signs. Never "AI-powered", "human in the loop", "leveraging AI", "supercharged", "10x" or "the future of", and never claim that AI makes the work safer.
- Apps are "first apps in progress". Never "apps we've shipped", and no App Store badge.
- The current employer is never named. Past employers are described, never named.
- Never type a price into copy: name it by token from `lib/content/studio.js`.

## 11. Decisions log

| Decision | Status |
| --- | --- |
| Data Hygienics becomes Hunter Montell's studio for US small businesses and nonprofits, including churches and ministries. The name, domain and logo stay. Launch offers: the Tech & Security Tune-Up (Ministry and Office), the Keep the Keys care plan, website rescue and setup, and AI Ground Rules. The founder's full name, photo and story return to the site, reversing the Nov 24 removal and the "Hunter only" rule. The free tools and library stay live. Verified is paused, and with it the insurance layer, vendor facts and legal track the November business plan was bringing back. Existing members keep what they bought; membership is no longer promoted. `studio-plan-2026.md` governs from this date. The Ministry Tune-Up test widens to the whole studio; the review stays Mar 15, 2027 | Decided Dec 15, 2026 |
| The site speaks as "we" and reads like a person wrote it. Hunter's name leaves the homepage hero; the homepage bio ("The \"we\" is one person") and the About page say the "we" is him. This replaces the third-person naming rules from the Dec 2026 marketing review. Emails stay first person. No invented team. Churches stay named on the Ministry Tune-Up and where they do a job; elsewhere the audience is "nonprofits and small businesses" | Decided Dec 17, 2026 |
