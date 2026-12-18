# Open source tools for Microsoft 365 and Google Workspace tenants: audit, account inventory, OAuth grants, offboarding (as of December 17, 2026)

Method note: repository facts (license SPDX id, archived flag, last push, latest release) were pulled from the GitHub REST API on 2026-12-17 (`gh api repos/<owner>/<repo>` and `/releases`), and docs were read from the repositories' own `docs/` folders. Where a line says "GitHub API, 2026-12-17" the source is the repo URL given. Commercial prices were mostly NOT verified in this pass (see Gaps). Total tool budget was tight, so several questions are partly answered; gaps are listed honestly.

## Microsoft 365 audit tools: ScubaGear, Maester, Monkey365, Prowler M365, Microsoft365DSC, ORCA, CIPP, 365Inspect and others

### Takeaway
For a Mac-based solo practitioner, the two M365 auditors that run natively on macOS with PowerShell 7 and are healthy are Maester (MIT, PowerShell 7.4+, very active) and Prowler's M365 provider (Apache-2.0, Python plus PowerShell 7.4+, weekly releases, CIS M365 v4/v6/v7 mappings). CISA ScubaGear (CC0, v2.0.0 Oct 2026) is still Windows-only (PowerShell 5.1) and is tested only against E3/E5-class tenants, so on a Mac it needs a Windows VM; it remains the reference for the CISA SCuBA baseline. Monkey365 (Apache-2.0, v1.2.0 Dec 2026, CIS M365 v7.0.0) is alive; its macOS support was not confirmed here. 365Inspect is Windows-only and now a funnel to a commercial SaaS. ORCA is narrow (Defender for Office 365) and has no license file GitHub can detect.

### Cited Findings

**CISA ScubaGear**
- License CC0-1.0; not archived; last push 2026-12-17; 2,866 stars; latest release v2.0.0 on 2026-10-22, previous v1.8.0 on 2026-05-07 — [GitHub cisagov/ScubaGear](https://github.com/cisagov/ScubaGear) (GitHub API, 2026-12-17)
- Runs only on Windows: "At least one of these libraries is tied to PowerShell 5... As this version is only available on Windows, ScubaGear will only run on Windows." — [ScubaGear dependencies.md](https://github.com/cisagov/ScubaGear/blob/main/docs/prerequisites/dependencies.md)
- SharePoint and Power Platform data now come via REST API and no longer need the SharePoint/PnP PowerShell modules; MSAL assemblies are downloaded from NuGet on first use, hash- and Authenticode-verified, and cached under `~/.scubagear/MSAL/` — [ScubaGear dependencies.md](https://github.com/cisagov/ScubaGear/blob/main/docs/prerequisites/dependencies.md)
- Products covered: Entra ID, "Security Suite" (formerly Defender), Exchange Online, Power BI, Power Platform, SharePoint, Teams; an AI/"Super Intelligence" baseline is listed as in development. Outputs: BaselineReports.html, ScubaResults.json, ScubaResults.csv, and DiffReport.html via `Invoke-SCuBADiff` — [ScubaGear README](https://github.com/cisagov/ScubaGear/blob/main/README.md)
- Interactive minimum roles: Global Reader for Entra ID, Security Suite, Exchange, SharePoint, Teams; Power BI needs Fabric Administrator plus a Power BI/Fabric license; Power Platform needs Power Platform Administrator with a "Power Apps for Office 365" license. Graph delegated permissions are all read: Directory.Read.All, Policy.Read.All, PrivilegedAccess.Read.AzureADGroup, PrivilegedEligibilitySchedule.Read.AzureADGroup, RoleManagement.Read.Directory, RoleManagementPolicy.Read.AzureADGroup, User.Read.All — [ScubaGear interactive.md](https://github.com/cisagov/ScubaGear/blob/main/docs/prerequisites/interactive.md)
- Non-interactive (service principal / certificate) mode is supported — [ScubaGear permissions.md](https://github.com/cisagov/ScubaGear/blob/main/docs/prerequisites/permissions.md)
- License tier: "tested against tenants that have an M365 E3 or G3 and E5 or G5 license bundle. It may still function for tenants that do not have one of these bundles." Some checks need Entra ID P2 and Defender for Office 365 P1/P2; such controls can be omitted via config — [ScubaGear assumptions.md](https://github.com/cisagov/ScubaGear/blob/main/docs/misc/assumptions.md)

**Maester**
- License MIT; not archived; last push 2026-12-17; 1,247 stars; releases are frequent (3.1.0-preview92 published 2026-12-17); stable line is 3.0.0 — [GitHub maester365/maester](https://github.com/maester365/maester) (GitHub API, 2026-12-17); [Maester installation](https://maester.dev/docs/installation)
- Runs on "PowerShell 7.4 or later on Windows, Linux or macOS"; Windows PowerShell 5.1 not supported. Install: `Install-Module Maester`. Needs an account that can read tenant config "such as Global Reader"; Exchange tests need ExchangeOnlineManagement plus View-Only Configuration role; Teams, SharePoint (PnP), Azure and others are optional and tests are reported as Skipped if not connected — [Maester installation](https://maester.dev/docs/installation)
- Telemetry is sent to api.maester.dev and us.i.posthog.com unless `-DisableTelemetry` is used — [Maester installation](https://maester.dev/docs/installation)
- The docs list continuous-monitoring guides for GitHub, Azure DevOps, GitLab, Bitbucket and Azure Automation — [Maester installation](https://maester.dev/docs/installation)

**Monkey365**
- License Apache-2.0; not archived; latest release v1.2.0 on 2026-12-04 (v1.0.5 on 2026-10-23); 1,433 stars — [GitHub silverhack/monkey365](https://github.com/silverhack/monkey365) (GitHub API, 2026-12-17)
- Read-only by design ("does not remediate or modify cloud resources"); declarative JSON rules; exports HTML, JSON, CSV; benchmark list includes CIS Microsoft 365 Foundations Benchmark v7.0.0 plus CIS Azure benchmarks — [Monkey365 README](https://github.com/silverhack/monkey365/blob/main/README.md)

**Prowler, Microsoft 365 provider**
- License Apache-2.0; 15,474 stars; release 5.55.0 on 2026-12-11, 5.54.0 on 2026-12-04 (weekly cadence); maintained by Prowler (company with a paid Prowler Cloud) — [GitHub prowler-cloud/prowler](https://github.com/prowler-cloud/prowler) (GitHub API, 2026-12-17)
- 149 M365 check metadata files in the repo; M365 compliance mappings: CIS 4.0, 6.0, 7.0, ENS, HIPAA, ISO 27001:2022, SOC 2, Prowler ThreatScore — [prowler/compliance/m365](https://github.com/prowler-cloud/prowler/tree/master/prowler/compliance/m365) (repo tree, 2026-12-17)
- Full provider needs app-only auth (certificate recommended or client secret). App permissions are all `.Read.All` Graph permissions (AuditLog, Directory, Policy, SharePointTenantSettings, etc.) plus `Exchange.ManageAsApp` and the Global Reader role for PowerShell checks. Browser and Azure CLI login run only Graph checks: "Checks requiring PowerShell modules will not execute" — [Prowler M365 authentication](https://github.com/prowler-cloud/prowler/blob/master/docs/user-guide/providers/microsoft365/authentication.mdx)
- Some checks (access reviews, PIM approval) need Entra ID P2 or Entra ID Governance licenses — [Prowler M365 authentication](https://github.com/prowler-cloud/prowler/blob/master/docs/user-guide/providers/microsoft365/authentication.mdx)
- Since 5.52.0 a Bash script (`permissions/prowler-azure-m365-scan-identity.sh`, Azure CLI only) creates the app registration with read-only permissions; dry-run by default; client secret expires after 180 days — [Prowler M365 authentication](https://github.com/prowler-cloud/prowler/blob/master/docs/user-guide/providers/microsoft365/authentication.mdx)
- Requires PowerShell 7.4+ (7.5 recommended); macOS install via `brew install powershell/tap/powershell`; containers ship with PowerShell — [Prowler M365 authentication](https://github.com/prowler-cloud/prowler/blob/master/docs/user-guide/providers/microsoft365/authentication.mdx); [Prowler use-of-powershell](https://github.com/prowler-cloud/prowler/blob/master/docs/user-guide/providers/microsoft365/use-of-powershell.mdx)

**Microsoft365DSC**
- License MIT; repo moved to Microsoft365DSC/Microsoft365DSC; release 2.26.1209.1 on 2026-12-10 (roughly weekly); last push 2026-12-17 — [GitHub Microsoft365DSC](https://github.com/Microsoft365DSC/Microsoft365DSC) (GitHub API, 2026-12-17)
- Described as "Manages, configures, extracts and monitors Microsoft 365 tenant configurations" (configuration-as-code / drift, not a security grader) — [GitHub Microsoft365DSC](https://github.com/Microsoft365DSC/Microsoft365DSC)

**ORCA (Defender for Office 365 Recommended Configuration Analyzer)**
- GitHub detects no license (SPDX "none"); no GitHub releases; last commit 2026-05-19 (adding check ORCA-245), previous commit 2024-06-20 — [GitHub cammurray/orca](https://github.com/cammurray/orca) (GitHub API, 2026-12-17)
- Scope: EOP and Defender for Office 365 config (Safe Links, Safe Attachments, anti-phish, anti-spoof), produces a weighted "Configuration Health Index"; needs ExchangeOnlineManagement; distributed via PowerShell Gallery — [ORCA README](https://github.com/cammurray/orca/blob/master/README.md)

**365Inspect**
- License MIT; no releases; last push 2026-11-08 — [GitHub soteria-security/365Inspect](https://github.com/soteria-security/365Inspect) (GitHub API, 2026-12-17)
- "compatible with PowerShell Core (6+), and requires a Microsoft Windows operating system due to required module dependencies." The README promotes Soteria Inspect, a commercial SaaS with multi-tenancy for MSPs, sold direct or via Azure Marketplace — [365Inspect README](https://github.com/soteria-security/365Inspect/blob/main/README.md)

**Other M365 projects checked (state only)**
- Microsoft Zero Trust Assessment: MIT, release 3.1.0 on 2026-10-20, active — [GitHub microsoft/zerotrustassessment](https://github.com/microsoft/zerotrustassessment) (GitHub API, 2026-12-17)
- CISA Untitled Goose Tool (incident response collection): CC0-1.0, latest release v2.1.0 on 2025-02-19, last push 2026-10-13 — [GitHub cisagov/untitledgoosetool](https://github.com/cisagov/untitledgoosetool)
- Archived (do not adopt): CISA Sparrow, Microsoft EntraExporter (archived, last push 2025-11-16), AzureAD/MSIdentityTools, Mandiant Azure AD Investigator — [cisagov/Sparrow](https://github.com/cisagov/Sparrow); [microsoft/EntraExporter](https://github.com/microsoft/EntraExporter); [AzureAD/MSIdentityTools](https://github.com/AzureAD/MSIdentityTools); [mandiant/Mandiant-Azure-AD-Investigator](https://github.com/mandiant/Mandiant-Azure-AD-Investigator) (GitHub API, 2026-12-17)
- Hawk (BEC investigation): MIT, last default-branch commit 2025-02-23, last push 2026-06-10 — [GitHub T0pCyber/hawk](https://github.com/T0pCyber/hawk)
- AADInternals: MIT, last push 2025-09-30 (an offensive/admin research toolkit, not an auditor) — [GitHub Gerenios/AADInternals](https://github.com/Gerenios/AADInternals)
- ScoutSuite (nccgroup, GPL-2.0, last push 2025-09-23) is a multi-cloud auditor without an M365 focus — [GitHub nccgroup/ScoutSuite](https://github.com/nccgroup/ScoutSuite)

### Inferences
- Engagement use (2) from a Mac: Maester (quick, Graph-first, friendly HTML report) plus Prowler M365 (CIS mappings for a written finding list) is the practical pair. ScubaGear needs a Windows VM (Parallels/UTM on Apple silicon running Windows 11 ARM is plausible but untested here).
- Small-business licenses: all three major tools run read-only on Business Basic/Standard, but a meaningful share of their checks target Conditional Access, PIM and Defender for Office 365 features that Business Basic/Standard lack (Business Premium has Entra ID P1 and Defender for Office 365 P1). Expect many "fail/not licensed" rows on Basic/Standard tenants; the report needs a human translation into "security defaults on or off" language.
- Use (1), a stateless website check: none of these fit, because every one needs admin consent and a Global Reader-class credential in the client tenant. A Node serverless function could only do outside-in checks (DNS, MX, SPF/DMARC, tenant discovery endpoints), which is what the studio's Email Spoofing Check already does.
- Use (3), installed in the client's tenant: Maester's GitHub Actions/Azure Automation monitoring pattern is the closest to "client owns it", but it needs someone to read the alerts, which conflicts with no 24/7 care.
- Data on disk: all of these write the full tenant config (user lists, role holders, policies) to HTML/JSON/CSV on the operator's laptop; treat as client data under the studio's data-handling rules and delete at engagement end.

### Gaps
- Maester: exact list of baselines (CISA SCuBA, CIS, EIDSCA, ORCA ports) and the exact Graph scopes requested by `Connect-Maester` were not read; the install page links out to them.
- Monkey365: macOS/PowerShell 7 support and required permissions page not read (docs/getting_started/permissions.md exists in the repo).
- ScubaGear: whether v2.0 runs on Business Basic/Standard in practice; no practitioner reports gathered. Typical run time not documented.
- Microsoft365DSC required permissions and macOS support not checked.
- ORCA: whether Microsoft ships or endorses it today, and its actual license terms, not verified (GitHub detects no LICENSE file).
- Run times ("realistic time to run and read") were not found in primary docs for any tool.

## Google Workspace audit tools: ScubaGoggles, GAM7, Prowler Google Workspace

### Takeaway
ScubaGoggles (CC0, v1.1.0 Oct 2026) and Prowler's Google Workspace provider (Apache-2.0, 65 checks, CIS 1.3/1.4 and CISA SCuBA 0.6 mappings) are both alive, Python-based and run on macOS; both require a super admin and read-only scopes (with two caveats: `apps.licensing` and Groups Settings have no read-only scope). GAM7 (Apache-2.0, multiple releases per week) is the working tool for inventory, OAuth tokens, Drive sharing and offboarding; GAMADV-XTD3 has been replaced by GAM7.

### Cited Findings

**ScubaGoggles**
- License CC0-1.0; latest release v1.1.0 on 2026-10-22, v1.0.1 on 2026-07-28; last push 2026-12-17; 418 stars — [GitHub cisagov/ScubaGoggles](https://github.com/cisagov/ScubaGoggles) (GitHub API, 2026-12-17)
- Requires Super Admin. OAuth scopes are read-only (admin.reports.audit.readonly, directory domain/group/orgunit/user/rolemanagement/customer readonly, cloud-identity.policies.readonly, cloud-identity.inboundsso.readonly) plus `apps.licensing` and `apps.groups.settings` for interactive OAuth. Needs a Google Cloud project with Admin SDK, Groups Settings, Cloud Identity and Enterprise License Manager APIs enabled. Because Groups Settings has no read-only scope, CISA uses the Groups Reader role with Delegated Admin Service Account authorization — [ScubaGoggles Prerequisites.md](https://github.com/cisagov/ScubaGoggles/blob/main/docs/prerequisites/Prerequisites.md)
- Auth via OAuth desktop app or service account with domain-wide delegation; outputs HTML and JSON; uses OPA Rego (OPA executable must be downloaded); has a config UI and a diff tool; ScubaConnect automates runs — [ScubaGoggles README](https://github.com/cisagov/ScubaGoggles/blob/main/README.md)
- Limitation: checks not covered by the Policy API are inferred from admin log events; "No visibility if a setting has never been changed," admin logs retained only 6 months, and custom OUs are assumed to inherit; results marked log-based "should be viewed with a healthy degree of skepticism" — [ScubaGoggles Limitations.md](https://github.com/cisagov/ScubaGoggles/blob/main/docs/usage/Limitations.md)

**Prowler, Google Workspace provider**
- Added in Prowler 5.19.0; auth is a service account with domain-wide delegation impersonating a super admin. Read-only scopes: directory user/domain/customer/orgunit/rolemanagement readonly and cloud-identity.policies.readonly. Optional `apps.licensing` for edition context, which "has no read-only variant" — [Prowler Google Workspace authentication](https://github.com/prowler-cloud/prowler/blob/master/docs/user-guide/providers/googleworkspace/authentication.mdx)
- Service account needs no GCP IAM roles; a JSON key is downloaded and "grants access to your Google Workspace organization" — [Prowler Google Workspace authentication](https://github.com/prowler-cloud/prowler/blob/master/docs/user-guide/providers/googleworkspace/authentication.mdx)
- 65 checks across directory, drive, gmail, calendar, chat, groups, marketplace, rules (alert rules), security, sites; examples: `directory_super_admin_count`, `drive_publishing_files_disabled`, `gmail_auto_forwarding_disabled`, `marketplace_apps_access_restricted`, `security_app_access_restricted`, `security_less_secure_apps_disabled`. Compliance mappings: CIS Google Workspace 1.3 and 1.4, CISA SCuBA 0.6 — [prowler/providers/googleworkspace](https://github.com/prowler-cloud/prowler/tree/master/prowler/providers/googleworkspace); [prowler/compliance/googleworkspace](https://github.com/prowler-cloud/prowler/tree/master/prowler/compliance/googleworkspace) (repo tree, 2026-12-17)

**GAM7 / GAMADV-XTD3**
- GAM (GAM-team/GAM): Apache-2.0; release v7.56.04 on 2026-12-14, v7.56.03 on 2026-12-13; last push 2026-12-17; 4,450 stars — [GitHub GAM-team/GAM](https://github.com/GAM-team/GAM) (GitHub API, 2026-12-17)
- GAMADV-XTD3: no detected license, last release v7.05.08 on 2025-03-05; its README says "GAMADV-XTD3 has been replaced with GAM7" — [GitHub taers232c/GAMADV-XTD3](https://github.com/taers232c/GAMADV-XTD3)
- GAM7 runs on Linux, macOS, Windows, Google Cloud Shell, ChromeOS Linux and even Android — [GAM wiki: How to Install GAM7 / GAM7 FAQ](https://github.com/GAM-team/GAM/wiki/How-to-Install-GAM7)

### Inferences
- Prowler gives one CLI for both platforms on a Mac, which reduces what the studio has to learn; ScubaGoggles is the CISA reference and worth running once alongside it for Google clients.
- The service-account JSON key route (Prowler, optional for ScubaGoggles) leaves a long-lived credential; for a short engagement the interactive OAuth route (ScubaGoggles) or a key deleted at the end of the engagement is lower risk.

### Gaps
- Google Workspace edition requirements (Business Starter, Nonprofits) for the Policy API and for each check were not confirmed. Prowler's optional edition-context scope implies some features are edition-gated but no list was read.
- ScubaGoggles' supported Python version and OS list not read.
- Google's own built-in posture pages (Security health, Security dashboard) and their edition limits not researched.

## Third-party OAuth app grants and anyone-with-the-link sharing

### Takeaway
On Google, GAM7 covers both directly (`gam print tokens` for OAuth grants per user, and Drive file ACL counts that separate `anyone` from `anyoneWithLink`). On Microsoft, no audit tool checked here was confirmed to inventory per-user consented app grants; the AdminDroid script collection has relevant scripts but no open source license.

### Cited Findings
- GAM7 lists per-user OAuth tokens: `gam <users> print tokens [todrive] [clientid <ClientID>]` and `show tokens` — [GAM wiki: Users-Tokens](https://github.com/GAM-team/GAM/wiki/Users-Tokens)
- GAM7 Drive file reporting counts ACLs of type `anyone` (allowFileDiscovery true, i.e. public on the web) separately from `anyoneWithLink` — [GAM wiki: Users-Drive-Files-Display](https://github.com/GAM-team/GAM/wiki/Users-Drive-Files-Display)
- Prowler Workspace checks cover app-access policy (`security_app_access_restricted`, `marketplace_apps_access_restricted`) and sharing policy (`drive_publishing_files_disabled`, `drive_sharing_allowlisted_domains`), i.e. settings, not individual grants or files — [prowler/providers/googleworkspace](https://github.com/prowler-cloud/prowler/tree/master/prowler/providers/googleworkspace)
- AdminDroid's script repo includes "Get Entra Enterprise App Permission Report", "Get All Enterprise Apps and their Owners", "Get All Anonymously Shared Links", "Find Expired Anyone (Anonymous) links", "Remove Sharing Links in SharePoint Online", "Find Inbox Rules that Forwards Email Externally"; GitHub detects no license; last push 2026-11-20; 2,053 stars — [GitHub admindroid-community/powershell-scripts](https://github.com/admindroid-community/powershell-scripts) (GitHub API, 2026-12-17)
- Office365itpros (Tony Redmond's article scripts) is MIT, active (last push 2026-12-17) — [GitHub 12Knocksinna/Office365itpros](https://github.com/12Knocksinna/Office365itpros)

### Inferences
- For M365, a small studio-owned Graph script (oauth2PermissionGrants plus servicePrincipals appRoleAssignments, SharePoint sharing-link report) is likely the cleanest route; it is a short script, not a product.
- AdminDroid scripts without a license should be read for ideas, not copied into studio deliverables.

### Gaps
- Whether Maester, Prowler or Monkey365 have checks that enumerate consented apps or risky delegated permissions was not verified.
- Microsoft's built-in app governance / consent review features and their license requirements for Business Basic/Standard not researched.

## SaaS discovery and account inventory at small scale

### Takeaway
I found almost no living open source SaaS-discovery tool. The one candidate, Aperio (MIT, 1 star), is too new to rely on. The market is commercial (Nudge Security, BetterCloud, AccessOwl and others).

### Cited Findings
- Aperio: "Open-source SSPM for SIEM-native teams: detect SaaS posture risks, inventory OAuth shadow IT"; MIT; last push 2026-11-09; 1 star — [GitHub writer/aperio](https://github.com/writer/aperio) (GitHub API, 2026-12-17)
- Commercial players in OAuth/SaaS discovery: Nudge Security (offers a free shadow SaaS inventory), BetterCloud, Oleria, AccessOwl — [Nudge Security free inventory](https://www.nudgesecurity.com/try-nudge/free-shadow-saas-inventory-tool); [BetterCloud OAuth discovery](https://www.bettercloud.com/monitor/product-tip-oauth-discovery/); [AccessOwl launch](https://www.ycombinator.com/launches/LIZ-accessowl-discover-every-hidden-saas-app-and-their-users)
- One industry guide frames the discovery sources as identity provider logs (federated and OAuth apps), network logs, email (sign-ups), finance (paid tools) and browser — [NHI Mgmt Group shadow SaaS guide](https://nhimg.org/shadow-saas-discovery-guide)

### Inferences
- At 5 to 30 seats, the realistic "discovery" engagement is the OAuth grant export (GAM tokens or Graph), an Entra/Google sign-in app list, a mailbox search for sign-up and receipt emails, and the card statement, assembled by hand. That is also a natural thing for the studio to build as its own internal tool.

### Gaps
- No search was done for browser-extension-based open source discovery or for email-receipt parsers; none were found incidentally.

## Offboarding automation

### Takeaway
GAM7 has a one-line `deprovision` plus Drive and data transfer commands; CIPP has an offboarding job with progress tracking; for M365 outside CIPP, open source options are scripts (AdminDroid's lacks a license).

### Cited Findings
- GAM7 `gam <users> deprovision [popimap] [signout] [turnoff2sv]` deletes app-specific passwords, backup codes and OAuth access tokens, and optionally disables POP/IMAP, signs out and turns off 2SV; suspended users must be unsuspended first for backup codes — [GAM wiki: Users-Deprovision](https://github.com/GAM-team/GAM/wiki/Users-Deprovision)
- GAM7 also documents Drive transfer and Google data transfers (wiki pages Users-Drive-Transfer, Google-Data-Transfers) — [GAM wiki](https://github.com/GAM-team/GAM/wiki)
- CIPP backend includes `Invoke-CIPPOffboardingJob.ps1`, `Push-CIPPOffboardingTask.ps1`, `Push-CIPPOffboardingComplete.ps1` and a ListOffboardingProgress API — [GitHub CyberDrain/CIPP](https://github.com/CyberDrain/CIPP) (repo tree, 2026-12-17)
- AdminDroid scripts include "Automate M365 User Offboarding", "Convert User Mailboxes to Shared Mailboxes in Bulk", "Track offboarded user activities" (no license detected) — [GitHub admindroid-community/powershell-scripts](https://github.com/admindroid-community/powershell-scripts)

### Inferences
- A studio-written, MIT-licensed offboarding checklist script per platform (revoke sessions, reset auth methods, convert to shared mailbox, transfer OneDrive/Drive, remove from groups, hand over app ownership) is small and could be handed to the client as their own.

### Gaps
- The specific steps CIPP's offboarding wizard performs were not read.
- Other open source offboarding projects were not searched.

## CIPP specifically

### Takeaway
CIPP is AGPL-3.0, very active, and has moved (July 2026) to a single monorepo, CyberDrain/CIPP, now deployed as a Linux container (Craft runtime) instead of Azure Functions plus Static Web App. Hosted CIPP is €99/month. It does not strictly require a Microsoft partner relationship: "Single Tenant - Own Tenant Mode" plus "Add Direct Tenant" works without GDAP, with some features lost. For a solo practitioner with 5 to 15 tenants it is technically usable, but it is a standing multi-tenant admin console holding powerful credentials, which raises the custody and on-call stakes.

### Cited Findings
- Old repos KelvinTegelaar/CIPP and CIPP-API are archived (last push 2026-12-14); README: "This repository has moved... CyberDrain/CIPP" — [GitHub KelvinTegelaar/CIPP](https://github.com/KelvinTegelaar/CIPP) (GitHub API, 2026-12-17)
- CyberDrain/CIPP: AGPL-3.0; created 2026-07-20; releases v11.6.0 (2026-12-14), v11.5.0 (2026-11-30), v11.4.0 (2026-11-13) — [GitHub CyberDrain/CIPP](https://github.com/CyberDrain/CIPP) (GitHub API, 2026-12-17)
- Monorepo: Next.js/React frontend, PowerShell backend executed by the Craft runtime, Dockerfiles and docker-compose in `build/` — [CyberDrain/CIPP README](https://github.com/CyberDrain/CIPP/blob/main/README.md)
- Self-hosted migration moves "off the Function App and Static Web App architecture onto a single Linux container Web App", keeping the storage account and Key Vault — [CIPP migrating-to-the-new-infrastructure.md](https://github.com/CyberDrain/CIPP/blob/main/docs/setup/maintaining-cipp/migrating-to-the-new-infrastructure.md)
- Hosted subscriptions are €99/month via Stripe checkout; GitHub Sponsors billing continued only until October 1, 2026; paid "Professional Onboarding Services" exist — [CIPP sponsor-quick-start.md](https://github.com/CyberDrain/CIPP/blob/main/docs/setup/resources/sponsor-quick-start.md)
- Custom (non-AGPL) licenses are available to sponsors by agreement; contributors grant maintainers sublicensing rights via a CLA — [CIPP LICENSE.CustomLicenses.md](https://github.com/CyberDrain/CIPP/blob/main/LICENSE.CustomLicenses.md)
- Three modes: Multi Tenant GDAP (default), Multi Tenant plus partner tenant, and "Single Tenant - Own Tenant Mode... for if you would like to manage your own tenant and/or are not a Microsoft Partner"; direct tenants connect with their own service account and need roles such as Global Administrator assigned directly — [CIPP owntenant.md](https://github.com/CyberDrain/CIPP/blob/main/docs/setup/installation/owntenant.md)
- Direct tenants lose admin-portal links, some Defender alerts and the Inactive Users report (relies on a CSP report) — [CIPP gdap-invite-wizard.md](https://github.com/CyberDrain/CIPP/blob/main/docs/setup/installation/gdap-invite-wizard.md)

### Inferences
- AGPL: self-hosting for the studio's own use is fine; if the studio modified CIPP and let clients use it over the network, the modified source must be offered to those users. Using hosted CIPP avoids that question.
- A direct-tenant service account with Global Administrator in each client tenant, held in one console, is a high-value target and contradicts the "accounts in the client's own name" pitch unless the client can see and revoke it. For 5 to 15 tenants, scripts run per engagement are likely the better fit; CIPP makes sense only if the care plan grows to need standards enforcement and alerts across tenants.

### Gaps
- Azure monthly cost of the new container self-host was not found.
- Whether hosted CIPP's €99/month has tenant caps, and whether CyberDrain requires partner status for hosted customers, not verified.
- Security advisories for CIPP not checked.

## Platform changes through 2026 affecting these tools

### Takeaway
Microsoft retired the MSOnline and AzureAD PowerShell modules in 2025 (tools must use Microsoft Graph PowerShell or Entra PowerShell), and Azure mandatory MFA phase 2 covers Azure CLI/PowerShell control-plane writes. Built-in posture tools (Secure Score, Google security health) were not researched in this pass.

### Cited Findings
- MSOnline retirement window early April to late May 2025; AzureAD module support ended March 30, 2025 with retirement later moved to mid-October 2025; migrate to Microsoft Graph PowerShell SDK or Microsoft Entra PowerShell; Azure AD Graph API retirement separately from early September 2025 — [Microsoft Entra blog, Jan 2025](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/action-required-msonline-and-azuread-powershell-retirement---2025-info-and-resou/4364991); [Microsoft Entra blog, June 2025](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/important-update-azuread-powershell-retirement/4364989)
- Azure mandatory MFA: phase 1 covers Azure portal, Entra admin center and Intune admin center sign-ins; phase 2 (from October 1, 2025) covers Azure CLI, Azure PowerShell, mobile app, IaC and REST resource-management operations; workload identities are not affected — [Microsoft Learn: mandatory MFA](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication); [Azure blog: phase 2](https://azure.microsoft.com/blog/azure-mandatory-multifactor-authentication-phase-2-starting-in-october-2025/)
- A secondary source says the phase 2 postponement option ran to July 1, 2026 and that reads are not affected — [NHI Mgmt Group Azure MFA guide](https://nhimg.org/azure-mandatory-mfa-guide) (secondary; confirm on Microsoft Learn)

### Inferences
- Any old 365 script that still imports MSOnline or AzureAD (common in pre-2025 offboarding scripts and older auditors) is broken; prefer tools whose recent releases are Graph-based (Maester, Prowler, ScubaGear, Monkey365).
- The studio's admin account doing audits must have MFA regardless; app-only service principals (Prowler, ScubaGear non-interactive) are unaffected by Azure MFA enforcement but become standing credentials to delete after the engagement.

### Gaps
- Whether Microsoft Graph PowerShell or Exchange Online PowerShell sign-ins are now subject to MFA enforcement in 2026 was not confirmed from an official source.
- Google 2026 changes (2SV enforcement for admins, less-secure-app removal, Policy API changes) not researched.
- Whether Microsoft Secure Score, Entra recommendations or Google's security health page make an outside auditor unnecessary for 1 to 50 seat tenants not researched.
- Main commercial alternatives and prices per tool (Soteria Inspect, CoreView, Nudge Security, BetterCloud and similar) not verified, except hosted CIPP at €99/month.
