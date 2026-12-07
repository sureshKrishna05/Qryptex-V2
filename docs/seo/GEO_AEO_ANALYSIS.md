# Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO) Analysis

**Audit Date:** 2026-12-07  
**Repository:** `Qryptex-V2`

---

## 1. Evidence-Based Grounding (Platform Documentation)

* **Google Search Central (AI Features Guidance):** Google explicitly states there is **no special AI schema or file** required for Google AI Overviews or AI Mode. Generative features draw on core Search ranking, crawlability, E-E-A-T quality systems, and query fan-out retrieval.
* **Google FAQ Rich Results Status:** Google removed standard FAQ rich results for most commercial websites. However, valid `FAQPage` JSON-LD remains useful for Schema.org completeness and machine extraction by non-Google answer engines.
* **Microsoft Bing / Copilot & IndexNow:** Bing Webmaster Tools highlights clean crawlability, structured entities, and rapid freshness signals (such as **IndexNow**) for Copilot grounding citations.
* **Non-Google AI Engines (ChatGPT Search, Perplexity, Claude):** Reward extractable 40–60 word direct answers, clear Q&A blocks, comparison/specification tables, verifiable statistics with attribution, and accessible HTML without client-side JS gating.

---

## 2. GEO & AEO Evaluation of Current `Qryptex-V2` Pages

| Criterion | Current Status | Evidence & Notes |
| :--- | :--- | :--- |
| **Static HTML Availability** | **Strong** | Astro SSG outputs complete pre-rendered HTML for every route; zero JS required to read copy or JSON-LD. |
| **Direct Question-Answer Coverage** | **Partial** | Homepage has 4 clear FAQs (`src/data/faq.ts`), but answers are generic (1–2 sentences) and service pages have no FAQs. |
| **Factual Specificity & Proof** | **Weak** | No case studies, quantified client metrics (beyond one unattributed *"up to 70%"* claim on `/services/ai-solutions`), named authors, or verifiable technical whitepapers/benchmarks. |
| **Positioning Consistency** | **Inconsistent** | `/about` emphasizes post-quantum cryptography (PQC) and quantum computing; homepage and `/services/*` omit PQC and India/Tamil Nadu location signals. |
| **Extractable Tables & Definitions** | **Limited** | Pages rely on card grids (`h3` + short blurb) rather than direct definition blocks, comparison tables, or compliance matrices. |
| **Crawler Directives (`robots.txt`)** | **Updated** | Explicitly permits `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `Claude-User`, and standard search crawlers. |
| **`llms.txt` Evaluation** | **Added (Supplementary)** | Added factual `public/llms.txt` listing canonical URLs and service summaries. **Important:** `llms.txt` is an experimental convention and does **not** guarantee AI indexing, ranking, or citations. |

---

## 3. AEO Readiness by Core Commercial Questions

| Buyer Question | Answered on Site Today? | Gap Identified |
| :--- | :--- | :--- |
| **What does Qryptex provide?** | Yes (`/`, `/services/*`) | Homepage emphasizes generic "security-first technology"; PQC specialization is hidden on `/about`. |
| **Who are the services for?** | Partially ("enterprises", "organizations", "institutions & governments") | Lacks concrete buyer profiles (e.g., fintech/BFSI, SaaS startups needing SOC 2/ISO 27001, regulated enterprises). |
| **What deliverables are included?** | Yes (`/services/*`) | Listed cleanly in capability cards (DevSecOps, VAPT, Zero Trust, Private RAG, Autonomous Agents, APIs, ETL). |
| **How does the engagement process work?** | Yes | 5-step methodology on `/`, 4-phase lifecycle on `/services/cybersecurity`, 6-step path on `/services/ai-solutions`, 5-step process on `/services/software-engineering`. |
| **Where is Qryptex located / who do they serve?** | Ambiguous | Phone `+91-7598576406` and Jeganmatha School workshop indicate Tamil Nadu / India, while site says `Worldwide` with no city/region text. |
| **What verifiable expertise exists?** | Weak | No public engineering blog, open-source tools, advisory credentials, or named leadership bios on the site. |

---

## 4. Content & Editorial Opportunities (Require User Approval — Not Auto-Applied)

Per the strict preservation policy, visible copy was not rewritten. The following high-impact GEO/AEO editorial additions are recommended for approval:

1. **Publish Original PQC & Security Research Articles (Astro Content Collection `/insights`):**
   * *Why:* AI engines cite primary technical guides, benchmarks, and checklists—especially in emerging topics like NIST FIPS 203/204/205 post-quantum migration, private VPC RAG security, and DevSecOps CI/CD hardening.
   * *Include:* Named author attribution (`Person` schema), `datePublished` / `dateModified`, original methodology/benchmarks, and 40–60 word direct summary blocks.
2. **Add Service-Specific FAQs on Each `/services/*` Page:**
   * Answer buyer-intent queries directly (e.g., *"Do you perform manual penetration testing in addition to automated scanning?"*, *"How does Qryptex prevent data leaks in enterprise LLM/RAG deployments?"*, *"What is the timeline for a typical engagement?"*).
3. **Add Explicit Geographic & PQC Positioning on `/` and `/services/cybersecurity`:**
   * Clarify India (Tamil Nadu) + global delivery coverage and surface Post-Quantum Cryptography capabilities where buyers land first.
4. **Replace Unsourced Percentage Claims or Add Context:**
   * Review *"reduce operational bottlenecks by up to 70%"* on `/services/ai-solutions` and back it with a concrete case study or scoped example.
