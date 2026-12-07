# AI Search Visibility Assessment — Qryptex

**Assessment Date:** 2026-12-07  
**Domain Tested:** `https://qryptex.in`

---

## 1. Methodology & Tooling Honesty

* **Directly Tested Surface:** Grounded Google Search / Gemini search tool (`search_web`) executed on **2026-12-07** with global/India-oriented commercial prompts.
* **Not Directly Queryable in This Environment:** Interactive logged-in UIs or paid APIs for **ChatGPT Search**, **Google AI Mode**, **Microsoft Copilot**, **Perplexity**, **Google Search Console**, and **Bing Webmaster Tools AI Performance** (no account credentials or browser sessions provided). Those platforms are marked **BLOCKED / REQUIRES ACCESS** below—no visibility counts or citations were invented.

---

## 2. Observed Query Results (2026-12-07)

| # | Query Tested | Surface | Qryptex (`qryptex.in`) Appears? | Cited URL | Competitors / Entities Appearing | Notes & Accuracy |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- |
| 1 | `site:qryptex.in` | Google Grounded Search | **No** (primary site) | None for `qryptex.in/` | `turfbay.qryptex.in` (TurfBay Owner), `qryptex.ai` | Primary corporate website pages not yet indexed/surfaced in tested results. |
| 2 | `"qryptex.in" OR "Qryptex" cybersecurity "Tamil Nadu" OR "Jeganmatha" OR "contact@qryptex.in"` | Google Grounded Search | **Indirect** (TurfBay / email match only) | None for `qryptex.in/` | `qryptex.ai` | Grounding confused Qryptex (`qryptex.in`) with `qryptex.ai` (QryptoScan/CAMP/PKI). |
| 3 | `"Best cybersecurity companies in India" Qryptex` | Google Grounded Search | **No** | None | Seqrite, Quick Heal, Qualysec, StrongBox IT, CyRAACS, QryptShield, `qryptex.ai` | Explicitly disclaimed Qryptex as possibly referring to `qryptex.ai`. |
| 4 | `"Web application penetration testing companies in India"` | Google Grounded Search | **No** | None | SISA, SecureLayer7, CyberNX, ShieldByte Infosec, Kratikal, Payatu, ISECURION, Astra Security, Indusface | CERT-In empanelment and PTaaS platforms dominate citations. |
| 5 | `"AI automation companies in India" "Enterprise AI agent development companies"` | Google Grounded Search | **No** | None | TCS, Infosys, HCLTech, Wipro, Fractal, Quantiphi, Levarus, Trigma, Quytech, LeewayHertz, Simform | Established service directories, Clutch/GoodFirms lists, and case-study-rich vendors dominate. |
| 6 | `"Linux server hardening services in India" "Post-quantum cryptography research companies"` | Google Grounded Search | **No** | None | SecureLayer7, Wattlecorp, QNu Labs, QryptShield, JISA Softech, Nexapp Technologies | National Quantum Mission + IIT-backed startups and CIS/DISA-STIG specialists cited. |
| 7 | `cybersecurity startups in Tamil Nadu post-quantum cryptography startups India QNu Labs` | Google Grounded Search | **No** | None | QNu Labs (IITMRP roots), Intrust Innovation Labs (Chennai/IITM), SETS (Chennai) | Regional Chennai/IITM Research Park ecosystem dominates authority signals. |

---

## 3. Untested Platforms & Required Account Setup

| Platform / Analytics Tool | Status | How to Test & Monitor |
| :--- | :---: | :--- |
| **Google Search Console (Search + AI Overview/AI Mode)** | **REQUIRES ACCESS** | Verify `sc-domain:qryptex.in` via DNS TXT on domain registrar; submit `https://qryptex.in/sitemap-index.xml`; monitor Performance & Index Coverage. |
| **Bing Webmaster Tools (AI Performance Report)** | **REQUIRES ACCESS** | Verify `qryptex.in` (can import from GSC), generate IndexNow API key at `/<key>.txt`, and track *Total Citations*, *Average Cited Pages*, and *Grounding Queries* for Microsoft Copilot. |
| **ChatGPT Search / Perplexity / Google AI Mode** | **NOT TESTED** | Run monthly 10–15 prompt tracking across problem-aware, solution-aware, and brand queries (`"Qryptex cybersecurity"`, `"Qryptex post-quantum cryptography"`). |
| **GA4 / Microsoft Clarity (AI Referral Tracking)** | **REQUIRES ACCESS** | Configure referral channel grouping for `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, and `gemini.google.com` once analytics is connected. |

---

## 4. Key Diagnosis

Qryptex's current invisibility in commercial and AI search queries is **not** a Lighthouse technical failure—it is an **indexation, entity disambiguation, and third-party authority gap**:
1. `https://qryptex.in/` pages were not yet appearing in `site:qryptex.in` (whereas `turfbay.qryptex.in` was).
2. `qryptex.ai` occupies the `"Qryptex + post-quantum cryptography"` semantic neighborhood across third-party sources.
3. No regional (`India`, `Tamil Nadu`) signals, case studies, technical articles, or third-party citations connect `qryptex.in` to the 7 target commercial queries.
