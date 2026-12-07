# AI Search Visibility Experiment — Qryptex (`https://qryptex.in`)

**Experiment Date:** 2026-12-07 (`20:35–20:42 IST`)  
**Tooling Used:** Google Grounded Search (`search_web` API).  
**Platforms Without Direct Credentials/UI Access:** ChatGPT Search, Perplexity, Microsoft Copilot, Google AI Mode, Bing Webmaster Tools AI Performance (marked `NOT TESTED / REQUIRES ACCESS`—zero counts invented).

---

## 1. Branded Query Experiment Results

| # | Query | Platform | Qryptex (`qryptex.in`) Cited? | Cited URLs Returned | Competing / Confused Entities | Accuracy & Assessment |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- |
| B1 | `"https://qryptex.in" OR "Security First. Innovation Always." Qryptex` | Google Grounded Search | **Indirect (GitHub only)** | `github.com/sureshKrishna05/Qryptex-V2` | None | Accurately summarized Qryptex services from GitHub README/code, not from `qryptex.in`. |
| B2 | `"Qryptex" India` | Google Grounded Search | **Indirect (`turfbay.qryptex.in`)** | Google Play listing for TurfBay | `qryptex.ai` | Mixed `qryptex.in` (TurfBay) with `qryptex.ai` (PQC). |
| B3 | `"Qryptex cybersecurity"` | Google Grounded Search | **No** | None for `qryptex.in` | `qryptex.ai` (7 sources), `qryptek.com` | **100% captured by `qryptex.ai`.** |
| B4 | `"Qryptex software engineering"` | Google Grounded Search | **No** | None for `qryptex.in` | `qryptex.ai`, `qryptek.com` | **100% captured by `qryptex.ai` & `qryptek.com`.** |
| B5 | `"Qryptex cybersecurity" "Qryptex India" "Qryptex AI" "Qryptex software engineering"` | Google Grounded Search | **No** | None for `qryptex.in` | `qryptex.ai`, `qryptek.com` | `qryptex.in` absent. |
| B6 | `"qryptex.in" -turfbay` | Google Grounded Search | **Indirect (TurfBay Play Store)** | Google Play listing | None | Even with `-turfbay` in query, `contact@qryptex.in` linked back to TurfBay; corporate site absent. |
| B7 | `"linkedin.com/company/qryptex-in" OR "instagram.com/qryptex.in" OR "sureshKrishna05" Qryptex` | Google Grounded Search | **Indirect (GitHub / AWS refs)** | `github.com`, `aws.com` | `qryptex.ai` | Identified Suresh Krishna R (`sureshKrishna05`) & PQC focus, but still linked `qryptex.ai`. |

---

## 2. Commercial Query Experiment Results

| # | Query | Platform | Qryptex Cited? | Top Competitors / Cited Sources | Observation |
| :-: | :--- | :--- | :---: | :--- | :--- |
| C1 | `"Cybersecurity companies in India" "Web application security assessment companies"` | Google Grounded Search | **No** | Astra Security, SecureLayer7, Tranquility (TCSA), Kratikal, AppSecure India, ICSS, Xiarch, CyberNX | CERT-In empanelment, OSCP/OWASP focus, and VAPT landing pages win. |
| C2 | `"Web application penetration testing companies in India"` | Google Grounded Search | **No** | SISA, SecureLayer7, CyberNX, ShieldByte Infosec, Kratikal, Payatu, ISECURION, Astra, Indusface | Dedicated manual vs. automated pentesting breakdowns win. |
| C3 | `"AI automation companies in India" "Enterprise AI agent development companies"` | Google Grounded Search | **No** | TCS, Infosys, HCLTech, Wipro, Fractal, Quantiphi, Levarus, Trigma, Quytech, LeewayHertz, Simform | Enterprise agentic case studies and directory consensus win. |
| C4 | `"Infrastructure security hardening" India "Cybersecurity startups in Tamil Nadu"` | Google Grounded Search | **No** | COSGrid Networks, CodeSecure Solutions, SecurSi, Einshield, SNS, Vaeto, Pinus Software | Tamil Nadu startup ecosystems (`tamilnadustartupmap.com`, `startupblink.com`, Chennai hubs) dominate. |
| C5 | `"Linux server hardening services in India" "Post-quantum cryptography research companies"` | Google Grounded Search | **No** | SecureLayer7, Wattlecorp, QNu Labs, QryptShield, JISA Softech, Nexapp Technologies | NQM alignment, NIST FIPS 203/204 technical details, and CIS/STIG guides win. |
| C6 | `cybersecurity startups in Tamil Nadu post-quantum cryptography startups India QNu Labs` | Google Grounded Search | **No** | QNu Labs, Intrust Innovation Labs, SETS (Chennai) | IITM Research Park / iTNT Hub / SETS citations dominate. |
| C7 | `site:bing.com "qryptex.in" OR "qryptex.in" bing indexed` | Google Grounded Search | **No** | None | No Bing index evidence found. |

---

## 3. Untested External Platforms (Manual Testing Required Post-Deploy)

* **ChatGPT Search (`chatgpt.com`):** NOT TESTED (requires interactive UI/session).
* **Perplexity (`perplexity.ai`):** NOT TESTED (requires interactive UI/API).
* **Microsoft Copilot / Bing AI Performance:** BLOCKED (requires Bing Webmaster Tools verification).
* **Google Search Console AI Overview / AI Mode Reporting:** BLOCKED (requires GSC domain verification).
