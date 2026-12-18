# Open source tools and open content for AI governance and AI data exposure at 1 to 50 staff (as of December 17, 2026)

Method note: repository facts (SPDX license id as GitHub reports it, latest release tag and date, last push date, archived flag, stars) were pulled from the GitHub REST API on 2026-12-17 and are cited to each repository page. Where GitHub reports `NOASSERTION`, the LICENSE file was read directly. Vendor admin facts come from vendor pages where I could fetch them; where only third-party blogs were found, that is said. About 15 tool calls were used, so several items below are flagged as unverified rather than guessed.

Use codes: (1) engine/content for a free tool on the studio site, (2) run by the studio from its own laptop, (3) installed in the client's own tenant, (4) hosted by the studio for several clients.

## Oversharing before Copilot or Gemini: what reports on SharePoint, OneDrive, Teams and Drive permissions, and what the vendors include at small-business license levels

### Takeaway
For Microsoft 365, buying one Microsoft 365 Copilot license unlocks nearly all of SharePoint Advanced Management (SAM), including the sharing-links, "Everyone except external users" and permission-state reports plus Restricted Content Discovery, so the realistic small-office path is the vendor's own reports, with CISA's ScubaGear (CC0) and PnP PowerShell (MIT) as studio-run checks from a laptop (use 2). For Google Workspace, Gemini sees exactly what the user can see, and the best open source audit route is GAM (Apache-2.0) run by the studio, since Google's richer exposure reports sit in higher editions; I found no maintained, purpose-built open source "oversharing report" for either platform.

### Cited Findings
- Microsoft: "If your organization assigns at least one Microsoft Copilot license to a user, SharePoint administrators get access to the SharePoint Advanced Management (SAM) features." Included with Copilot (WW): Content management assessment, block download policy, enterprise app insights, Conditional Access by authentication context, Restricted Access Control, Restricted Content Discovery (keeps sites out of Copilot unless a user recently interacted), sharing-links report, Everyone-except-external-users insights, permission state reports for sites, OneDrive and files, site access review, site ownership/inactive site/attestation policies, change history. Page updated 2026-08-18 — [Microsoft Learn: SAM features in Copilot licenses](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-features-copilot-license)
- Exceptions on the same page: the sensitivity-labels report "Requires E5 or G5"; "Restricted site creation by apps" requires the separate SAM Plan 1 add-on — [Microsoft Learn](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-features-copilot-license)
- SAM Plan 1 add-on for tenants without Copilot is reported at $3/user/month by a secondary source; one blog also warns that once ongoing policies are set, all users should be licensed (not confirmed against Microsoft licensing terms) — [ITtrip summary](https://en.ittrip.xyz/microsoft-365/sam-copilot-licenses); [Syskit](https://www.syskit.com/blog/sharepoint-advanced-management-copilot)
- Microsoft 365 Copilot Business: $21/user/month list, requires a Microsoft 365 Business plan, under 300 users — [Microsoft 365 blog, 2025-12-02](https://www.microsoft.com/en-us/microsoft-365/blog/2025/12/02/microsoft-365-copilot-business-the-future-of-work-for-small-businesses/). Bundle and promo prices conflict across sources: Microsoft's March 2026 post lists Business Basic + Copilot Business $28 and Business Premium + Copilot Business $43 from 2026-07-01 — [Microsoft Tech Community](https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/act-now-lock-in-current-pricing-on-microsoft-365-copilot/ba-p/4502628); SoftwareOne (May 2026) lists different bundle prices — [SoftwareOne](https://www.softwareone.com/en/channel-partner/articles/2026/05/26/lower-copilot-prices-bigger-partner-opportunity). A partner post reports a 15% promo ($18) extended through 2026-12-31 — [Microsoft partner blog](https://partner.microsoft.com/da-dk/blog/article/partner-led-smb-m365-copilot)
- Google: "Gemini has the same access to Workspace data as you do... it can only access files in Drive that have been shared with you"; if a file's owner disallows download, copy and print, Gemini can't access it even if shared — [Google Workspace Learning Center](https://support.google.com/a/users/answer/17010577?hl=en)
- Google blog says Drive trust rules help restrict Gemini's reach by controlling internal/external sharing — [Google Workspace blog](https://workspace.google.com/blog/ai-and-machine-learning/enterprise-security-controls-google-workspace-gemini). A vendor blog (unconfirmed against Google) says Business Standard admins get general-access defaults, shared drive restrictions, owner download/print/copy restrictions, default labels, a Workspace data-source toggle and log search, while the security investigation tool is not in Business Standard and the file exposure report needs Enterprise Plus — [Jazz Security](https://jazz.security/dlp-explained/dlp-basics/gemini-showed-employee-confidential-file-what-now/)
- Open source, Microsoft side:
  - cisagov/ScubaGear: CC0-1.0, v2.0.0 released 2026-10-22, pushed 2026-12-17, ~2.9k stars, maintained by CISA. Baseline assessment of M365 settings (tenant-level, includes SharePoint/OneDrive sharing settings), not a per-file report — [GitHub](https://github.com/cisagov/ScubaGear)
  - pnp/powershell: MIT, v3.5.0 2026-11-11, active, community (PnP) project — [GitHub](https://github.com/pnp/powershell); pnp/cli-microsoft365: MIT, latest tag v12.1.0, pushed 2026-12-12 — [GitHub](https://github.com/pnp/cli-microsoft365). These can enumerate sites, sharing links and permissions (my knowledge; scripting needed).
  - Microsoft365DSC: MIT, release 2.26.1209.1 on 2026-12-10, now under its own org — [GitHub](https://github.com/Microsoft365DSC/Microsoft365DSC). Configuration-as-code export; too heavy for a 10-person office except as a studio snapshot tool.
  - dirkjanm/ROADtools: MIT, pushed 2026-12-07, no GitHub releases — [GitHub](https://github.com/dirkjanm/ROADtools). Entra ID recon/offensive-research oriented; out of scope for client delivery.
- Open source, Google side:
  - GAM-team/GAM: Apache-2.0, v7.56.04 released 2026-12-14, pushed 2026-12-17 — [GitHub](https://github.com/GAM-team/GAM). GAM7 needs paid or Education/Nonprofit Workspace editions, admin authorization, and a service account with domain-wide delegation to read users' Drive files — [GAM wiki](https://github.com/GAM-team/GAM/wiki/Reports-Drive-File-ACLs)
  - cisagov/ScubaGoggles (Google Workspace baseline from CISA): latest tag v1.1.0 — [GitHub](https://github.com/cisagov/ScubaGoggles) (license and release date not pulled; verify)
  - GitHub search for "google drive sharing audit" returned only abandoned hobby scripts (e.g. one MIT repo last updated 2020-04-01, 2 stars) — [GitHub](https://github.com/vaginessa/google-drive-sharing-audit); a search for "sharepoint oversharing report" returned no repositories.

### Inferences
- For a Microsoft client planning Copilot, one Copilot Business seat (~$18–21/month) buys the oversharing reports outright; that is cheaper and safer than any open source build, and the studio's value is running and interpreting them (use 3, client-owned). ScubaGear is the best free, government-backed baseline the studio can run from its laptop (use 2) and its CC0 output/policy text can feed content (use 1).
- For Microsoft clients with no Copilot license, the gap is per-file link visibility; PnP PowerShell scripts run by the studio are the open route, but they require a privileged app registration in the client tenant — a credential the studio would hold temporarily and must remove.
- For Google clients, GAM is the only mature open option for a whole-domain "anyone with the link"/external-sharing listing; it needs super-admin plus domain-wide delegation, so it should be set up in the client's own project and deleted or handed over at the end.
- Setup time estimates (studio judgement, not sourced): ScubaGear 1–2 hours first run; GAM 1–2 hours setup plus report time; monthly upkeep near zero if not kept installed.

### Gaps
- Microsoft Restricted SharePoint Search status and whether it is still offered in December 2026; whether the SAM reports are available to Business Premium tenants without Copilot — not verified.
- Google: an official edition table for Drive sharing/exposure reports and Gemini data-source controls at Business Starter/Standard was not fetched; the edition details above are from a vendor blog.
- ScubaGoggles license and release date; ScubaGear's exact SharePoint/OneDrive checks in v2.0.0 not read.
- Microsoft 365 Copilot Chat (free tier) controls and what it can reach were not verified.

## Shadow AI discovery at small scale

### Takeaway
Realistic no-IT options are: OAuth/third-party app grant listings in the Microsoft Entra and Google admin consoles (built in), a DNS filter's query log (Pi-hole, AdGuard Home, or hosted NextDNS), and the open ai.robots.txt list as a ready-made domain/user-agent list. Browser management via Chrome Enterprise Core/Edge was not verified in this pass.

### Cited Findings
- AdGuardTeam/AdGuardHome: GPL-3.0, v1.0.2 released 2026-12-07, pushed 2026-12-17, ~39k stars — [GitHub](https://github.com/AdguardTeam/AdGuardHome). GPL-3.0 obligates source sharing if the studio distributes modified binaries; hosting it unmodified for clients (use 4) carries no extra obligation under GPL-3.0 (not AGPL).
- pi-hole/pi-hole: GitHub reports NOASSERTION; LICENSE file states "This software is licensed under the European Union Public License (EUPL)" (SPDX EUPL-1.2 per file; version string not confirmed), v6.6 released 2026-11-11 — [GitHub](https://github.com/pi-hole/pi-hole). EUPL is copyleft and covers network/SaaS distribution, relevant to use 4 if modified.
- Microsoft SAM's "Enterprise app insights" (included with one Copilot license) shows non-Microsoft applications registered in Entra and how they access SharePoint content — [Microsoft Learn](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-features-copilot-license)
- GAM can list Workspace OAuth tokens per user (my knowledge; confirm on the GAM wiki) — [GitHub](https://github.com/GAM-team/GAM)
- ai-robots-txt/ai.robots.txt: MIT, pushed 2026-12-10, "A list of AI agents and robots to block" — [GitHub](https://github.com/ai-robots-txt/ai.robots.txt)

### Inferences
- A DNS log only helps if every device uses the filter, which at a church or 10-person office means a router setting plus laptops off-site; hosted NextDNS is the least upkeep but is commercial. A one-week DNS log review during an engagement (use 2/3) is realistic; continuous monitoring is not, given no 24/7 coverage.
- The highest-value, lowest-effort discovery is an OAuth app-grant review in the admin console, since AI notetakers and "connect your Drive" assistants show up there.

### Gaps
- Chrome Enterprise Core and Edge management policy coverage (extension inventory, blocking extension install by permission) as of December 2026 not verified.
- NextDNS pricing and log retention not verified.
- No open source tool built specifically for small-org "shadow AI" inventory was found in this pass.

## Admin settings in ChatGPT Business, Claude Team, Microsoft 365 Copilot and Gemini

### Takeaway
A settings checklist is the deliverable: each vendor now has a no-training default for business plans and admin switches for connectors/agents, but defaults differ (ChatGPT Business connectors default on; Claude Team's unified Chat and Cowork turned on by default 2026-12-01). Several retention details are unclear from public pages and need a console walkthrough.

### Cited Findings
- ChatGPT Business (renamed from Team 2025-08-29): "OpenAI won't train on your workspace's data"; Standard $25/user/month monthly or $20 annual; Premium $125 monthly or $100 annual; includes Apps, Company Knowledge and ChatGPT Agent; admins manage users, roles, usage visibility and spend controls — [OpenAI Help](https://help.openai.com/en/articles/8792828-what-is-chatgpt-team)
- OpenAI release notes (per secondary summary): connectors default off for Enterprise, default on for Business; reviewed under Workspace settings → Apps — [OpenAI Enterprise release notes](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes) (summary via search; I did not read the exact entry)
- ChatGPT Business retention: sources conflict (custom retention described as Enterprise-only vs Business admins controlling retention) — [Bearly](https://bearly.ai/guides/chatgpt-business-vs-enterprise); [Jazz Security](https://jazz.security/dlp-explained/dlp-basics/does-chatgpt-train-on-company-data/)
- Claude Team: owners can turn on "Chat and Cowork unified" under Organization settings > Capabilities; it turns on by default 2026-12-01 unless an owner keeps it off — [Claude Help Center](https://support.claude.com/en/articles/18342806). Connector policies (Blocked, Needs approval) under Organization settings > Connectors, enforced per call — [same](https://support.claude.com/en/articles/18342806); Cowork can be disabled org-wide, "Run Cowork in the cloud" is on by default on Team, "Always allow" for write-capable connector tools is off by default — [Claude Help Center](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans); Team has no custom roles — [Claude Help Center](https://support.claude.com/en/articles/13930458)
- Gemini for Workspace: admins can turn Gemini on/off per app, OU or group, and choose data sources; turning Gemini off in Drive does not stop Gemini in another app reading Drive files (secondary) — [Google Workspace Learning Center](https://support.google.com/a/users/answer/17010577?hl=en); [Jazz Security](https://jazz.security/dlp-explained/dlp-basics/how-to-control-gemini-agent-and-minis-in-google-workspace/)
- Microsoft 365 Copilot: SAM controls above; Restricted Content Discovery keeps sites out of Copilot — [Microsoft Learn](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-features-copilot-license)

### Inferences
- The studio can offer a dated, per-vendor "AI settings sheet" in the client's own console (use 3) and publish a generic version on its site (use 1). These settings change monthly (Claude's 2026-12-01 default flip is an example), so the sheet needs a re-check date.

### Gaps
- Claude Team retention settings and training defaults; Microsoft Copilot Chat agent and web-grounding controls; Gemini Business-edition conversation retention — not verified on vendor pages.

## Prompt and data redaction: Presidio, LLM Guard, NeMo Guardrails, Guardrails AI, AI gateways

### Takeaway
All of these are developer components, not office tools; none is usable by a 10-person office without someone building and hosting an app around it. LLM Guard is archived. Presidio has moved to a new organization. LiteLLM is MIT except its enterprise directory.

### Cited Findings
- Presidio now lives at data-privacy-stack/presidio (redirect from microsoft/presidio): MIT, release 2.2.366 on 2026-10-27, pushed 2026-12-17, ~12k stars, owned by an organization account, homepage presidio.dataprivacystack.org — [GitHub](https://github.com/data-privacy-stack/presidio). Who funds the new org was not determined.
- protectai/llm-guard: MIT, **archived** (archived flag true), last push 2026-07-08 — [GitHub](https://github.com/protectai/llm-guard)
- NVIDIA NeMo Guardrails, now NVIDIA-NeMo/Guardrails: LICENSE.md is Apache-2.0 (GitHub reports NOASSERTION), v0.25.0 on 2026-11-19, active — [GitHub](https://github.com/NVIDIA-NeMo/Guardrails)
- guardrails-ai/guardrails: Apache-2.0, v0.11.0 on 2026-08-14, pushed 2026-12-15 — [GitHub](https://github.com/guardrails-ai/guardrails)
- BerriAI/litellm: LICENSE says content under "litellm/enterprise/" uses a separate license and everything else is MIT; v1.114.0 on 2026-12-16 — [GitHub](https://github.com/BerriAI/litellm)
- Portkey-AI/gateway: MIT, last release v1.15.2 on 2026-01-12, pushed 2026-11-20 — [GitHub](https://github.com/Portkey-AI/gateway)

### Inferences
- A gateway with redaction only helps if staff use AI through it, i.e. via an API front end the studio hosts. Staff using the ChatGPT or Copilot apps bypass it entirely. For this market, the redaction "control" is the policy plus vendor no-training plans.
- Presidio (MIT) is the one component that could power a free, browser- or server-side "scrub this text before you paste it" tool on the studio site (use 1), with the caveat that it misses context-dependent sensitive data.

### Gaps
- Funding/maintainer change behind Presidio's move; reason LLM Guard was archived; any security advisories for LiteLLM in 2026 — not checked.

## Private AI chat: Open WebUI, LibreChat, AnythingLLM, Jan, Ollama

### Takeaway
All are healthy, but hosting one for a client trades a $20–25/user/month business plan with vendor security for studio-owned uptime, patching and model costs. Open WebUI's license is no longer a plain BSD: it bars removing Open WebUI branding above 50 end users in a rolling 30 days.

### Cited Findings
- open-webui/open-webui: custom "Open WebUI License" (GitHub: NOASSERTION), v0.14.1 on 2026-12-17, ~161k stars. Clause 4 prohibits altering or removing "Open WebUI" branding except where end users do not exceed fifty in any rolling 30-day period, with written permission, or with an enterprise license; contributors sign a CLA — [GitHub LICENSE](https://github.com/open-webui/open-webui)
- LibreChat (now LibreChat-AI/LibreChat): MIT, latest tag v0.8.9 (no GitHub "latest release" object), pushed 2026-12-17 — [GitHub](https://github.com/LibreChat-AI/LibreChat)
- Mintplex-Labs/anything-llm: MIT, v1.21.0 on 2026-12-11 — [GitHub](https://github.com/Mintplex-Labs/anything-llm)
- janhq/jan: LICENSE is Apache-2.0, copyright Menlo Research (GitHub: NOASSERTION), v0.8.8 on 2026-10-28 — [GitHub](https://github.com/janhq/jan)
- ollama/ollama: MIT, v0.40.23 on 2026-12-14 — [GitHub](https://github.com/ollama/ollama)
- Commercial comparison: ChatGPT Business Standard $20–25/user/month with no training on workspace data — [OpenAI Help](https://help.openai.com/en/articles/8792828-what-is-chatgpt-team); Copilot Business $21 — [Microsoft](https://www.microsoft.com/en-us/microsoft-365/blog/2025/12/02/microsoft-365-copilot-business-the-future-of-work-for-small-businesses/)

### Inferences
- For a 10-person office, a self-hosted chat front end still needs a model: either an API key (data still goes to a provider) or local hardware (expensive, slower models). Hosting for several clients (use 4) makes the studio a data processor with uptime duties it cannot meet without 24/7 coverage. Recommend business plans; keep Jan/Ollama as an option for one person who must keep a document fully local.
- Open WebUI's branding clause is a non-issue under 50 users but makes it unsuitable for a white-labelled multi-client service.

### Gaps
- Security advisories for Open WebUI and LibreChat in 2026 not checked; LM Studio terms not checked.

## Agents and MCP: scanners, gateways, permission auditors

### Takeaway
Tools exist and are active (Snyk agent-scan, formerly Invariant's mcp-scan; Cisco's mcp-scanner; Microsoft's agent-governance-toolkit), but they target developers' machines and agent builders. At 1–50 staff the control that matters is the vendor's connector approval switch (Claude's Blocked/Needs approval policies, ChatGPT's Apps settings). Docker's MCP gateway repo is archived.

### Cited Findings
- snyk/agent-scan (redirect from invariantlabs-ai/mcp-scan): Apache-2.0, v0.7.4 on 2026-12-10, "Security scanner for AI agents, MCP servers and agent skills" — [GitHub](https://github.com/snyk/agent-scan)
- cisco-ai-defense/mcp-scanner: Apache-2.0, 4.8.9 on 2026-12-15 — [GitHub](https://github.com/cisco-ai-defense/mcp-scanner)
- modelcontextprotocol/inspector: GitHub reports NOASSERTION (license not read), latest release 2.19.0 on 2026-12-11, v2 in alpha tags — [GitHub](https://github.com/modelcontextprotocol/inspector)
- microsoft/agent-governance-toolkit: MIT, last release v4.1.0 on 2026-06-09, pushed 2026-12-17; describes policy enforcement and sandboxing for autonomous agents — [GitHub](https://github.com/microsoft/agent-governance-toolkit)
- docker/mcp-gateway: MIT, **archived** — [GitHub](https://github.com/docker/mcp-gateway); lasso-security/mcp-gateway: MIT, last release v1.2.0 2026-01-21, ~400 stars, little activity since January — [GitHub](https://github.com/lasso-security/mcp-gateway)
- Claude Team connector policies and write-tool "Always allow" off by default — [Claude Help Center](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans)

### Inferences
- A studio could run agent-scan from its laptop (use 2) on the one or two staff who run desktop MCP servers, but most clients will have none. Worth a single line in the ground rules ("no new connectors without approval") rather than a tool.

### Gaps
- Independent 2025–2026 research on MCP risk not gathered in this pass.

## AI notetakers and meeting bots; open source transcription

### Takeaway
Each platform has its own lever (Zoom marketplace app approval, Teams external-bot lobby setting, Google Meet access type plus API controls) and none blocks laptop-side notetakers that never join the call. Open source local transcription is mature and permissively licensed (whisper.cpp, faster-whisper, WhisperX, Meetily).

### Cited Findings
- Zoom: require admin approval for publicly listed Marketplace apps; Teams: "Manage external bots and their access to meetings" meeting-policy setting with approval-when-detected default and a newer block option; Meet: Trusted/Restricted access, Gemini automatic note-taking off, API controls. Laptop-side notetakers (e.g. Granola) bypass lobby controls. All from third-party guides, not vendor docs — [acta.ai](https://acta.ai/answers/block-ai-notetaker-bots); [Reline](https://www.reline.so/blog/how-to-block-ai-notetakers-from-your-meetings)
- The Microsoft Teams settings reference (updated 2026-12-03) did not contain an external-bot setting in the text I searched, so the Teams setting above is unconfirmed on Microsoft Learn — [Microsoft Learn](https://learn.microsoft.com/en-us/microsoftteams/settings-policies-reference)
- ggml-org/whisper.cpp: MIT, v1.9.6 on 2026-11-23 — [GitHub](https://github.com/ggml-org/whisper.cpp); SYSTRAN/faster-whisper: MIT, last release v1.2.1 2025-10-31, pushed 2026-12-17 — [GitHub](https://github.com/SYSTRAN/faster-whisper); m-bain/whisperX: BSD-2-Clause, v3.8.6 2026-05-25 — [GitHub](https://github.com/m-bain/whisperX); openai/whisper: MIT, last release v20250625 — [GitHub](https://github.com/openai/whisper)
- Zackriya-Solutions/meetily (formerly meeting-minutes): MIT, v0.5.1 on 2026-12-17, ~33k stars, local meeting notetaker — [GitHub](https://github.com/Zackriya-Solutions/meetily); fastrepl/anarlog (formerly hyprnote): MIT, desktop_v2.0.19 on 2026-12-17 — [GitHub](https://github.com/fastrepl/anarlog)

### Inferences
- The deliverable is policy + an OAuth grant cleanup (remove Otter/Fireflies/Read grants) + the per-platform switch. Recommending Meetily to a church office is plausible for one admin on a Mac, but it is pre-1.0 (v0.5.1) and the studio should not support it.

### Gaps
- Official Zoom, Microsoft and Google documentation for bot controls and their license tiers not fetched.

## Policy content and state AI laws

### Takeaway
Templates exist from TechSoup, NTEN, NC Center for Nonprofits, data.org and AICPA, but I found no explicit open license on any of them; NIST AI RMF and its GenAI profile (AI 600-1) are federal works and the safest base text. State laws reaching small employers mostly concern AI in hiring/employment decisions: Illinois and Texas in force since 2026-01-01; Colorado's AI Act was repealed and replaced by an ADMT act effective 2027-01-01; California's CPPA ADMT rules have a 2027-01-01 compliance date.

### Cited Findings
- TechSoup Generative AI Usage Policy Template (Word) — [TechSoup](https://page.techsoup.org/hubfs/ai-resources/TechSoup-Generative-AI-Usage-Policy-Template.docx?hsLang=en); TechSoup's 2023 AI Usage Policy guide was funded by Microsoft — [TechSoup PDF](https://page.techsoup.org/hubfs/Downloads/AI-Usage-Policy.pdf); NC Center for Nonprofits template — [ncnonprofits.org](https://ncnonprofits.org/media/495/download); data.org template — [data.org](https://data.org/wp-content/uploads/2024/11/Generative-AI-Policy-Template.pdf); AICPA not-for-profit GenAI policy — [AICPA-CIMA](https://www.aicpa-cima.com/resources/download/not-for-profit-generative-artificial-intelligence-policy); ABA Business Law Today, June 2026, top ten nonprofit AI policy considerations — [ABA](https://www.americanbar.org/groups/business_law/resources/business-law-today/2026-june/top-ten-ai-usage-policy-considerations-nonprofits). No license terms found on any.
- Colorado: SB 26-189 signed 2026-05-14 repealed the Colorado AI Act and replaced it with an Automated Decision-Making Technology Act effective 2027-01-01 (notice, explanation of adverse outcomes, human review on request); Illinois HB 3773 in force 2026-01-01 (Illinois withdrew proposed notice rules in June 2026); Texas TRAIGA in force 2026-01-01 (intent-based, AG enforcement, 60-day cure); California FEHA AI rules live and CPPA ADMT compliance by 2027-01-01 — [Seyfarth](https://www.seyfarth.com/news-insights/artificial-intelligence-legal-roundup-colorado-postpones-implementation-of-ai-law-as-california-finalizes-new-employment-discrimination-regulations-and-illinois-disclosure-law-set-to-take-effect.html); [Epstein Becker Green](https://www.ebglaw.com/insights/publications/workplace-ai-regulation-in-2026-how-employers-can-navigate-the-changing-legal-landscape); [Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/whose-rules-govern-the-algorithmic-boss-state-ai-employment-laws-federal-preemp.html). Sources differ on details; the Colorado SB 26-189 claim comes from the search summary and should be confirmed on leg.colorado.gov.

### Inferences
- The studio's free policy should be written from NIST text and its own words, citing (not copying) TechSoup/NTEN, unless written permission is obtained.

### Gaps
- NIST AI 600-1, CISA AI data security guidance, SBA/FTC pages and denominational guidance were not fetched; reuse terms for NTEN's template unknown; employee-count thresholds in each state law not verified.

## Deepfake and voice-clone payment fraud

### Takeaway
Official guidance is procedural: agree a secret word, hang up and call back on a number you find yourself, confirm independently before sending money. Evidence on detection tools supports the studio's stance: they degrade sharply outside the lab and humans beat free public detectors in a 2026 study. I found no reliable open source detector to recommend.

### Cited Findings
- FBI PSA I-120324-PSA (Dec 2024) recommends a secret word or phrase with family; later FBI PSA I-121925-PSA (2025-12-19) on impersonation of senior officials advises independently finding a number and calling back before sending money (seen via secondary summaries, not ic3.gov) — [Vorp Labs summary](https://vorplabs.com/ai-threat-monitoring/voice-cloning-scams); [Tribe AI summary](https://tribeai.com.br/en/articles/deepfake-voice-clone-fraud-official-guidance/)
- NIST's deepfake forensics program cites a gap between high research accuracy and real-world use and weak robustness to post-processing — [NIST AI Challenges: Forensics](https://ai-challenges.nist.gov/forensics); [NIST Guardians](https://www.nist.gov/programs-projects/guardians-forensic-evidence). A 45–50% operational degradation figure appears on a NIST page with a footnote I could not verify — [NIST](https://www.nist.gov/node/1912466)
- March 2026 arXiv study: six free public detectors tested with investigators; forensic tools caught most fakes but flagged real images, classifiers missed many fakes, human evaluators beat all tools — [arXiv 2603.04456](https://arxiv.org/abs/2603.04456)
- GitHub search for audio deepfake detection returned only unlicensed student repositories with 0–2 stars — e.g. [GitHub](https://github.com/akashkumartiwariofficial-boop/cipher-ai-voice-fraud-detection); the well-known DFDC winning solution (MIT) was last updated 2023-02-11 — [GitHub](https://github.com/selimsef/dfdc_deepfake_challenge)

### Inferences
- A payment-change call-back procedure card plus a safe-word policy is the product; no tool belongs in the engagement.

### Gaps
- Original FBI PSA text not fetched; FinCEN deepfake alert (FIN-2024-Alert004) not checked.

## AI visibility: AI crawler access and llms.txt

### Takeaway
Two maintained, permissive open projects cover this: ai.robots.txt (MIT) for the list of AI crawler user-agents and the llms.txt spec repo (Apache-2.0). A free "can AI crawlers read your site" checker on the studio site is buildable from these (use 1) with little upkeep beyond pulling the list.

### Cited Findings
- ai-robots-txt/ai.robots.txt: MIT, pushed 2026-12-10 — [GitHub](https://github.com/ai-robots-txt/ai.robots.txt)
- AnswerDotAI/llms-txt: Apache-2.0, pushed 2026-12-03, "The /llms.txt file, helping language models use your website" — [GitHub](https://github.com/AnswerDotAI/llms-txt)

### Inferences
- MIT/Apache obligations for use 1 are attribution only (keep the notice). Whether major assistants actually read llms.txt is unproven; the checker should report facts (robots rules per bot, file present) without promising rankings.

### Gaps
- No open source tool for "how does my organization appear in AI answers" was evaluated; evidence that any assistant uses llms.txt not gathered.
