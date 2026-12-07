# Qryptex Brand Entity Recovery & Disambiguation Strategy

**Audit Date:** 2026-12-07  
**Target Entity:** Qryptex (`https://qryptex.in`)

---

## 1. Verified Brand Collision Analysis

Search investigations on 2026-12-07 confirmed that search engines and AI grounding systems currently conflate **three distinct entities**:

| Entity | Domain | Observed Identity & Offerings | Relationship to `qryptex.in` |
| :--- | :--- | :--- | :--- |
| **Qryptex** *(this project)* | `https://qryptex.in` | Security-first technology services & deep-tech cybersecurity/PQC/AI/software engineering company (`contact@qryptex.in`, `+91-7598576406`); repo maintained by Suresh Krishna R (`sureshKrishna05/Qryptex-V2`); associated with `turfbay.qryptex.in`. | **Target entity** |
| **QryptexAI** | `https://qryptex.ai` | Post-Quantum Cryptography migration vendor founded by **Satish Bommareddy** (PKI Consortium member; products: *QryptoScan*, *CAMP*, *PQC PKI*). | **Unrelated external company** |
| **Qryptek** | `https://qryptek.com` | Chicago-based IT consulting, healthcare IT, and software services firm. | **Unrelated external company** |

### Why Search & AI Currently Default to `qryptex.ai`
1. `qryptex.in` corporate pages are not yet indexed/deployed with clean canonicals and sitemaps.
2. `qryptex.ai` has published structured product pages (*QryptoScan*, *CAMP*, *PKI*), founder attribution, and third-party industry citations (e.g., PKI Consortium `pkic.org`).
3. `qryptex.in`'s public footprint currently consists primarily of a GitHub repository (`Qryptex-V2`) and an app subdomain (`turfbay.qryptex.in`) on Google Play—sending mixed signals (sports venue app vs. enterprise cybersecurity/PQC).

---

## 2. Verified Brand Identity Inventory (`qryptex.in`)

* **Name:** Qryptex
* **Canonical URL:** `https://qryptex.in`
* **Tagline:** `Security First. Innovation Always.`
* **Contact Email:** `contact@qryptex.in`
* **Telephone:** `+91-7598576406`
* **Founding Year:** `2026`
* **Official Social Links in Site Code:**
  * `https://www.linkedin.com/company/qryptex-in/`
  * `https://www.instagram.com/qryptex.in/`
* **Core Offerings (Verified in Repo):**
  1. Enterprise Cybersecurity Services (Application Security, DevSecOps, Cloud Security Posture Management, Penetration Testing & Red Teaming, Zero Trust Architecture)
  2. Secure Enterprise AI & Automation Solutions (Private Enterprise RAG, Autonomous AI Agents, Document Intelligence, Predictive Analytics)
  3. Custom Software Engineering & Cloud Architecture (Full-Stack Web Apps, Enterprise Platforms, Cloud-Native Backends, APIs, Legacy Modernization)
  4. Custom Technology Solutions (Internal Business Platforms, Workflow Automation, Executive Dashboards, Portals, BI/ETL Pipelines)
  5. Post-Quantum Cryptography (PQC) & Quantum Computing R&D (`/about`) + Technical Workshops (`/events`)

---

## 3. Disambiguation Strategy (Verified Facts Only)

### Implemented in `src/lib/seo/schema.ts`
* Unified `@id` (`https://qryptex.in/#organization`) with `identifier: "https://qryptex.in"`, `url: "https://qryptex.in"`, absolute `ImageObject` `logo` (`/icon-512.png`), `slogan`, `email`, `telephone`, `foundingDate`, `areaServed`, `knowsAbout`, `contactPoint` (with `url: "https://qryptex.in/contact"`), and `sameAs`.
* Every `Service` (`#service`) and `WebPage` (`#webpage`) links cleanly to `#organization` and `#website`.

### Required External & Editorial Actions (Owner Authorization Required)
1. **Isolate Subdomain Association (`turfbay.qryptex.in`):** Consider moving TurfBay to its own dedicated brand domain (or explicitly documenting TurfBay as a product/portfolio project if intended) so `qryptex.in` isn't categorized as a sports-turf booking app in Google's entity graph.
2. **Synchronize Official Profiles:** Ensure LinkedIn (`company/qryptex-in`), Instagram (`qryptex.in`), and GitHub README/Organization bio use the exact canonical URL `https://qryptex.in` and identical description (`Security First. Innovation Always.` + Cybersecurity, PQC, AI & Software Engineering, India).
3. **Add Explicit Geographic & Leadership Attribution (On-Site Editorial Approval):** Publishing verified office city/state (Tamil Nadu, India) and named founder/engineering leadership bios (`Person` schema) gives Google and AI systems concrete facts distinguishing Qryptex (`qryptex.in`, India) from QryptexAI (`qryptex.ai`, Satish Bommareddy).
