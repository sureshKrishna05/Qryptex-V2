# Semantic SEO & Entity Intelligence — Qryptex

**Audit Date:** 2026-12-07  
**Primary Entity:** Qryptex (`https://qryptex.in`)

---

## 1. Verified Entity Attributes (Grounded in Repository & Public Profile)

| Entity Property | Value | Source |
| :--- | :--- | :--- |
| **Brand Name** | Qryptex | `src/data/site.ts`, `Navbar.astro` |
| **Canonical Domain** | `https://qryptex.in` | `astro.config.mjs` |
| **Tagline** | Security First. Innovation Always. | `src/data/site.ts`, `Footer.astro` |
| **Primary Email** | `contact@qryptex.in` | `contact.astro`, `Footer.astro`, `.well-known/security.txt` |
| **Telephone** | `+91-7598576406` | `Footer.astro`, `SEO.astro` |
| **Founding Year** | `2026` | `SEO.astro` |
| **Service Area** | Worldwide (India-based engineering & global delivery) | `SEO.astro`, telephone country code `+91` |
| **Public Social Profiles** | LinkedIn (`linkedin.com/company/qryptex-in/`), Instagram (`instagram.com/qryptex.in/`) | `Footer.astro`, `SEO.astro` |
| **Workshop / Event Evidence** | Technical workshop at Jeganmatha School (Tiruchirappalli, Tamil Nadu, India) | `src/pages/events.astro` |
| **Technical Assets Present** | `bdu.png` (Bharathidasan University mark), `qiskit-badge.png` (not yet rendered in UI) | `src/assets/` |

---

## 2. Entity Disambiguation Risk (Verified Live Finding)

Web search checks executed on 2026-12-07 revealed two critical entity disambiguation challenges:

1. **Namesake Domain Collision (`qryptex.ai`):** Queries combining `"Qryptex"` and `"cybersecurity"` or `"post-quantum cryptography"` currently retrieve **`qryptex.ai`** (a separate platform referencing products like *QryptoScan*, *CAMP*, and *PKI*).
2. **Subdomain / App Association (`turfbay.qryptex.in`):** `site:qryptex.in` surfaced **zero indexed pages** for `https://qryptex.in/` itself, while surfacing references to `turfbay.qryptex.in` (*TurfBay Owner*).

### How Our Implementation Mitigates This
* **Stable `@id` Anchors:** All structured data graphs connect under `https://qryptex.in/#organization` and `https://qryptex.in/#website`, binding `name`, `url`, `logo`, `email`, `telephone`, `sameAs`, and `knowsAbout` unambiguously to `qryptex.in`.
* **Unified `Service` + `OfferCatalog` Graph:** Links Qryptex's four core offerings (`Cybersecurity Services`, `AI Solutions`, `Software Engineering`, `Custom Technology Solutions`) directly to `#organization` via `provider`.
* **`knowsAbout` Explicit Topics:** Connects Qryptex to `Post-Quantum Cryptography`, `Quantum Computing`, `Enterprise Cybersecurity`, `DevSecOps`, `Zero Trust Architecture`, `Retrieval-Augmented Generation`, and `Custom Software Engineering` using concepts already stated on `/about` and `/services/*`.

---

## 3. Entity Relationship Map

```
Organization (https://qryptex.in/#organization)
 ├── owns / publishes ──▶ WebSite (https://qryptex.in/#website)
 │                         ├── WebPage (/) + FAQPage (4 FAQs)
 │                         ├── AboutPage (/about) — PQC, Quantum, Security-First mission
 │                         ├── ContactPage (/contact) — Inquiry & 24-48h SLA
 │                         ├── CollectionPage (/events) — Technical workshops
 │                         └── Service Pages (/services/*)
 ├── provides ───────────▶ Service: Enterprise Cybersecurity Services
 ├── provides ───────────▶ Service: Secure Enterprise AI & Automation Solutions
 ├── provides ───────────▶ Service: Custom Software Engineering & Cloud Architecture
 ├── provides ───────────▶ Service: Custom Enterprise Platforms & Workflow Automation
 └── sameAs ─────────────▶ LinkedIn (/company/qryptex-in/), Instagram (@qryptex.in)
```

---

## 4. Topic Grouping Clarity (Without Inventing Sub-Brands)

The site covers three natural thematic pillars under the single **Qryptex** brand:
1. **Qryptex Security:** Zero Trust, DevSecOps, cloud security posture, penetration testing, and post-quantum cryptography research (`/services/cybersecurity`, `/about`).
2. **Qryptex AI & Engineering:** Private RAG/LLM integrations, autonomous agents, document intelligence, cloud-native APIs, and custom enterprise platforms (`/services/ai-solutions`, `/services/software-engineering`, `/services/custom-technology-solutions`).
3. **Qryptex Research & Education:** Post-quantum cryptography & quantum computing deep-tech mission (`/about`) and institutional technical workshops (`/events`).

**Editorial Recommendation (Requires User Approval):** `/about` explicitly describes Qryptex as a deep-tech startup focused on **post-quantum cryptography (PQC)** and **quantum computing**, whereas the homepage and `/services/cybersecurity` do not mention PQC at all. Aligning visible messaging across the homepage and `/services/cybersecurity` (or publishing a dedicated `/services/post-quantum-cryptography` page) would dramatically sharpen Qryptex's niche entity differentiation against `qryptex.ai` and generic IT consultancies.
