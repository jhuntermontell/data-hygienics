# Licensing, hosting burden and the back-office toolchain for a one-person studio (as of 2026-12-17)

Method note: license texts and latest releases for 20+ repositories were read directly from GitHub on 2026-12-17 (GitHub REST API via authenticated `gh`, `repos/<repo>/contents/LICENSE*` and `releases/latest`). Those are cited to the repository URL. Everything else is cited to the page found. Items marked "(not fetched this session)" rest on well-known license texts whose canonical URL is given but whose wording was not re-read here; treat them as lower confidence. This is not legal advice.

## 1. What each license family requires for the four uses (hosted unmodified, hosted modified, library inside closed web app, paid managed service)

### Takeaway
Permissive licenses (MIT, BSD, Apache-2.0) and file-level copyleft (MPL-2.0) put almost no burden on any of the four uses beyond keeping notices. GPL only bites on distribution, so hosting is free of source duties; AGPL adds a source-offer duty only when you modify and let users interact over a network. The real traps are the source-available licenses (SSPL, BSL, ELv2, FSL, Sustainable Use, Tactical RMM's own license, Commons Clause), several of which bar exactly what a consultant does for pay: hosting for clients, or even being paid to install and configure.

### Cited Findings
- AGPL-3.0 section 13: "if you modify the Program, your modified version must prominently offer all users interacting with it remotely through a computer network ... an opportunity to receive the Corresponding Source of your version." Commentators agree the trigger is modification plus remote interaction; running an unmodified AGPL server creates no section-13 duty — [depproof AGPL explainer](https://depproof.com/licenses/agpl-3.0/); [licenseskill AGPL summary](https://licenseskill.com/licenses/agpl-3.0/); license text at [gnu.org AGPL](https://www.gnu.org/licenses/agpl-3.0.html) (not fetched this session).
- AGPL text as shipped in DocuSeal's repo restates the FSF's own advice: "If your software can interact with users remotely through a computer network, you should also make sure that it provides a way for users to get its source", e.g. a "Source" link in a web app — [docusealco/docuseal LICENSE](https://github.com/docusealco/docuseal/blob/master/LICENSE).
- AGPL allows charging: "You may charge any price or no price for each copy that you convey, and you may offer support or warranty protection for a fee" (section 4, read in repo copy) — [docusealco/docuseal LICENSE](https://github.com/docusealco/docuseal/blob/master/LICENSE).
- Where lawyers and companies differ: many companies forbid AGPL code by internal policy even though the network clause only triggers on modification plus network exposure — [encore.dev Valkey vs Redis](https://encore.dev/articles/valkey-vs-redis); [basekv on Redis AGPL](https://basekv.com/articles/redis-agpl-license-explained); one commentator calls AGPL "radioactive by design" — [The Build](https://thebuild.com/blog/the-agpl-radioactive-by-design/). Whether calling an AGPL program as a separate network service from your own closed app makes your app a "work based on" it is the contested point; the common reading is that separate processes talking over a network are not combined works, but no court ruling was found.
- SSPL: Wikipedia summarises that SSPL extends copyleft to the whole stack used to offer the program as a service and that OSI did not approve it (MongoDB withdrew it from OSI review) — [Wikipedia: Server Side Public License](https://en.wikipedia.org/wiki/Server_Side_Public_License).
- Business Source License, Terraform example (read in repo): licensor IBM; production use allowed "provided Your use does not include offering the Licensed Work to third parties on a hosted or embedded basis in order to compete with IBM Corp.'s paid version(s)". A "competitive offering" is one offered on a paid basis "including through paid support arrangements" that "significantly overlaps" IBM's paid versions; "Products that are not provided on a paid basis are not competitive" — [hashicorp/terraform LICENSE](https://github.com/hashicorp/terraform/blob/main/LICENSE). Implication: a consultant running Terraform from a laptop to configure a client's cloud is not offering a competing product; hosting a paid Terraform-runner service for clients might be.
- Functional Source License (Sentry, FSL-1.1-Apache-2.0, read in repo): any purpose is permitted except a "Competing Use", meaning making the software available to others in a commercial product or service that substitutes for it, substitutes for another of the licensor's products, or offers substantially similar functionality; internal use is explicitly permitted. Each version converts to Apache-2.0 later (the "Future License") — [getsentry/sentry LICENSE.md](https://github.com/getsentry/sentry/blob/master/LICENSE.md).
- Sustainable Use License (n8n, read in repo): "You may use or modify the software only for your own internal business purposes or for non-commercial or personal use. You may distribute the software or provide it to others only if you do so free of charge for non-commercial purposes." Files containing ".ee." need a separate enterprise license — [n8n-io/n8n LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md). Implication: a studio hosting n8n workflows for paying clients falls outside the grant; installing n8n in a client's own account for the client's internal business purposes appears to be the client's own internal use, but whether the consultant's paid setup work is "providing it to others" is not settled by the text.
- Tactical RMM License v1.0 (read in repo) says plainly "The Tactical RMM License is not an open-source software license." Hosting to "monitor and manage in-house networks/systems and/or customer networks/systems is permitted", but it may not be used in any other commercial service, listing "a SaaS service", "managed hosting", and "the offering of installation and/or configuration services", and "The prior written approval of AmidaWare LLC must be obtained for all commercial use and/or for-profit service use." "Tactical RMM" is a trademark of AmidaWare LLC — [amidaware/tacticalrmm LICENSE.md](https://github.com/amidaware/tacticalrmm/blob/develop/LICENSE.md). Consequence: an MSP may run it to manage its own customers, but a consultant charging to install and configure Tactical RMM inside a client's account needs AmidaWare's written approval.
- Open WebUI License (read in repo): BSD-3 plus clause 4, which bars "altering, removing, obscuring, or replacing any 'Open WebUI' branding" unless the deployment has at most 50 end users in any rolling 30 days, written permission, or an enterprise license; versions up to v0.6.5 remain BSD-3 — [open-webui/open-webui LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE); [Open WebUI license docs](https://docs.openwebui.com/license/). Nixpkgs treats it as non-free — [ORNL nixpkgs mirror commit](https://code.ornl.gov/nix/nixpkgs/-/commit/ac3ae15f554aadd84e29c7c0a73b9fa54f568721).
- Bitwarden server: AGPL-3.0 by default, Bitwarden License v1.0 only in `/bitwarden_license`; "No grant of any rights in the trademarks, service marks, or logos of Bitwarden", use must follow its Trademark Guidelines — [bitwarden/server LICENSE.txt](https://github.com/bitwarden/server/blob/main/LICENSE.txt). Vaultwarden (the Rust reimplementation) is AGPL-3.0 — [dani-garcia/vaultwarden](https://github.com/dani-garcia/vaultwarden).
- Elastic: default code is triple-licensed AGPLv3-only / SSPL v1 / Elastic License 2.0, and x-pack code is ELv2 only — [elastic/elasticsearch LICENSE.txt](https://github.com/elastic/elasticsearch/blob/main/LICENSE.txt). ELv2's core limit (not fetched this session) is that you may not provide the software to third parties as a hosted or managed service — see [elastic.co licensing FAQ](https://www.elastic.co/licensing/elastic-license/faq).
- CockroachDB now ships under a proprietary "CockroachDB Software License" (read in repo, acceptance-on-use, limited modification rights) — [cockroachdb/cockroach LICENSE](https://github.com/cockroachdb/cockroach/blob/master/LICENSE).
- Fleet: MIT outside `ee/`; `ee/` under its own license; docs CC BY-SA 4.0 — [fleetdm/fleet LICENSE](https://github.com/fleetdm/fleet/blob/main/LICENSE).
- Commons Clause, MPL-2.0, MIT/BSD/Apache-2.0, CC0/CC BY: not re-read this session. Known positions (lower confidence): MIT/BSD require keeping the copyright and license notice; Apache-2.0 adds NOTICE file retention, a patent grant and a statement of changes; MPL-2.0 requires source for modified MPL files only when you distribute them, and hosting is not distribution ([MPL 2.0 FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/)); Commons Clause forbids selling the software or a service whose value derives substantially from it ([commonsclause.com](https://commonsclause.com/)); CC0 waives rights; CC BY requires attribution.

Per-use matrix (derived from the findings above; (iii) means calling as a library in a closed Next.js server):

| License | (i) host unmodified for clients | (ii) host modified | (iii) library in closed web app | (iv) paid managed service |
|---|---|---|---|---|
| MIT / BSD | Fine | Fine | Fine, keep notice | Fine |
| Apache-2.0 | Fine | Fine | Fine, keep NOTICE, mark changes | Fine |
| MPL-2.0 | Fine | Fine (no distribution) | Fine; modified MPL files shared only if distributed | Fine |
| GPL-2/3 | Fine | Fine (no distribution) | Fine on server; distributing the app to users (e.g. client JS) is the risk | Fine |
| AGPL-3.0 | Fine, no source duty | Must offer source of your modified version to users | Contested; keep it a separate service | Allowed; source duty if modified |
| SSPL | Allowed internally | Allowed internally | Allowed | Must release the whole service stack |
| BSL (Terraform) | Allowed unless competing paid hosted offering | Same | Same | Not if it competes with licensor's paid product |
| ELv2 | Internal OK | Internal OK | OK | Prohibited as hosted/managed service |
| FSL | OK unless Competing Use | Same | Same | Not if it substitutes for licensor's product |
| Sustainable Use (n8n) | Only for own internal business | Same | Not for commercial product | Prohibited |
| Tactical RMM v1.0 | Permitted to manage customers | Permitted to manage customers | n/a | Prohibited, including paid install/config, without written approval |
| Open WebUI | OK, keep branding over 50 users | Same | n/a | OK, keep branding |

### Inferences
- For a consultant, the safest pattern is (3), installing in the client's own account, under permissive or GPL/AGPL licenses, unmodified. Then the client is the operator and licensee, and AGPL never triggers because nothing is modified.
- Tactical RMM and n8n are the two widely used "open" tools whose licenses most directly hit a paid consultant: one bars paid installation services, the other bars commercial provision to others.
- For the studio's own Next.js site (use 1), MIT/BSD/Apache/MPL engines are trouble-free; AGPL engines are fine only if unmodified and run as a separate process, and even then the "Source" link is good practice.

### Gaps
- Did not re-read FSF's AGPL FAQ, OSI's statement on SSPL, Software Freedom Conservancy commentary, or the ELv2 and Commons Clause texts this session; cited canonical URLs only.
- No case law found on whether an AGPL program called over HTTP from closed code makes the caller a derivative work.
- DocuSeal is reported by third parties to add section-7 terms (attribution) to AGPL; the repo LICENSE read here showed only stock AGPL text, so any added terms live elsewhere (e.g. README or source headers) and were not found.

## 2. License changes 2023 to 2026 that make "open source" labels out of date

### Takeaway
The direction of travel is mixed: several projects went source-available (HashiCorp, Redis 2024, Open WebUI, CockroachDB, Tactical RMM long before), a few came back to AGPL (Elastic 2024, Redis 8 in 2025), one changed shape entirely (Cal.com split off an MIT "Cal.diy"), and MinIO's community edition was archived. Check the license at the version you deploy.

### Cited Findings
- HashiCorp/IBM: Terraform 1.6.0 and later under BSL with IBM as licensor — [hashicorp/terraform LICENSE](https://github.com/hashicorp/terraform/blob/main/LICENSE). OpenTofu is the open fork; latest release v1.13.12 on 2026-12-17 — [opentofu/opentofu releases](https://github.com/opentofu/opentofu/releases).
- Redis: BSD to RSALv2/SSPL in 2024; Valkey forked from 7.2.4 under the Linux Foundation; Redis 8 (GA 1 May 2025) added AGPLv3 as a third choice — [encore.dev](https://encore.dev/articles/valkey-vs-redis); confirmed in repo: "Starting with Redis 8 ... (a) RSALv2; or (b) SSPLv1; or (c) AGPLv3. Redis Open Source 7.2 and prior releases remain subject to the BSDv3" — [redis/redis LICENSE.txt](https://github.com/redis/redis/blob/unstable/LICENSE.txt). Valkey is BSD-3-Clause (GitHub API, 2026-12-17) — [valkey-io/valkey](https://github.com/valkey-io/valkey).
- Elastic added AGPLv3 on 29 Aug 2024 alongside ELv2 and SSPL — [Wikipedia list of formerly open-source software](https://en.wikipedia.org/wiki/List_of_formerly_open-source_or_free_software); [licenseware summary of Elastic blog](https://wiki.licenseware.io/catalog/sources/elastic-elasticsearch-is-open-source-again-elastic-blog/); repo confirms triple license — [elastic/elasticsearch LICENSE.txt](https://github.com/elastic/elasticsearch/blob/main/LICENSE.txt).
- MinIO: AGPLv3 since 2021; in 2025 management UI and LDAP/OIDC were removed from community edition, then "maintenance mode" in Dec 2025, source-only — [Blocks and Files, Jun 2025](https://blocksandfiles.com/2025/06/19/minio-removes-management-features-from-basic-community-edition-object-storage-code/); [InfoQ, Dec 2025](https://infoq.com/news/2025/12/minio-s3-api-alternatives/). The GitHub repo is now archived (archived=true; last community release RELEASE.2025-10-15) — [minio/minio](https://github.com/minio/minio). A blog says it was marked "no longer maintained" on 12 Feb 2026 — [vonng blog](https://blog.vonng.com/en/db/minio-is-dead/) (single source; the archive state itself is confirmed).
- Open WebUI: BSD-3 through v0.6.5; branding clause from v0.6.6 (April 2025) — [Open WebUI license docs](https://docs.openwebui.com/license/). Latest release v0.14.1, 2026-12-17 — [open-webui releases](https://github.com/open-webui/open-webui/releases).
- n8n: Sustainable Use License (not OSI open source); latest n8n@3.6.6 on 2026-12-17 — [n8n-io/n8n LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md).
- Bitwarden SDK (Oct 2024): a client dependency carried a restrictive SDK license; Bitwarden called it a packaging bug, moved client references to `sdk-internal` under GPL and renamed the old repo `sdk-secrets` (keeps the Bitwarden SDK License for Secrets Manager) — [The Register, Nov 2024](https://www.theregister.com/2024/11/04/bitwarden_gpls_password_manager/); [Phoronix](https://phoronix.com/news/Bitwarden-Code-Cleared-Up).
- CockroachDB: proprietary CockroachDB Software License in repo — [cockroachdb/cockroach LICENSE](https://github.com/cockroachdb/cockroach/blob/master/LICENSE) (the 2024 move to a single enterprise license is from memory; date not verified this session).
- Cal.com: `calcom/cal.com` now redirects to `calcom/cal.diy` (verified via GitHub API), an MIT community edition "with all enterprise/commercial code removed" whose README says it "is strictly recommended for personal, non-production use" and sends commercial users to Cal.com; latest release v6.2.0 on 2026-03-01 — [calcom/cal.diy](https://github.com/calcom/cal.diy).
- Wazuh 5.0.0 (released 2026-12-15) now ships the new engine (`src/engine/`) under AGPL-3.0-or-later; shared libraries are GPL-2.0-only OR AGPL-3.0-or-later; everything else stays GPL-2.0 — [wazuh/wazuh LICENSE](https://github.com/wazuh/wazuh/blob/main/LICENSE).
- osquery is dual Apache-2.0 OR GPL-2.0-only — [osquery/osquery LICENSE](https://github.com/osquery/osquery/blob/master/LICENSE).

### Inferences
- Any list of "open source tools" written before 2025 is likely wrong on at least MinIO, Cal.com, Open WebUI, Redis and Wazuh.
- For each tool the studio adopts, it should record the license at the exact version deployed, because relicensing applies forward only (Open WebUI and Redis both state this).

### Gaps
- Exact date and terms of CockroachDB's latest license change not verified.
- Grafana trademark policy specifics not read; Grafana is AGPL-3.0 per GitHub API — [grafana/grafana](https://github.com/grafana/grafana).

## 3. Hosting burden, liability and insurance for one person hosting for clients

### Takeaway
Government guidance treats a provider's management tools as a direct path into every customer, and the documented incidents (Kaseya 2021, ScreenConnect 2024, SimpleHelp 2025) all ran through exactly the kind of self-hosted remote-management server a small provider would run. Hosting for clients brings contractual insurance asks (tech E&O plus cyber), monitoring and logging duties, and breach-notification exposure, none of which fit a part-time operator with no emergency availability.

### Cited Findings
- CISA AA25-163A (12 Jun 2025): ransomware actors likely exploited CVE-2024-57727 in unpatched SimpleHelp RMM at a utility-billing software provider to reach its downstream customers, causing disruption and double extortion; campaign active since January 2025 — [CISA AA25-163A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-163a). Fix had shipped January 2025 (SimpleHelp 5.5.7 and earlier affected); KEV added 13 Feb 2025 — [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/ransomware-simplehelp-compromise). Sophos reported DragonForce compromising an MSP and its customers via SimpleHelp — [ThreatDown](https://www.threatdown.com/blog/simplehelp-exploited-by-dragonforce-ransomware-group/).
- ConnectWise ScreenConnect CVE-2024-1709 added to KEV 22 Feb 2024 and known to be used in ransomware — [CISA alert](https://www.cisa.gov/news-events/alerts/2024/02/22/cisa-adds-one-known-exploited-vulnerability-catalog); Rapid7 flagged particular concern for MSPs managing client environments — [Rapid7](https://www.rapid7.com/blog/post/2024/02/20/etr-high-risk-vulnerabilities-in-connectwise-screenconnect/).
- Five Eyes joint advisory AA22-131A (11 May 2022) on threats to MSPs and their customers: recommends provider-side security event management covering managed customer systems, review of every connection between customer, MSP and other networks, and contracts that "transparently identify ownership of ICT security roles and responsibilities" — [NCSC copy of AA22-131A](https://www.ncsc.gov.uk/files/AA22-131A_Protecting_Against_Cyber_Threats_to_MSPs_and_their_Customers.pdf); [CISA archive page](https://www.cisa.gov/ncas/alerts/aa22-131a). CISA also publishes "Risk considerations for MSP customers" — [CISA Insights PDF](https://www.cisa.gov/sites/default/files/publications/cisa-insights_risk-considerations-for-msp-customers_508.pdf) (not opened this session).
- MeshCentral itself had a high-severity advisory published 2026-06-11 (unsanitized data fields, ≤1.1.59) and a 2024 cross-site websocket hijacking advisory — [Ylianst/MeshCentral security advisories](https://github.com/Ylianst/MeshCentral/security/advisories). A secondary source says 1.3.1 (Oct 2026) was flagged as an urgent security update against an active exploit — [wz-it MeshCentral guide](https://wz-it.com/en/knowledge/remote-access/meshcentral-self-hosted/) (not confirmed on the project page).
- ITFlow (client-records and password-vault tool) published three high-severity SQL injection advisories in June and July 2026 and an "Authenticated Cross-Tenant Credential Disclosure" in May 2026 — [itflow-org/itflow advisories](https://github.com/itflow-org/itflow/security/advisories). Snipe-IT published a tenant-isolation bypass and a 2FA opt-in bypass in December 2026 — [grokability/snipe-it advisories](https://github.com/grokability/snipe-it/security/advisories). These illustrate the patch cadence a host would have to follow.
- Insurance: Tech E&O covers client loss from a service failure (bad patch, misconfiguration); cyber covers breach response, forensics and third-party claims; a claim that your error enabled a client's breach can trigger both. Client MSAs commonly specify minimum tech E&O and cyber limits, a breach-notice deadline to the client, and indemnity for your negligence — [Seedpod Cyber](https://seedpodcyber.com/tech-eo-for-msps/); [The Coyle Group](https://thecoylegroup.com/insurance-by-industry/msp-insurance/) (broker marketing; indicative only).
- An MSP with access to protected health information is a HIPAA Business Associate directly subject to the Security Rule — [isthiscovered.org MSP insurance guide](https://isthiscovered.org/guides/managed-service-providers-insurance-requirements-guide/) (secondary).

### Inferences
- A server holding remote-control access or credentials for several clients becomes the single thing whose compromise hurts all of them at once; that is the pattern in every case above. For one part-time person, the realistic patch window (days, not hours) is longer than the exploitation window seen with SimpleHelp and ScreenConnect.
- Holding client data on studio infrastructure probably makes the studio a "service provider" or "third party" under state breach laws, which typically require notifying the data owner promptly; most such statutes put the consumer-notice duty on the owner. Not verified here; see Gaps.
- Hosting also contradicts the studio's own custody promise ("clients hold the keys") by putting a studio-run server between client and account.

### Gaps
- No primary source found this session on state breach-notification duties of service providers (vs data owners); NCSL's breach-law tables would be the place to look.
- No insurer underwriting document or CompTIA guidance was read; broker pages only. No numbers on premiums for a solo practitioner verified.
- Kaseya VSA 2021 is well known but was not re-sourced this session.

## 4. Low-burden models: client-owned single tenant, serverless with no stored secrets, static reports, local-first

### Takeaway
The license and incident evidence both point the same way: install into the client's own tenant, run tools from the consultant's laptop during an engagement, and keep public tools stateless or local-first. Little published practitioner write-up was found on this exact pattern.

### Cited Findings
- Tactical RMM's license explicitly permits hosting "to monitor and manage in-house networks/systems", meaning a client-hosted instance is the client's own in-house use — [amidaware/tacticalrmm LICENSE.md](https://github.com/amidaware/tacticalrmm/blob/develop/LICENSE.md) (though the studio's paid install would still need approval, see section 1).
- n8n permits use "for your own internal business purposes", which a client-owned instance would be — [n8n LICENSE.md](https://github.com/n8n-io/n8n/blob/master/LICENSE.md).
- Open WebUI deployments with 50 or fewer users may even rebrand — [Open WebUI LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE). A small office installing it in its own account falls under that threshold.
- AA22-131A recommends customers manage identity providers and trusts between environments and review MSP connections — [NCSC copy of AA22-131A](https://www.ncsc.gov.uk/files/AA22-131A_Protecting_Against_Cyber_Threats_to_MSPs_and_their_Customers.pdf). A model where the consultant holds a named, removable guest admin in the client's tenant rather than a standing agent fits that advice.

### Inferences
- Model ranking for this studio, by burden: local-first browser tool or laptop-run CLI (no hosting) < static report generated during an engagement < install in client's account with client as owner and the studio as a removable admin < scheduled serverless job holding short-lived, client-granted tokens < multi-client hosted service.
- The studio's existing Home map and Email Spoofing Check already follow the local-first/stateless pattern.

### Gaps
- No published write-ups found from consultants describing single-tenant "deploy into the client's cloud" practice for small clients; the pattern is common in vendor docs (e.g. Fleet, Wazuh self-host) but not documented as a consulting model in sources found.

## 5. The provider's own toolchain: license, health, data held, upkeep

### Takeaway
Every core category has a maintained open project with a December 2026 release. The ones holding the most sensitive data (remote control, password vaults, client documentation) are also the ones with recent high-severity advisories. For 1 to 50 staff clients, the vendor-run platforms the client already pays for (Intune in Microsoft 365 Business Premium, Apple Business Manager) often beat hosting any of these.

### Cited Findings (license and latest release read from GitHub on 2026-12-17 unless noted)
- Tactical RMM: Tactical RMM License v1.0, not open source (see section 1); latest v1.6.1, 2026-10-27; no published GitHub advisories — [amidaware/tacticalrmm](https://github.com/amidaware/tacticalrmm). Holds remote shell and script execution to every enrolled machine.
- MeshCentral: Apache-2.0; latest 1.3.2, 2026-11-25; last push 2026-12-15; advisories 2024 and 2026 — [Ylianst/MeshCentral](https://github.com/Ylianst/MeshCentral). Secondary source says most 2026 commits come from a community maintainer (si458), with the founder contributing few — [wz-it](https://wz-it.com/en/knowledge/remote-access/meshcentral-self-hosted/) (approximate).
- NetLock RMM: the `netlock-rmm/netlock-rmm` repo returned "Not Found"; the active repo appears to be `0x101-Cyber-Security/NetLock-RMM`, AGPL-3.0, last push 2026-11-12 (GitHub search) — [0x101-Cyber-Security/NetLock-RMM](https://github.com/0x101-Cyber-Security/NetLock-RMM). Release health not checked.
- RustDesk client and server: AGPL-3.0; client 1.5.5 (2026-12-08), server 1.1.16 (2026-07-20) — [rustdesk/rustdesk](https://github.com/rustdesk/rustdesk); [rustdesk/rustdesk-server](https://github.com/rustdesk/rustdesk-server). Paid "Server Pro" exists (not checked).
- Fleet: MIT core, `ee/` separate; fleet-v5.0.0 on 2026-12-08 — [fleetdm/fleet](https://github.com/fleetdm/fleet). osquery: Apache-2.0 OR GPL-2.0; 5.24.1 on 2026-10-29 — [osquery/osquery](https://github.com/osquery/osquery).
- Wazuh: GPL-2.0 with new AGPL engine; v5.0.0 on 2026-12-15 (a major version, so expect migration work) — [wazuh/wazuh](https://github.com/wazuh/wazuh).
- munki: license file is LICENSE.md, GitHub reports NOASSERTION (historically Apache-2.0, not re-read); v7.4.2 on 2026-11-18 — [munki/munki](https://github.com/munki/munki).
- ITFlow: AGPL-3.0; v26.12 on 2026-11-21; four 2026 advisories including cross-tenant credential disclosure — [itflow-org/itflow](https://github.com/itflow-org/itflow). Holds client passwords, contacts, invoices.
- BookStack: MIT; v26.12.1 on 2026-12-16 — [BookStackApp/BookStack](https://github.com/BookStackApp/BookStack).
- Snipe-IT: AGPL-3.0; v8.8.6 on 2026-12-04; December 2026 advisories — [grokability/snipe-it](https://github.com/grokability/snipe-it).
- GLPI: GPL-3.0; 12.0.3 on 2026-12-02 — [glpi-project/glpi](https://github.com/glpi-project/glpi).
- NetBox: Apache-2.0; v4.7.7 on 2026-12-08 — [netbox-community/netbox](https://github.com/netbox-community/netbox).
- Vaultwarden: AGPL-3.0; 1.37.5 on 2026-11-01 — [dani-garcia/vaultwarden](https://github.com/dani-garcia/vaultwarden). Bitwarden server AGPL plus Bitwarden License, trademark reserved — [bitwarden/server](https://github.com/bitwarden/server/blob/main/LICENSE.txt).
- E-signature: Documenso AGPL-3.0, v2.23.1 (2026-12-14); DocuSeal AGPL-3.0, 3.4.3 (2026-12-14); OpenSign AGPL-3.0 except `apps/OpenSignServer/cloud/customRoute`, v3.3.2 (2026-12-14) — [documenso](https://github.com/documenso/documenso); [docuseal](https://github.com/docusealco/docuseal); [OpenSign LICENSE](https://github.com/OpenSignLabs/OpenSign/blob/main/LICENSE). One third-party comparison wrongly lists Documenso as MIT — [signb.ee comparison](https://signb.ee/blog/documenso-vs-docuseal-vs-opensign-vs-signbee-2026) (contradicted by the repo).
- Scheduling: Cal.diy MIT, "non-production use" recommended, last release 2026-03-01 — [calcom/cal.diy](https://github.com/calcom/cal.diy).
- Status/monitoring: Uptime Kuma MIT, 2.5.13 on 2026-12-01 — [louislam/uptime-kuma](https://github.com/louislam/uptime-kuma). Grafana AGPL-3.0 — [grafana/grafana](https://github.com/grafana/grafana).

### Inferences
- For a part-time studio, the laptop-run and client-installed tools (osquery, Fleet in client's tenant, BookStack or plain files for its own notes, Documenso/DocuSeal only if self-hosted for the studio's own engagement letters) carry the least risk. Hosting ITFlow, Vaultwarden or MeshCentral for several clients concentrates exactly the data the advisories above expose.
- E-signature and scheduling for the studio's own business (not clients' data) are low-risk to self-host but probably not worth the upkeep versus hosted tiers; the studio already uses Cal.com hosted.

### Gaps
- Intune, Apple Business Manager and Apple Business Essentials pricing and 2026 status not researched this session.
- Hudu and IT Glue not researched.
- Secure intake/file exchange tools (e.g. PrivateBin, Send forks) not researched.
- Maintainer counts per project not gathered beyond MeshCentral.

## 6. Device inventory and patch status at 10-person scale without an RMM; Windows 10 dates

### Takeaway
osquery (Apache/GPL dual) run on demand, or Fleet installed in the client's own account, can answer "supported, encrypted, patched" without a standing RMM; Microsoft 365 Business Premium's Intune is the vendor comparison. Windows 10 commercial ESU runs to Oct 2028, consumer ESU now to Oct 2027.

### Cited Findings
- osquery exposes OS state as SQL tables and is dual-licensed Apache-2.0 OR GPL-2.0; Fleet (MIT core) manages osquery across machines — [osquery/osquery](https://github.com/osquery/osquery); [fleetdm/fleet](https://github.com/fleetdm/fleet/blob/main/LICENSE).
- Windows 10 commercial ESU: Year 1 to 13 Oct 2026, Year 2 to 12 Oct 2027, Year 3 to 10 Oct 2028; per-device prices $61, $122, $244 — [TechRepublic ESU cheat sheet](https://www.techrepublic.com/article/news-windows-10-esu-cheat-sheet/).
- Consumer ESU extended (reported June 2026) to 12 Oct 2027; enrolled devices continue automatically — [Help Net Security, 26 Jun 2026](https://www.helpnetsecurity.com/2026/06/26/microsoft-windows-10-free-security-updates-esu-program/); [Tom's Hardware](https://tomshardware.com/software/windows/microsoft-extends-free-windows-10-security-updates-for-a-second-year); [BleepingComputer](https://bleepingcomputer.com/news/microsoft/microsoft-quietly-extends-free-windows-10-esu-support-to-october-2027). Microsoft 365 Apps on Windows 10 get security updates to 10 Oct 2028 — [TechRepublic](https://www.techrepublic.com/article/news-windows-10-esu-cheat-sheet/).

### Inferences
- A laptop-run, one-shot osquery pack (or a small script that reads BitLocker/FileVault state, OS build and last update) during a Tune-Up gives a dated snapshot without leaving an agent, which fits a fixed-price engagement.

### Gaps
- Microsoft's own ESU lifecycle page for the consumer extension was not opened; dates rely on press.
- No dedicated open-source "agent-light" inventory tool for mixed Windows/Mac at this scale was identified beyond osquery/Fleet.

## 7. Free web checks as lead generation; abuse, rate-limit and legal considerations

### Takeaway
Free tools reliably raise lead volume but lower close rates; MXToolbox is the standing example of free email and DNS tools beside paid products. Stateless checks that read only public DNS records are low legal risk; anything that actively scans a host the visitor names is where US computer-misuse risk and abuse complaints begin.

### Cited Findings
- NP Digital study of 113 companies: leads rose from 138 to 606 a month after adding free tools, while close rates fell from 5.0% to 2.2% — [Neil Patel](https://neilpatel.com/marketing-stats/free-tools-lead-generation/) (marketing firm's own study).
- MXToolbox began as free tools for IT and email admins and keeps adding free utilities alongside paid email-delivery products — [MXToolbox blog](https://blog.mxtoolbox.com/2023/11/03/our-commitment-to-free-tools/).
- HubSpot frames free mini-tools as loss leaders for a bigger product — [HubSpot](https://blog.hubspot.com/marketing/free-saas-mini-tool-marketing).
- Port scanning is not automatically illegal in the US, but scanning systems you don't own can implicate the CFAA if a precursor to unauthorized access, and can trigger abuse reports to the scanner's host; client consent may not cover a third-party host's infrastructure — [StationX](https://www.stationx.net/is-port-scanning-legal/); [Bridge Legal](https://bridgelegal.org/when-is-port-scanning-illegal-u-s-laws-risks-safe-practices/) (secondary, non-authoritative).

### Inferences
- The studio's Email Spoofing Check (public DNS lookups only, nothing stored) sits on the safe side. A port or vulnerability scanner of user-named hosts would need ownership attestation, rate limits and an acceptable-use page, and running it from Vercel would likely breach Vercel's and upstream providers' terms; not verified.
- The lower close rate in the NP Digital data argues for free tools as proof of work, not as a lead funnel.

### Gaps
- No case study found of a small security firm reporting clients won from a free checker.
- Vercel's acceptable-use terms on outbound scanning, and terms of upstream data sources (e.g. HIBP, DNS-over-HTTPS resolvers), not read.
