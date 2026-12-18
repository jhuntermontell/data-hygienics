# Open source password, sign-in, breach-exposure and backup tools for 1 to 50 staff organizations (as of December 17, 2026)

Method note: licenses, archive status, last push and latest release were read from the GitHub API (`gh api repos/<repo>`, `/license`, `/releases/latest`) on 2026-12-17, so those facts come straight from the repositories. Where GitHub reported `NOASSERTION`, the LICENSE file itself was read. Pricing comes from vendor pages where they loaded; where only third-party sites had a figure, that is flagged. About 20 tool calls in total, so some questions remain open (see Gaps).

Repository facts table (GitHub API, 2026-12-17):

| Repo | License (SPDX, from LICENSE file) | Archived | Last push | Latest release |
|---|---|---|---|---|
| bitwarden/server | AGPL-3.0 default; `/bitwarden_license` dir under proprietary Bitwarden License v1.0 | no | 2026-12-17 | v2026.11.4 (2026-12-15) |
| dani-garcia/vaultwarden | AGPL-3.0 | no | 2026-12-13 | 1.37.5 (2026-11-01) |
| passbolt/passbolt_api | AGPL-3.0 | no | 2026-12-10 | v5.19.0 (2026-12-10) |
| keepassxreboot/keepassxc | GPL-2.0-or-later or GPL-3.0 (COPYING: "version 2 or (at your option) version 3") | no | 2026-12-15 | 2.8.0 (2026-10-21) |
| psono/psono-server (GitHub mirror) | Apache-2.0 | no | 2026-12-16 | no GitHub releases or tags (project is developed on GitLab) |
| protonpass/proton-pass-common | GPL-3.0 | no | 2026-12-16 | 2.5.0 (2026-12-16) |
| goauthentik/authentik | MIT for core and client JS; `authentik/enterprise/` under a separate enterprise license; website CC BY-SA 4.0 | no | 2026-12-17 | 2026.11.1 (2026-12-17) |
| keycloak/keycloak | Apache-2.0 | no | 2026-12-17 | 26.8.3 (2026-12-15) |
| authelia/authelia | Apache-2.0 | no | 2026-12-17 | v4.39.28 (2026-09-17) |
| zitadel/zitadel | AGPL-3.0 | no | 2026-12-17 | v4.22.1 (2026-12-16) |
| kanidm/kanidm | MPL-2.0 | no | 2026-12-17 | v1.12.4 (2026-12-15) |
| alcionai/corso | Apache-2.0 | **yes (archived)** | 2024-10-11 | v0.19.0 (2024-02-06) |
| GAM-team/GAM | Apache-2.0 | no | 2026-12-17 | v7.56.04 (2026-12-14) |
| GAM-team/got-your-back | Apache-2.0 | no | 2026-11-10 | v1.97 (2026-09-29) |
| rclone/rclone | MIT | no | 2026-12-17 | v1.76.1 (2026-12-09) |
| imapsync/imapsync | "NO LIMIT PUBLIC LICENSE Version 0/0" (SPDX NLPL) | no | 2026-12-11 | no GitHub releases |
| restic/restic | BSD-2-Clause | no | 2026-12-08 | v0.20.0 (2026-11-19) |
| kopia/kopia | Apache-2.0 | no | 2026-12-17 | v0.23.1 (2026-06-16) |
| borgbackup/borg | BSD-3-Clause | no | 2026-12-17 | 1.4.5 (2026-07-18) |
| duplicati/duplicati | MIT, except a `proprietary/` directory under its own license (open-core) | no | 2026-12-17 | v2.4.1.2 stable (2026-11-30) |
| uroni/urbackup_backend | AGPL-3.0 | no | 2026-12-15 | 2.5.39 (2026-12-15) |
| jhaals/yopass | Apache-2.0 | no | 2026-12-17 | 17.1.0 (2026-12-17) |
| PrivateBin/PrivateBin | Zlib (bundled libs GPL-2.0, BSD-3, MIT, Apache, CC-BY) | no | 2026-12-17 | 2.1.1 (2026-11-04) |
| onetimesecret/onetimesecret | MIT | no | 2026-12-17 | v0.26.21 (2026-11-23) |
| 2factorauth/twofactorauth (2fa.directory data) | MIT (for 2021 onward per LICENSE.md) | no | 2026-12-10 | data repo, last tagged release v4.0 in 2021; commits ongoing |
| 2factorauth/passkeys (passkeys data) | CC-BY-4.0 | no | 2026-12-01 | n/a |
| ScottHelme/passkeys-directory | CC-BY-4.0 | no | 2026-07-26 | n/a |
| HaveIBeenPwned/PwnedPasswordsAzureFunction | BSD-3-Clause | no | 2026-06-30 | no releases |

Source for every row: GitHub REST API, e.g. [bitwarden/server](https://github.com/bitwarden/server), [vaultwarden](https://github.com/dani-garcia/vaultwarden), [corso](https://github.com/alcionai/corso), [imapsync](https://github.com/imapsync/imapsync), [authentik](https://github.com/goauthentik/authentik), [duplicati](https://github.com/duplicati/duplicati).

## Password managers: is self-hosting ever right for a 10-person office, and what do the commercial plans cost?

### Takeaway
For a 10 to 25 person office with no IT staff, the honest recommendation is a hosted, zero-knowledge commercial plan in the client's own name (Bitwarden Teams at $4/user/month is the cheapest verified list price, and its clients and most of its server are open source). Self-hosting Bitwarden or Vaultwarden for clients (use 4) makes the studio the single point of failure for every client's keys, which contradicts the custody promise; Vaultwarden in particular is unofficial and keeps producing authorization CVEs.

### Cited Findings
- Bitwarden server: default license AGPL-3.0; code under `/bitwarden_license` is under the proprietary Bitwarden License v1.0; no trademark grant — [bitwarden/server LICENSE.txt](https://github.com/bitwarden/server/blob/main/LICENSE.txt)
- Bitwarden Teams: $4.00/user/month billed annually, unlimited users; includes shared credentials, event logs, directory sync/SCIM, Duo two-step, account-wide Send, personal emergency access; **no self-host option** — [Bitwarden business pricing](https://bitwarden.com/pricing/business/)
- Bitwarden Enterprise: $6.00/user/month billed annually; adds self-hosting, SSO integration, enterprise policies, custom roles, an "account recovery workflow", and free Families plans for all users — [Bitwarden business pricing](https://bitwarden.com/pricing/business/)
- Bitwarden's pricing page mentions no nonprofit discount. Third-party sites claim 25% or 50% for nonprofits via sales, with no official confirmation found — [Bitwarden pricing](https://bitwarden.com/pricing/business/); [Acciyo (claims 50%)](https://www.acciyo.com/bitwarden-for-non-profits-the-ultimate-guide-to-secure-affordable-password-management/); [CostBench (hedged)](https://costbench.com/software/password-management/bitwarden/discounts/)
- Vaultwarden: AGPL-3.0, very active (latest 1.37.5, 2026-11-01; ~72.8k stars), unofficial reimplementation of the Bitwarden server API — [vaultwarden repo](https://github.com/dani-garcia/vaultwarden)
- Vaultwarden audit: Germany's BSI (CAOS project) published a partial static/dynamic test of v1.30.3 in June 2024, done by MGM Security Partners, which found medium and high severity server vulnerabilities, since fixed — [heise](https://heise.de/-9982432); [Vaultwarden wiki Audits](https://raw.githubusercontent.com/wiki/dani-garcia/vaultwarden/Audits.md)
- Later Vaultwarden advisories: user/admin impersonation via a crafted authorization request (fixed in 1.32.5); refresh tokens not invalidated on security stamp rotation (fixed in 1.35.5); further authorization issues before 1.35.4 and 1.35.5; CVE-2026-27801 affecting 1.35.4 and earlier — [GitLab advisory DB](https://advisories.gitlab.com/pkg/cargo/vaultwarden); [FreeBSD VuXML](https://vuxml.freebsd.org/freebsd/4594110e-1151-11f1-b3f8-8447094a420f.html); [Snyk](https://security.snyk.io/vuln/SNYK-RUST-VAULTWARDEN-16725008); [NCSC-NL](https://vulnerabilities.ncsc.nl/csaf/v2/2026/cve-2026-27801.json)
- Passbolt: Community Edition is AGPL-3.0, "Free forever", unlimited users, self-hosted only (on-prem, Docker, VM); Pro $4.9/user/month billed annually, 10-user minimum; Enterprise custom; nonprofit contact link but no stated discount — [Passbolt pricing](https://www.passbolt.com/pricing); [passbolt_api](https://github.com/passbolt/passbolt_api)
- KeePassXC: GPL-2.0-or-later/GPL-3.0, latest 2.8.0 (2026-10-21), active — [keepassxc COPYING](https://github.com/keepassxreboot/keepassxc)
- Psono server: Apache-2.0 on the GitHub mirror; no releases on GitHub (developed on GitLab), small community (114 stars) — [psono-server](https://github.com/psono/psono-server)
- Proton Pass: shared core library `proton-pass-common` is GPL-3.0, released 2026-12-16 — [proton-pass-common](https://github.com/protonpass/proton-pass-common)
- Proton nonprofit: "reduced pricing" on Mail, Drive, VPN and Pass for Business for "registered nonprofit organizations with proper documentation"; no percentage published; apply via sales — [Proton nonprofit discount](https://proton.me/business/nonprofit-discount)
- Proton Pass business list prices are reported by G2 as Pass Essentials $1.99, Pass Professional $4.85 per user/month; Tekpon reports Essentials $4.99 and a 3-user minimum. Third-party, conflicting — [G2](https://www.g2.com/products/proton-pass-for-business/pricing); [Tekpon](https://tekpon.com/software/proton-pass/pricing/)
- 1Password nonprofit page: eligible organizations "may receive one-time credit, discounted accounts, or a similar type of support"; no percentage, no plan names; apply via form — [1Password for non-profits](https://1password.com/for-non-profits/)
- 1Password Teams Starter Pack: $2.49/user/month billed yearly with a 10-user figure on one 1Password page; a promo page shows $2.99 first year then $3.99. An older community staff reply said nonprofit pricing was 50% of Teams retail. Business price not verified (aggregators say $7.99 to $10.99) — [1Password pricing (IT)](https://1password.com/it/teams/pricing/); [1Password promo](https://1password.com/promo/privacy/business/); [1Password community](https://1password.community/discussion/comment/597523)
- Keeper: nonprofit page advertises "a special 10% discount to all qualified organizations"; Business Starter list price not confirmed (deal sites: $10 list, $7 promo, 5-user minimum; Capterra says $2) — [Keeper nonprofit](https://www.keepersecurity.com/nonprofit-discount.html); [TechRadar](https://www.techradar.com/pro/keeper-is-securing-your-passwords-and-accounts-for-less-grab-a-huge-50-percent-off-personal-and-family-plans-and-30-percent-off-business-starter-plans)
- Dashlane: support says it no longer sells Starter, Team or Standard to new customers; Standard base price $30/month for 10 seats billed annually for existing customers; 10% nonprofit discount on professional plans (TechSoup NZ says only the Business plan qualifies) — [Dashlane FAQ on plan changes](https://support.dashlane.com/hc/en-us/articles/31782961614738-FAQ-about-the-changes-to-Starter-and-Standard-plan-pricing); [Dashlane support nonprofit](https://support.dashlane.com/hc/en-us/articles/202665962); [TechSoup NZ](https://www.techsoup.net.nz/node/191194)

### Inferences
- Cost at list (annual): Bitwarden Teams 10 users = $480/yr, 25 users = $1,200/yr; Bitwarden Enterprise 10 = $720/yr, 25 = $1,800/yr; Passbolt Pro 10 = $588/yr, 25 = $1,470/yr. 1Password, Keeper, Dashlane and Proton must be quoted.
- Uses 3 and 4: AGPL obliges offering source to network users of a modified server. Running unmodified Vaultwarden or Bitwarden for clients triggers no disclosure, but use 4 makes the studio the operator of every client's vault: backups, TLS, patching each CVE within days, and the "what if the person running it disappears" case. With a part-time, no-24/7 operator, a self-hosted vault going down during a client's emergency is the exact failure the custody promise is meant to prevent. Hosted Bitwarden, 1Password or Proton in the client's name passes the "studio disappears" test; self-hosted by the studio does not.
- Self-hosting inside the client's own account (use 3) only makes sense where the client has someone to patch it; for no-IT clients, patch burden is roughly 1 to 2 hours a month per instance plus incident response (estimate, not sourced).
- Ownership transfer: the features that matter are an organization owned by a client staff email (not the helper's), at least two client owners, Bitwarden's account recovery (Enterprise only per its page) or 1Password's admin recovery, and personal emergency access. On Bitwarden Teams, account recovery is not listed, so a staff member who forgets their master password loses their personal items; shared collections survive because the organization owns them.
- KeePassXC with a shared file (on the client's OneDrive or Google Drive) is the zero-cost, zero-server fallback for 1 to 3 person churches, but has no per-user revocation: removing someone means rotating every shared secret.

### Gaps
- No official Bitwarden nonprofit discount page confirmed this session; 25% vs 50% claims are third-party only.
- 1Password Business, Keeper Business Starter and Proton Pass Professional current list prices not verified on vendor pages (pages did not render prices).
- Passkey storage status in each manager as of December 2026 (Bitwarden, 1Password, Proton, KeePassXC, Passbolt) not checked this session.
- Psono health beyond the GitHub mirror (GitLab release cadence) and any Psono audit not checked.
- Whether Bitwarden self-host still requires a paid license file for organization features was not re-verified.

## Passkeys: Microsoft 365 and Google Workspace status, and open datasets for an MFA/passkey inventory

### Takeaway
Both suites now support passkeys for staff: Microsoft made passkey profiles and synced passkeys generally available from March 2026 and began making passkeys the default Entra sign-in from September 1, 2026; Google lets admins allow passkeys to skip passwords and restrict them to hardware keys. Open datasets that list which services support 2FA and passkeys exist under MIT and CC-BY-4.0, which permits reuse in a studio tool with attribution.

### Cited Findings
- Microsoft Message Center MC1221452: Entra passkey profiles and synced passkeys reached general availability starting March 2026 — [MC1221452 via mc.merill.net](https://mc.merill.net/message/MC1221452/v/2026-03-02T18-05-11-52Z); [Help Net Security](https://www.helpnetsecurity.com/2026/01/26/microsoft-auto-enable-entra-id-passkeys/)
- Microsoft security blog: passkeys begin rolling out as the default authentication method in Entra ID on September 1, 2026 — [Microsoft Security blog, 2026-07-13](https://microsoft.com/en-us/security/blog/2026/07/13/microsoft-entra-id-security-updates-passkeys-are-the-default-authentication-method-in-entra-id/); [ITPro](https://www.itpro.com/security/microsoft-entra-id-passkey-default-authentication-dealine-september-2026)
- Entra registration campaigns can now nudge users to register passkeys, replacing Authenticator as the default nudged method — [heise](https://heise.de/-11215507)
- Authenticator-app passkey phase dates in MC1450133 are internally inconsistent (January 2026 vs January 2027) — [MC1450133](https://mc.merill.net/message/MC1450133)
- Google Workspace: admins enable "skip passwords" passkeys under Security > Authentication > Passwordless; users don't need 2SV for it; a passkey doesn't turn on 2SV by itself; admins can restrict to "passkeys on hardware security keys only" — [Google Workspace Admin Help](https://knowledge.workspace.google.com/admin/users/allow-users-to-skip-passwords-at-sign-in?authuser=0); [Set up 2SV](https://support.google.com/a/answer/175197)
- Google Credential Provider for Windows now supports FIDO2 security keys as a second factor at Windows sign-in (2026-07-13) — [Workspace Updates](https://workspaceupdates.googleblog.com/2026/07/google-credential-provider-for-windows-now-supports-FIDO2-compliant-physical-security-keys-as-a-second-factor-for-authentication.html)
- 2fa.directory data (2factorauth/twofactorauth): MIT for content from 2021 onward, commits through 2026-12-10 — [twofactorauth LICENSE.md](https://github.com/2factorauth/twofactorauth)
- Passkey support datasets: 2factorauth/passkeys is CC-BY-4.0 (pushed 2026-12-01); ScottHelme/passkeys-directory is CC-BY-4.0 (pushed 2026-07-26); 2factorauth/passkeys.2fa.directory site code is GPL-3.0 — [2factorauth/passkeys](https://github.com/2factorauth/passkeys); [ScottHelme/passkeys-directory](https://github.com/ScottHelme/passkeys-directory)

### Inferences
- A static "which of your accounts support passkeys or app-based 2FA" checker on the studio's site can bundle the MIT and CC-BY-4.0 datasets at build time (attribution required for CC-BY), run entirely in the browser, and store nothing, matching the existing local-first pattern.
- For engagements, the Entra and Google admin consoles already report passkey enrollment, so no third-party tool is needed for the identity provider itself.

### Gaps
- Which repo backs the passkeys.directory website (Bitwarden-run) and its license was not confirmed; the ScottHelme repo may or may not be it.
- Whether Microsoft 365 Business Basic/Standard/Premium tiers get every Entra passkey feature (some may need Entra P1, included in Business Premium) not verified.
- No Google setting found that forces passkeys as the 2SV method for all users.

## Single sign-on and identity: Authentik, Keycloak, Authelia, Zitadel, Kanidm versus Entra or Google

### Takeaway
All five are healthy and actively released, but none is realistic below 50 staff with no IT staff: each puts the studio or client on the hook for an always-on login server, and if it goes down nobody can sign in. The honest answer is to use the identity provider the client already pays for (Microsoft Entra via Microsoft 365, or Google Workspace) and federate apps to it.

### Cited Findings
- Authentik: MIT core and client JS, separate enterprise license for `authentik/enterprise/`; release 2026.11.1 on 2026-12-17; ~26.7k stars — [authentik LICENSE](https://github.com/goauthentik/authentik)
- Keycloak: Apache-2.0; 26.8.3 on 2026-12-15 — [keycloak](https://github.com/keycloak/keycloak)
- Authelia: Apache-2.0; last release v4.39.28 on 2026-09-17, commits continuing to 2026-12-17 — [authelia](https://github.com/authelia/authelia)
- Zitadel: AGPL-3.0; v4.22.1 on 2026-12-16 — [zitadel](https://github.com/zitadel/zitadel)
- Kanidm: MPL-2.0; v1.12.4 on 2026-12-15 — [kanidm](https://github.com/kanidm/kanidm)
- Bitwarden's SSO integration is Enterprise-only ($6/user/month), showing that SSO into the password manager itself carries a cost even with Entra or Google as the identity provider — [Bitwarden pricing](https://bitwarden.com/pricing/business/)

### Inferences
- Upkeep: a self-hosted identity provider needs patching, certificate renewal, database backups, and a recovery path for the admin account; for no-IT clients this is an always-on dependency the studio cannot cover without 24/7 availability. Estimate 2 to 4 hours a month plus outage risk (unsourced estimate).
- Authentik or Authelia may be reasonable for the studio's own internal apps (use 2), not for clients.
- AGPL (Zitadel) would oblige source disclosure only if the studio modified and hosted it for clients (use 4).

### Gaps
- Published security audits and notable CVEs for these five were not checked this session.
- Entra ID P1 availability in Microsoft 365 Business Premium and nonprofit grants (and Google Workspace for Nonprofits SSO features) not re-verified for December 2026.

## Breach exposure: Have I Been Pwned terms, pricing, domain search and open alternatives

### Takeaway
A free, stateless web check can legally use the Pwned Passwords k-anonymity API with no key, no rate limit and no attribution requirement. Email or domain breach lookups need a paid key, require visible HIBP attribution, require proven domain control for domain search, and the terms don't clearly cover anonymous public visitors typing in any address; Core plans are limited to your own domains, and monitoring clients' domains needs Pro 1 ($379/month billed annually).

### Cited Findings
- Pwned Passwords range API: `GET https://api.pwnedpasswords.com/range/{first 5 SHA-1 chars}`, client compares suffixes locally; no key, no rate limit; "Add-Padding" header available; "no licensing or attribution requirements" — [HIBP API v3 docs](https://haveibeenpwned.com/API/v3)
- Email, paste, domain and stealer-log searches need an `hibp-api-key`; domain search requires the domain to be verified first (DNS, email, file, meta tag), otherwise HTTP 403 — [HIBP API v3 docs](https://haveibeenpwned.com/API/v3)
- Breach and paste data is CC BY 4.0: you "must identify Have I Been Pwned as the source of the data" with a visible link — [HIBP API v3 docs](https://haveibeenpwned.com/API/v3)
- Terms of Use: Pwned Passwords and breach catalogue endpoints usable for "any lawful purpose, including within commercial products"; making the Services or data available "as a product in its own right" is prohibited; an exception allows querying emails supplied by your own users or customers and showing results in your product; unverified domain searches for "vendor due diligence or risk scoring" only under Enterprise; k-anonymity email searches must "immediately discard all suffixes that do not correspond" — [HIBP Terms of Use](https://haveibeenpwned.com/TermsOfUse)
- Plans (effective monthly on annual billing): Core 1 $4.39 ($52.68/yr, 10 RPM, 1 domain, up to 25 breached addresses); Core 2 $21.59 ($259.08/yr, 50 RPM, 3 domains, 100 addresses); Core 3 $36.99 ($443.88/yr, 5 domains, 500 addresses); Core 4 $159; Core 5 $319; Pro 1 $379 ($4,548/yr, 1,000 RPM, 50 domains, stealer logs). Core is limited to your own domains; Pro is needed to monitor domains for third parties. Free tier: monitoring of domains with up to 10 breached addresses. No nonprofit pricing mentioned — [HIBP Subscription](https://haveibeenpwned.com/Subscription)
- The old Pwned 1 to 5 plans were replaced in late March 2026 by Core, Pro and High RPM — [HIBP support](https://support.haveibeenpwned.com/hc/en-au/articles/15617510034063-What-happened-to-the-old-Pwned-subscription-plans)
- The Pwned Passwords Azure Function source is BSD-3-Clause — [PwnedPasswordsAzureFunction](https://github.com/HaveIBeenPwned/PwnedPasswordsAzureFunction)

### Inferences
- Use 1 (free web check): Pwned Passwords via k-anonymity is safe to build, and hashing can happen in the visitor's browser so the password never reaches the studio's server. An anonymous public email lookup is a gray area under the terms (the "own users or customers" exception arguably covers a visitor checking their own address, but the terms also restrict looking up addresses a person did not submit, so there is no verification that the visitor owns it). Safer pattern: link out to haveibeenpwned.com rather than proxy email searches.
- Use 2 (during engagements): each client verifies its own domain in the free HIBP dashboard (free tier covers up to 10 breached addresses; Core 1 at $52.68/yr if more), so the client holds the subscription. The studio monitoring many client domains under its own key would need Pro 1 ($4,548/yr), which is uneconomic for a one-person studio.

### Gaps
- No open source breach-email dataset alternative was evaluated (legally, re-hosting breach data is not advisable; none researched).
- Whether a public "check your own email" widget falls inside the "own users" exception was not confirmed with HIBP.

## Backup of Microsoft 365 and Google Workspace

### Takeaway
There is no maintained, purpose-built open source Microsoft 365 backup: Corso, the main candidate, is archived (last release February 2024). Google Workspace has maintained Apache-2.0 tools (Got Your Back for Gmail, GAM for admin exports), and rclone/imapsync can copy files and mail, but none gives restore-friendly, versioned, monitored backup for a non-technical office. Microsoft 365 Backup ($0.15/GB/month, pay as you go) or a per-user SaaS like Afi (about $3/user/month, nonprofit pricing on request) is the honest recommendation.

### Cited Findings
- Corso ("Free, Secure, and Open-Source Backup for Microsoft 365"): Apache-2.0, **archived**, last push 2024-10-11, last release v0.19.0 2024-02-06 — [alcionai/corso](https://github.com/alcionai/corso)
- Got Your Back (Gmail backup): Apache-2.0, v1.97 on 2026-09-29, commits to 2026-11-10 — [got-your-back](https://github.com/GAM-team/got-your-back)
- GAM (Google Workspace admin CLI): Apache-2.0, v7.56.04 on 2026-12-14 — [GAM](https://github.com/GAM-team/GAM)
- rclone: MIT, v1.76.1 on 2026-12-09 — [rclone](https://github.com/rclone/rclone)
- imapsync: "NO LIMIT PUBLIC LICENSE" (SPDX NLPL), commits to 2026-12-11, no GitHub releases — [imapsync LICENSE](https://github.com/imapsync/imapsync)
- Microsoft 365 Backup: $0.15 per GB per month of protected content, pay as you go through an Azure subscription; no additional licenses or commitments; deleted content kept for a year is still billed — [Microsoft Learn: pricing model](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-pricing); [Microsoft 365 Backup](https://www.microsoft.com/microsoft-365/microsoft-365-backup)
- Afi SaaS Backup: about $3/user/month ($33/user/yr per Capterra; IDrive cites $36/yr), five-user minimum per TechRepublic; pay only for active users; "custom pricing for ... educational/non-profit customers" via sales — [Capterra](https://www.capterra.com/p/179451/Afi-G-Suite-Backup/pricing/); [Afi licensing FAQ](https://afi.ai/docs/platform/licensing/faq/); [TechRepublic](https://www.techrepublic.com/article/news-best-microsoft-365-backup-solutions/)

### Inferences
- Microsoft 365 Backup for a 10-person office with ~500 GB total = about $75/month; 25 people with ~1.25 TB = about $190/month (arithmetic at the list rate). Afi at $3/user: $30/month for 10, $75/month for 25. For small mailboxes Afi is cheaper; Microsoft's option keeps everything inside the client's own tenant and billing, which fits the custody promise.
- GYB/GAM exports are useful as a one-time "take your data with you" export during an engagement (use 2), not as ongoing backup.

### Gaps
- Backupify, Dropsuite, Synology Active Backup for Microsoft 365/Google Workspace, and Google Vault/Takeout were not priced this session.
- No newer open source Microsoft 365 backup project replacing Corso was found (not searched exhaustively).
- Whether Microsoft 365 Backup is available on Business Basic/Standard tenants and its minimums not verified.

## Backup of computers and files: restic, Kopia, BorgBackup, Duplicati, UrBackup versus Backblaze

### Takeaway
All five are maintained; restic (BSD-2), Kopia (Apache-2.0, has a GUI) and Duplicati (MIT core, GUI) are the plausible engines, but each needs someone to watch for failed jobs and test restores. For non-technical offices, Backblaze Computer Backup at $99/computer/year with one-year version history is the realistic default; open source tools fit a studio-run setup only if the care plan includes monitoring.

### Cited Findings
- restic: BSD-2-Clause, v0.20.0 on 2026-11-19 — [restic](https://github.com/restic/restic)
- Kopia: Apache-2.0, last release v0.23.1 on 2026-06-16, commits continuing to 2026-12-17 — [kopia](https://github.com/kopia/kopia)
- BorgBackup: BSD-3-Clause, 1.4.5 on 2026-07-18 — [borg](https://github.com/borgbackup/borg)
- Duplicati: MIT, but a `proprietary/` directory is under its own license and copyright is held by Duplicati Inc. (open-core); v2.4.1.2 stable on 2026-11-30 — [duplicati LICENSE](https://github.com/duplicati/duplicati)
- UrBackup: AGPL-3.0, 2.5.39 on 2026-12-15 — [urbackup_backend](https://github.com/uroni/urbackup_backend)
- Backblaze Computer Backup: Business $99/year per computer, one-year version history, optional Forever retention for a fee; no nonprofit discount on the page — [Backblaze pricing](https://www.backblaze.com/cloud-backup/pricing)

### Inferences
- Backblaze for 10 computers = $990/yr; 25 = $2,475/yr.
- Borg needs an SSH-reachable repository, a poor fit for Windows-heavy offices. UrBackup needs an always-on server (AGPL, so modified hosting for clients triggers source obligations).
- A restore test each quarter is the real cost for any option (estimated 1 hour per client per quarter, unsourced).

### Gaps
- Published audits for restic, Kopia and Duplicati not checked.
- Duplicati Inc.'s paid console pricing and what sits in `proprietary/` not checked.

## Password and document handover: send-once secret tools

### Takeaway
Yopass (Apache-2.0), OneTimeSecret (MIT) and PrivateBin (Zlib) are all actively maintained and encrypt in a way suitable for sending a secret once; Yopass and PrivateBin encrypt in the browser so the server sees only ciphertext. Bitwarden Send is included in Bitwarden Teams, so clients on Bitwarden need no extra tool.

### Cited Findings
- Yopass: Apache-2.0, 17.1.0 released 2026-12-17 — [yopass](https://github.com/jhaals/yopass)
- OneTimeSecret: MIT, v0.26.21 on 2026-11-23 — [onetimesecret](https://github.com/onetimesecret/onetimesecret)
- PrivateBin: Zlib (bundled libraries under GPL-2.0, BSD-3, MIT, Apache and CC-BY), 2.1.1 on 2026-11-04 — [PrivateBin LICENSE.md](https://github.com/PrivateBin/PrivateBin)
- Bitwarden Teams includes "account-wide Send" — [Bitwarden pricing](https://bitwarden.com/pricing/business/)

### Inferences
- Serverless fit: Yopass's server is Go with Memcached or Redis storage and PrivateBin is PHP, and OneTimeSecret is Ruby with Redis, so none runs as-is on serverless Node. The client-side encryption pattern (encrypt in browser, store ciphertext with a time-to-live, delete on first read, key in the URL fragment) is simple enough to rebuild in a Next.js route plus a small database such as Supabase, borrowing Yopass's Apache-2.0 approach with attribution.
- For the studio's own handovers, Bitwarden Send from the client's own organization keeps the secret in the client's custody.

### Gaps
- Runtime and storage requirements of each tool were not re-read from their READMEs this session (Go/PHP/Ruby stacks stated from general knowledge; verify before building).
- Security audits for Yopass, PrivateBin and OneTimeSecret not checked.
