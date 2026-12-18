# Open source and openly licensed tools for phishing practice, awareness training, policies, compliance, risk, incident response and questionnaires (1 to 50 staff), as of December 17, 2026

Method note: repository facts (license file, archived flag, last push, latest release, published security advisories) were pulled from the GitHub API on 2026-12-17 with `gh api repos/<owner>/<repo>`, `/license`, `/releases/latest` and `/security-advisories`. Those are cited to the repository URL. Everything else is cited to the page fetched or the search result. Items marked "unverified" were not confirmed on a primary page in this session.

## Phishing practice: Gophish, its forks, built-in Microsoft and Google options, deliverability and consent, the evidence, and commercial prices

### Takeaway
Upstream Gophish (MIT) is alive on paper but dormant: no release since v0.12.1 (September 2022) and no commit since September 2024. The maintained forks are tiny hobby projects. Microsoft's own Attack simulation training needs Defender for Office 365 Plan 2 or E5, which most 10-person offices don't have. The strongest recent evidence (UC San Diego Health, 2025; ETH Zurich, 2022) says annual training and click-then-train simulations barely change behavior, and embedded training can make things worse. For a one-person studio, running simulated phishing is low value and carries real deliverability and trust costs. Report-button habits, MFA and email authentication give a better return.

### Cited Findings
**Gophish health and license**
- Gophish license is MIT ("Gophish Community Edition", copyright 2013-2020 Jordan Wright). MIT allows commercial use, modification and hosting for several clients; the only obligation is keeping the copyright and permission notice. — [gophish/gophish LICENSE](https://github.com/gophish/gophish/blob/master/LICENSE)
- Latest release v0.12.1, published 2022-09-14. Last push to the repository 2024-09-23 ("Update workflow actions and Go versions", "Enforce account locks when creating new users"). The commit before that was 2023-09-15. Not archived; about 14,500 stars. No published GitHub security advisories returned by the API. — [gophish/gophish](https://github.com/gophish/gophish)
- CISA's fork (cisagov/gophish) last pushed 2023-03-06, so it is not a maintained alternative. — [cisagov/gophish](https://github.com/cisagov/gophish)
- gophish-ng (raginx/gophish-ng), MIT, latest release v0.19.0 on 2026-12-15, last push 2026-12-15, 28 stars. A directory listing says it moves the Go toolchain from 1.13 to 1.26+ and from gorm v1 to v2. Small, effectively one maintainer. — [raginx/gophish-ng](https://github.com/raginx/gophish-ng); [cybersectools listing](https://cybersectools.com/tools/gophish-ng.md); [AlternativeTo](https://alternativeto.net/software/gophish-ng/about/)
- Other forks found (Anglerphish, BluePhish, Vantage, PhishHook, evilgophish) are side projects or red-team tooling. Anglerphish was described in March 2026 as a side project that started small; PhishHook strips the "X-Server: gophish" header for red teamers. Not verified for activity. — [Anglerphish write-up](https://infosecwriteups.com/anglerphish-6dc3e5520242); [BluePhish](https://github.com/netricsag/bluephish); [evilgophish](https://github.com/jarp0l/evilgophish)

**Microsoft 365 built-in**
- "Attack simulation training requires a Microsoft 365 E5 or Microsoft Defender for Office 365 Plan 2 license." E3 customers get a trial subset: only a Credential Harvest payload and the "ISA Phishing" or "Mass Market Phishing" training experiences. Page updated 2026-12-05. — [Microsoft Learn: Get started using Attack simulation training](https://learn.microsoft.com/en-us/defender-office-365/attack-simulation-training-get-started)
- Attack simulation training also offers training-only campaigns and "How-to Guide" payloads (for example "How to report phishing messages") that teach without testing. Microsoft runs its own simulation domains, which can be blocked by Google Safe Browsing. — [same page](https://learn.microsoft.com/en-us/defender-office-365/attack-simulation-training-get-started)
- For a non-Microsoft simulator (Gophish or a vendor), Microsoft 365 needs the "advanced delivery policy": at least one MAIL FROM or DKIM domain (up to 50) and at least one sending IP (up to 10). Without it, Microsoft does not allow allowlists or filter bypass for high-confidence phishing. Messages matched by the policy aren't filtered, ZAP takes no action, and Safe Links wraps but doesn't block URLs. Direct-injection mail bypasses transport and isn't covered. Changing the policy needs Security Administrator plus Exchange Organization Management. — [Microsoft Learn: advanced delivery policy](https://learn.microsoft.com/en-us/defender-office-365/advanced-delivery-policy-configure)

**Google Workspace**
- Google has no built-in phishing simulator found in this research. Vendor guides (KnowBe4, Sophos, Trend, BullPhish ID) use the Admin console: Gmail > Spam, Phishing and Malware > Email allowlist with the simulator's sending IPs, plus an Inbound gateway entry to suppress warning banners. Trend says its sending IPs change, so recheck before each campaign, and keep the settings on only for the campaign. Google's documentation says allowlist settings don't override the Quarantine action. — [KnowBe4 Google Workspace allowlisting](https://support.knowbe4.com/hc/en-us/articles/115002797527); [Trend Vision One Google Workspace allow list](https://docs.trendmicro.com/en-us/documentation/article/trend-vision-one-set-up-google-workspace-allow-list); [Sophos Phish Threat for Google](https://docs.sophos.com/fusion/Customer/help/en-us/ManageYourProducts/PhishThreat/SetupPhishThreatforGoogle/); [Google: Advanced phishing and malware protection](https://knowledge.workspace.google.com/admin/gmail/advanced/advanced-phishing-and-malware-protection?hl=en)

**Evidence on whether training and simulations work**
- UC San Diego Health study ("Understanding the Efficacy of Phishing Training in Practice", Ho, Mirian, Savage, Voelker et al., IEEE Symposium on Security and Privacy 2025): eight-month randomized controlled trial, 10 campaigns, about 19,500 employees. Recently completed annual training showed no significant difference in susceptibility versus no training. Embedded training cut click likelihood by only about 2%. Most people spent a minute or less on embedded training, and about a third closed it immediately. By month eight more than half had clicked at least one lure. Lures varied from 1.8% (Outlook password update) to 30.8% (vacation policy update). The authors recommend technical controls such as MFA over relying on training. — [paper PDF](https://sysnet.ucsd.edu/~voelker/pubs/phishtrain-oakland25.pdf); [UC San Diego Today](https://today.ucsd.edu/story/cybersecurity-training-programs-dont-prevent-employees-from-falling-for-phishing-scams); [HR Dive](https://www.hrdive.com/news/employees-dont-learn-anything-from-phishing-training/760846/); [EurekAlert](https://www.eurekalert.org/news-releases/1098573)
- Interactive training did better than static material (one secondary report puts it at 19% lower likelihood), but completion was low. — [UChicago CS](https://www.computerscience.uchicago.edu/news/new-study-reveals-gaps-in-common-types-of-cybersecurity-training); [TechSpot](https://www.techspot.com/news/109361-study-shows-mandatory-cybersecurity-courses-do-not-stop.html)
- ETH Zurich ("Phishing in Organizations: Findings from a Large-Scale and Long-Term Study", Lain, Kostiainen, Čapkun, IEEE S&P 2022): 15 months, more than 14,000 employees. Simulated exercises combined with voluntary embedded training did not improve resilience and made employees more susceptible. Email warnings worked, and short warnings worked as well as detailed ones. Crowd-sourced reporting by employees was effective and practical. — [arXiv 2112.07498](https://arxiv.org/pdf/2112.07498); [SecurityWeek](https://securityweek.com/research-simulated-phishing-tests-make-organizations-less-secure)
- A follow-up by Lain and colleagues ("Content, Nudges and Incentives", arXiv 2409.01378) studies embedded training further; its findings weren't read in detail here. — [arXiv 2409.01378](https://arxiv.org/html/2409.01378v1)

**Commercial prices (10 to 25 users)**
- KnowBe4 publishes monthly per-seat MSRP on a three-year term; a search snippet shows $2.40 and $3.75 per seat per month in the 25-50 user band, tier labels unconfirmed. KnowBe4 has no Silver or Gold tier names any more. — [KnowBe4 pricing](https://www.knowbe4.com/pricing); [KnowBe4 SAT pricing](https://knowbe4.com/pricing-security-awareness-training)
- G2 lists KnowBe4 SAT editions from $1.70 to $2.65 (page last updated January 2025, likely stale). — [G2 KnowBe4 pricing](https://g2.com/products/knowbe4-security-awareness-training/pricing)
- Wizer has a free plan; paid plans start around $25 per user per year, per G2. — [G2 Wizer pricing](https://www.g2.com/products/wizer/pricing)
- Huntress Managed SAT (formerly Curricula) has a public pricing page, but no figure was captured in this session. — [Huntress SAT pricing](https://www.huntress.com/pricing/sat)

### Inferences
- Gophish (MIT) is legally fine for all four uses, including hosting for several clients, but upstream is a 2022 binary on old dependencies. Hosting it for clients means taking on its patching alone, or betting on a 28-star fork. Realistic upkeep for a self-hosted instance with its own sending domain: 2 to 4 hours a month plus per-campaign setup (allowlisting in each tenant, DNS, checking IPs). This is an estimate, not a measured figure.
- Every simulation from a studio-run Gophish needs admin changes inside each client tenant (advanced delivery policy in Microsoft 365, allowlist and inbound gateway in Google). Those are filter bypasses. If the studio's sending IP or domain is ever compromised, that bypass becomes an attack path into clients. That cuts against a custody business.
- Most small offices on Microsoft 365 Business Premium have Defender for Office 365 Plan 1, not Plan 2 (this licensing fact is from general knowledge and was not verified on a Microsoft page this session), so they don't get Attack simulation training without an add-on.
- Given the UCSD and ETH results, the honest offer is: turn on the Report button, set external-sender warnings (ETH: warnings work), require phishing-resistant MFA, and run a short live, interactive session. Phishing tests are an optional extra for a client that insists.
- Legal and consent: no primary source on US law for consultant-run simulations was found. Practical safeguards a studio can write into its engagement letter: written authorization from the client's owner naming dates and scope, no lures impersonating real government agencies or real third-party brands, no collection of real passwords (landing pages must discard entered credentials), results reported as group counts, and no use in discipline. These are recommendations, not sourced rules.

### Gaps
- Hoxhunt and usecure prices at 10 to 25 users were not found (both are quote-based on G2 comparison pages).
- Huntress SAT's exact per-user price was not captured.
- No authoritative US legal source (case law, FTC, state law) on consent for simulated phishing was found.
- Microsoft 365 Business Premium's inclusion of Defender for Office 365 Plan 1 (and lack of Plan 2) was not confirmed on a Microsoft page in this session.
- Whether Google Workspace has added a native simulation feature by December 2026 was not confirmed; no evidence found that it has.
- Commit activity of gophish-ng beyond its latest release was not reviewed; no security audit of it exists that I found.

## Awareness content: openly licensed or public-domain training materials and their reuse terms

### Takeaway
US federal material (NIST, CISA, FTC) is generally public domain as works of the US government, so it can be adapted and redistributed commercially, with care not to imply endorsement or reuse third-party images and logos. SANS material is free to read but its terms "prohibit unauthorized use", so it isn't safe to repackage. Several other sources could not be verified this session.

### Cited Findings
- NIST states its works are in the public domain within the US as works of the US government, and NIST also waives rights worldwide through CC0 1.0 (stated on the OSCAL content repository's license). — [usnistgov/oscal-content LICENSE](https://github.com/usnistgov/oscal-content/blob/main/LICENSE.md)
- SANS describes its policy library as "free" templates created with the Cybersecurity Risk Foundation; the page says its terms "detail our trademark and copyright rights. Any unauthorized use is expressly prohibited." The 12 listed templates are dated 11 Feb 2026. No reuse license is stated on the page. — [SANS information security policy templates](https://www.sans.org/information-security-policy)
- Wizer offers a free plan (videos for end users), per G2; its content license was not found. — [G2 Wizer pricing](https://www.g2.com/products/wizer/pricing)

### Inferences
- The studio can safely build its own awareness pages from NIST, CISA and FTC text (adapted, with credit), which fits the site's existing cite-every-claim library model.
- SANS OUCH and SANS policy text should be linked to, not copied or rebranded, unless SANS grants permission in writing.

### Gaps
- CISA's and FTC's specific website copyright notices were not fetched this session (the public-domain status rests on 17 U.S.C. 105 generally; verify each page for third-party images or logos).
- NCSC UK material is usually under the Open Government Licence v3.0, which allows commercial reuse with attribution, but this was not verified on an NCSC page this session.
- SANS OUCH newsletter terms (historically free to redistribute within an organization unaltered, not to modify or sell) were not verified.
- Google's phishing quiz terms of reuse were not found.

## GRC platforms: licenses, health, frameworks shipped, and fit for a 10-person office

### Takeaway
Two projects are healthy and worth a look: CISO Assistant community (AGPL-3.0 core, very active, release 4.4.4 on 2026-12-16) and Probo (MIT, very active, but five security advisories on 2026-12-01 including a high-severity SAML bypass). Comp AI is AGPL-3.0 and active. OpenGRC uses the Elastic License 2.0, which bars offering it as a hosted service, so it fails use 4. StrongDM Comply and GovReady-Q are dormant. None of them is light enough for a 10-person office to run itself; they make sense as the studio's own back-office tool at most.

### Cited Findings
**CISO Assistant (intuitem) community edition**
- Files outside the top-level `enterprise` directory are AGPLv3; `enterprise` is under the intuitem Commercial License; an n8n node is MIT. Separate binaries are built per edition. — [intuitem/ciso-assistant-community LICENSE](https://github.com/intuitem/ciso-assistant-community/blob/main/LICENSE.md)
- Latest release v4.4.4 on 2026-12-16; last push 2026-12-17; about 4,800 stars; not archived; no published GitHub security advisories returned by the API. — [intuitem/ciso-assistant-community](https://github.com/intuitem/ciso-assistant-community)

**Probo**
- MIT license; latest release probod/v0.376.0 on 2026-12-16; last push 2026-12-17; about 1,600 stars. — [getprobo/probo](https://github.com/getprobo/probo)
- Five advisories published 2026-12-01: high, "Password sign-in bypasses an organization's SAML REQUIRED enforcement policy"; medium, comment-author spoofing via `updateTaskComment`; low, forged edit authorship; medium, cookie-banner consent API trusts client-supplied location and accepts unbounded records; medium, portal NDA signatures attributable to unverified email. — [Probo security advisories](https://github.com/getprobo/probo/security/advisories)

**Comp AI**
- AGPL-3.0; last push 2026-12-17; about 2,200 stars; latest tagged release v3.111.1 dated 2026-08-05 (the repository is very active, so the tag scheme may have changed; unverified). — [trycompai/comp](https://github.com/trycompai/comp)

**OpenGRC**
- Elastic License 2.0: "You may not provide the software to third parties as a hosted or managed service, where the service provides users with access to any substantial set of the features or functionality of the software." Latest release v0.1.0-alpha-3 on 2026-09-24; last push 2026-12-16; 173 stars. — [LeeMangold/OpenGRC LICENSE](https://github.com/LeeMangold/OpenGRC/blob/main/LICENSE)

**SimpleRisk**
- The GitHub repository has no LICENSE file at its root (contents: `.github`, `.gitignore`, `README.md`, `simplerisk`); the API reports no license. Latest release 20261105-001 published 2026-11-13; 107 stars. — [simplerisk/simplerisk](https://github.com/simplerisk/simplerisk)

**StrongDM Comply**
- Apache-2.0; latest release v1.6.0 on 2021-11-05; last push 2022-07-21. Dormant. — [strongdm/comply](https://github.com/strongdm/comply)

**GovReady-Q**
- License not machine-detected (NOASSERTION); latest release v0.10.0.3 on 2022-10-06; last push 2024-12-10. Dormant. — [GovReady/govready-q](https://github.com/GovReady/govready-q)

**OSCAL tooling**
- compliance-trestle (OSCAL Compass, a CNCF-hosted project), Apache-2.0, release v5.2.2 on 2026-12-08, last push 2026-12-16. A command-line toolkit, not an app for clients. — [oscal-compass/compliance-trestle](https://github.com/oscal-compass/compliance-trestle)
- NIST OSCAL content (machine-readable SP 800-53 and other catalogs): public domain in the US plus CC0 worldwide; release v1.6.0 on 2026-10-22. — [usnistgov/oscal-content](https://github.com/usnistgov/oscal-content)

### Inferences
- AGPL (CISO Assistant community, Comp AI): uses 2 and 3 are clean. Use 4 (hosting for several clients) is allowed but, under the AGPL network clause, if the studio modifies the code it must offer those clients the modified source. Use 1 (embedding as the engine behind a free tool on the studio's own Next.js site) would pull the AGPL obligation onto any combined code served to visitors, which conflicts with a proprietary site; safer to reuse framework data (which comes from separately licensed sources) than code.
- MIT (Probo, Gophish): no copyleft obligations for any use; just keep the notice. But Probo's December 2026 advisories mean it must be patched promptly if hosted for clients.
- Elastic 2.0 (OpenGRC) rules out use 4 and makes use 1 risky.
- For a 1 to 50 person client, a GRC platform is more software than the problem. The studio's in-house policy library, IR builder and self-assessment already cover what these clients need. At most, CISO Assistant could serve as the studio's private register of client risks and evidence (use 2), with an estimated 1 to 3 hours a month of upkeep for a single Docker instance (estimate).

### Gaps
- Eramba community: the guessed GitHub repository does not exist; license (historically a custom community license), current release and health were not verified.
- Which frameworks each platform ships (NIST CSF 2.0, CIS Controls v8.1 IG1, FTC Safeguards, HIPAA Security Rule, PCI DSS SAQs, CMMC Level 1, IRS WISP) was not verified library by library this session. CISO Assistant is widely reported to ship 100+ frameworks, but that wasn't confirmed on its framework list.
- SimpleRisk's license is undeclared on GitHub (historically MPL-2.0 per its website; unverified).
- Commercial alternative prices (Vanta, Drata, Secureframe) at 10 to 25 users weren't researched; these vendors are quote-based and aimed at SOC 2 for startups, mostly out of scope.

## Framework content licensing: what can be embedded in a commercial product or website

### Takeaway
NIST content (CSF 2.0, SP 800-53, SP 800-61 and OSCAL catalogs) is public domain and safe for every use. CIS Controls are free only for an organization improving its own security; a consultant or vendor using them in services or tools for customers is told to join CIS SecureSuite (Consulting or Product Vendor) or become an authorized Supporter. CIS Benchmarks' free PDFs carry CC BY-NC-SA 4.0. The Secure Controls Framework is CC BY-ND 4.0: you can share it unchanged with attribution, but you can't distribute modified or derived content without a commercial license.

### Cited Findings
- NIST OSCAL content and NIST works: public domain within the US, plus CC0 worldwide. — [usnistgov/oscal-content LICENSE](https://github.com/usnistgov/oscal-content/blob/main/LICENSE.md)
- CIS Controls: "The CIS Controls are free to use by anyone to improve their own cybersecurity." Vendors or consultants should "enroll in CIS SecureSuite Product Vendor or Consulting Membership" or "become an authorized Supporter to use the Controls in tools or services that benefit your customers." — [CIS Controls FAQ](https://www.cisecurity.org/controls/cis-controls-faq)
- CIS Benchmarks "Free PDF Use" are under Creative Commons BY-NC-SA 4.0. CIS lists separate agreements: "CIS Controls Membership for Services and Consulting", Named Consultant Membership, Services & Consulting Membership, End User Organization Membership. — [CIS terms and conditions index](https://www.cisecurity.org/terms-and-conditions-table-of-contents)
- SCF: governed by CC BY-ND 4.0 through its EULA. You may reproduce and share in whole or part with credit and a link to the license, and adapt only for internal use ("produce and reproduce, but not Share, Adapted Material"). GRC platforms that include SCF controls must attribute them. "An organization needs to purchase a commercial license to offer derivative SCF content." The no-derivatives rule extends to using AI to generate policies, standards, procedures, metrics or risks from SCF content. — [SCF terms and conditions](https://securecontrolsframework.com/terms-conditions/)
- SCF release 2026.4 published 2026-12-07. — [securecontrolsframework/securecontrolsframework](https://github.com/securecontrolsframework/securecontrolsframework)

### Inferences
- Safe to embed on the studio site and in deliverables: NIST CSF 2.0, SP 800-53, SP 800-61r3, OSCAL catalogs; IRS, FTC and HHS guidance text (US government works; credit them).
- CIS Controls: the studio's use in paid client engagements and in its member Cyber Audit falls squarely in "tools or services that benefit your customers". Either buy the CIS consulting membership or stop quoting CIS control text and safeguards IDs directly (map to NIST CSF 2.0 or CISA CPGs instead, and mention CIS only by name). The CIS Benchmarks' NC clause forbids commercial redistribution of the PDFs; linking to them is fine.
- SCF: can be shown verbatim with attribution; the studio can't publish its own adapted or AI-derived policy set built from SCF without a commercial license.

### Gaps
- The full text of the CIS Controls license (it has historically been CC BY-NC-ND 4.0) and the current price of the CIS Services and Consulting membership were not captured.
- CISA Cybersecurity Performance Goals reuse terms weren't fetched (expected public domain as a federal work; unverified).
- HHS HIPAA Security Risk Assessment tool and FTC Safeguards Rule guidance reuse terms weren't fetched (expected public domain; unverified).
- PCI DSS SAQs are copyrighted by the PCI Security Standards Council with restrictive terms (general knowledge; unverified this session).

## Policy templates: sources and reuse terms for small-organization security policies

### Takeaway
The only verified, clearly reusable small-business template is the IRS Publication 5708 WISP (a US government work, 28 pages, revision August 2024). SANS templates are free to download but their terms forbid unauthorized use. Everything else on the list (TechSoup, NTEN, Church Mutual, Brotherhood Mutual, cyber insurers, state agencies) could not be verified and should be treated as all rights reserved until checked.

### Cited Findings
- IRS Publication 5708 (Rev. 8-2024) is a 28-page sample WISP for tax professionals, especially smaller practices, with an outline, a fill-in template, section guidance, glossary and resources. It advises scaling "the comprehensiveness to your firm's size and type of operation". — [IRS newsroom: Security Summit releases new data security plan](https://www.irs.gov/newsroom/security-summit-releases-new-data-security-plan-to-help-tax-professionals-new-wisp-simplifies-complex-area); [IRS handout copy, Delaware](https://revenuefiles.delaware.gov/2024/FedState/IRS_Handout_Pub_5708_WISP.pdf)
- The IRS says federal law requires tax and accounting professionals to keep a WISP; an IRS Office of Professional Responsibility bulletin ties it to the FTC Safeguards Rule (16 C.F.R. Part 314). IRS pages from 2026 repeat the requirement without announcing a new template version. — [IRS: Security Summit reminds tax pros they need a WISP](https://www.irs.gov/newsroom/irs-security-summit-remind-tax-pros-they-need-a-written-information-security-plan-to-protect-client-data); [IRS OPR bulletin](https://irs.gov/pub/opr-taxpros/2023-10-careful-wisp(er)-professional-responsibility-and-data-security.pdf)
- SANS policy templates: free library, terms say "Any unauthorized use is expressly prohibited"; templates dated 11 Feb 2026. — [SANS information security policy templates](https://www.sans.org/information-security-policy)

### Inferences
- The IRS WISP is the best seed for any small professional office (tax, bookkeeping, insurance agency) and can be adapted and handed to clients commercially, crediting the IRS and not implying IRS endorsement.
- The studio's own policy library is the safer base for churches and nonprofits; insurer and denominational templates should only be linked.

### Gaps
- TechSoup, NTEN, Church Mutual, Brotherhood Mutual, cyber insurer and state agency template terms were not researched within the tool budget.
- The SANS full Terms and Conditions page (/legal/terms-conditions) was not fetched.

## Cyber insurance and third-party questionnaires: open datasets and their licenses

### Takeaway
MVSP is CC0 and is the one questionnaire that can be freely embedded, modified and redistributed. HECVAT 4 is no-cost for colleges and vendors, but third-party risk platforms need a (no-cost) license from EDUCAUSE before integrating it. No open dataset mapping cyber insurer application questions to controls was found.

### Cited Findings
- Minimum Viable Secure Product: repository vendorsec/mvsp is licensed CC0 1.0 Universal; last updated 2026-12-06. — [vendorsec/mvsp](https://github.com/vendorsec/mvsp)
- HECVAT 4: EDUCAUSE makes it available to colleges and universities, and to vendors in their college and university business, at no cost and without further license. Third-party risk management platforms must get specific permission and license from EDUCAUSE before integrating it; the FAQ says that license is no-cost. Older versions (for example 2023) were marked CC BY-NC-SA 4.0. — [EDUCAUSE HECVAT](https://www.educause.edu/hecvat); [HECVAT FAQs for Corporations](https://www.educause.edu/higher-education-community-vendor-assessment-toolkit/hecvat-faqs-for-corporations)

### Inferences
- A free "Vendor security answers" tool on the studio's site could use MVSP questions directly (CC0). HECVAT should only be referenced, since the studio's site would arguably count as a platform integrating it.
- Insurer application questions (MFA, backups, EDR, email filtering) are best handled with the studio's own wording mapped to NIST CSF 2.0, since no open mapping exists.

### Gaps
- CSA CAIQ license terms were not verified (CSA content is typically free with registration, under its own terms).
- SIG Lite (Shared Assessments) is a paid, member-licensed product (general knowledge; unverified).
- No open source tool or dataset mapping insurer applications to controls was found; absence is itself a finding but searches were limited.

## Incident response: tabletop kits and IR plan templates for tiny organizations

### Takeaway
CISA Tabletop Exercise Packages (CTEPs) are free templates with scenarios, objectives and discussion questions, designed to be customized, and as federal works they're reusable. They are written for larger organizations and need cutting down for a 10-person office. NIST SP 800-61 revision 3 is public domain.

### Cited Findings
- CTEPs are "a comprehensive set of resources designed to assist stakeholders in conducting their own exercises", with template objectives, scenarios, discussion questions and resources, grouped by cybersecurity, physical and convergence. — [CISA Tabletop Exercise Packages](https://cisa.gov/cisa-tabletop-exercises-packages); [CTEP fact sheet](https://www.cisa.gov/sites/default/files/2023-02/ctep_fact_sheet_v._11_16_2021_final.pdf)
- The CTEP planner handbook is meant only for designated planners, not players. — [CTEP Exercise Planner Handbook](https://www.cisa.gov/sites/default/files/2023-01/2_-_ctep_exercise_planner_handbook_2021_final_508.pdf)
- CISA takes exercise questions at cisa.exercises@cisa.dhs.gov and runs monthly workshops. — [CTEP documentation](https://www.cisa.gov/resources-tools/training/cisa-tabletop-exercise-package-documentation)
- NIST works are public domain in the US with CC0 worldwide. — [usnistgov/oscal-content LICENSE](https://github.com/usnistgov/oscal-content/blob/main/LICENSE.md)

### Inferences
- The studio's IR plan builder can draw scenarios from CTEPs (ransomware, business email compromise) and the NIST 800-61r3 structure, cut to one page, and run a 45-minute tabletop as part of a Tune-Up.
- The IRS also recommends a breach action plan alongside the WISP, which pairs with the IR builder for tax and bookkeeping clients. — [IRS newsroom](https://www.irs.gov/newsroom/security-summit-releases-new-data-security-plan-to-help-tax-professionals-new-wisp-simplifies-complex-area)

### Gaps
- NIST SP 800-61 revision 3's publication date (April 2025, from memory) was not verified on the NIST page this session.
- CISA's website copyright and reuse statement for CTEP files was not fetched.
- State-level small-business IR templates were not researched.
- No open source tabletop software suitable for tiny organizations was searched for within the budget.
