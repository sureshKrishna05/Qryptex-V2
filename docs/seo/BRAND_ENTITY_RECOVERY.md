# Qryptex Brand Entity Recovery & Profile Alignment

**Audit Date:** 2026-12-07  
**Target Entity:** Qryptex (`https://qryptex.in`)

---

## 1. Verified Brand Collision Analysis

Search investigations on 2026-12-07 confirmed that search engines and AI grounding systems currently conflate **four distinct entities**:

| Entity | Domain | Observed Identity & Offerings | Relationship to `qryptex.in` |
| :--- | :--- | :--- | :--- |
| **Qryptex** *(this project)* | `https://qryptex.in` | Security-first technology services & deep-tech cybersecurity/PQC/AI/software engineering company (`contact@qryptex.in`, `+91-7598576406`); repo maintained by Suresh Krishna R (`sureshKrishna05/Qryptex-V2`); associated with `turfbay.qryptex.in`. | **Target entity** |
| **QryptexAI** | `https://qryptex.ai` | Post-Quantum Cryptography migration vendor founded by **Satish Bommareddy** (PKI Consortium member; products: *QryptoScan*, *CAMP*, *PQC PKI*). | **Unrelated external company** |
| **Qryptex LTD** | `https://qryptex.co.uk` | Separate entity surfaced alongside `qryptex.ai` on UK/global PQC queries. | **Unrelated external company** |
| **Qryptek** | `https://qryptek.com` | Chicago-based IT consulting, healthcare IT, and software services firm. | **Unrelated external company** |

### Why Search & AI Currently Default to `qryptex.ai`
1. `qryptex.in` corporate pages are not yet indexed/deployed with clean canonicals and sitemaps.
2. `qryptex.ai` has published structured product pages (*QryptoScan*, *CAMP*, *PKI*), founder attribution, and third-party industry citations (e.g., PKI Consortium `pkic.org`).
3. `qryptex.in`'s public footprint currently consists primarily of a GitHub repository (`Qryptex-V2`) and an app subdomain (`turfbay.qryptex.in`) on Google Play—sending mixed signals (sports venue app vs. enterprise cybersecurity/PQC).

---

## 2. Verified Profile & Brand Identity Inventory (`qryptex.in`)

| Platform | URL | Repository Reference | External Edit Access | Alignment Status |
| :--- | :--- | :--- | :---: | :--- |
| **Official Website** | `https://qryptex.in` | `astro.config.mjs`, `src/data/site.ts` | Repo ready; deploy pending | **Pending deploy & `www` fix** |
| **GitHub Repo** | `https://github.com/sureshKrishna05/Qryptex-V2` | `README.md`, `git remote` | Collaborator (`push` only, non-admin) | Public repo links `qryptex.in` |
| **LinkedIn** | `https://www.linkedin.com/company/qryptex-in/` | `Footer.astro`, `schema.ts` | **None** | **Needs owner check** |
| **Instagram** | `https://www.instagram.com/qryptex.in/` | `Footer.astro`, `schema.ts` | **None** | **Needs owner check** |
| **TurfBay App (`turfbay.qryptex.in`)** | `turfbay.qryptex.in` / Google Play | Not in `Qryptex-V2` (surfaced via search) | **None** | **Causes entity conflation** |

* **Name / Tagline:** `Qryptex` — `Security First. Innovation Always.`
* **Contact:** `contact@qryptex.in`, `+91-7598576406`, `foundingDate: 2026`
* **Core Offerings (Verified in Repo):** Cybersecurity Services (AppSec, DevSecOps, CSPM, Pentesting/Red Teaming, Zero Trust), AI Solutions (Private RAG, Autonomous Agents, Document Intelligence, Predictive Analytics), Software Engineering (Full-Stack, Cloud-Native, APIs, Legacy Modernization), Custom Technology Solutions, plus PQC/Quantum R&D (`/about`) and Technical Workshops (`/events`).

---

## 3. Disambiguation Strategy (Verified Facts Only)

### Implemented in `src/lib/seo/schema.ts`
* Unified `@id` (`https://qryptex.in/#organization`) with `identifier: "https://qryptex.in"`, `url: "https://qryptex.in"`, absolute `ImageObject` `logo` (`/icon-512.png`), `slogan`, `email`, `telephone`, `foundingDate`, `areaServed`, `knowsAbout`, `contactPoint` (`url: "https://qryptex.in/contact"`), and `sameAs`.
* Every `Service` (`#service`) and `WebPage` (`#webpage`) links cleanly to `#organization` and `#website`.

### Required External & Editorial Actions (Owner Authorization Required)
1. **Isolate Subdomain Association (`turfbay.qryptex.in`):** Move TurfBay onto an independent product domain (or clearly document its scope) so `qryptex.in` is not categorized primarily as a sports-turf booking app in Google's entity graph.
2. **Synchronize Official Profiles:** Ensure LinkedIn (`company/qryptex-in`), Instagram (`qryptex.in`), and GitHub Organization/README profiles point to `https://qryptex.in` with identical branding (`Security First. Innovation Always.` + Cybersecurity, Post-Quantum Cryptography, AI & Software Engineering — India).
3. **Add Explicit Geographic & Leadership Attribution (On-Site Editorial Approval):** Publishing verified city/region context (Tamil Nadu, India) and named engineering leadership bios (`Person` schema) gives Google and AI systems concrete signals separating Qryptex (`qryptex.in`, India) from QryptexAI (`qryptex.ai`, Satish Bommareddy).
