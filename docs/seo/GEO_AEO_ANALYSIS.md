# Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO) Analysis

**Audit Date:** 2026-12-07  
**Repository:** `Qryptex-V2` (`feat/qryptex-search-visibility-recovery`)

---

## 1. Platform Guidance Summary

* **Google Search Central:** Google AI Overviews and AI Mode do **not** use special AI markup or `llms.txt` as ranking triggers; they depend on crawlability, core ranking, query fan-out retrieval, and E-E-A-T quality.
* **Google FAQ Rich Results:** Standard FAQ accordion rich results were retired for most commercial sites; `FAQPage` JSON-LD remains valid Schema.org and helps answer engines parse Q&A pairs cleanly.
* **Bing & Copilot:** Bing Webmaster Tools tracks Copilot citations in its **AI Performance** report and relies on standard crawlability + **IndexNow** for content freshness.
* **ChatGPT Search, Perplexity & Claude:** Favor static HTML readability, 40–60 word direct answers, comparison tables, concrete technical specs, and explicit crawler permission (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`).

---

## 2. Technical GEO/AEO Improvements Implemented

1. **Static HTML + Unified JSON-LD `@graph`:** Every page serves full semantic HTML plus a single valid Schema.org `@graph` (`Organization`, `WebSite`, `WebPage` subtypes, `Service` + `OfferCatalog`, `BreadcrumbList`, `FAQPage`).
2. **Crawler Alignment (`public/robots.txt`):** Explicitly allows `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, and `Claude-User` with edge-concatenation newline protection.
   * *Note on Live Cloudflare Managed `robots.txt`:* Production currently prepends Cloudflare's managed training-bot blocks (`GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`), while permitting search-discovery bots. Separating training opt-outs from search-discovery bots matches industry best practices, though site owners should periodically review Cloudflare AI Crawl Control settings.
3. **Curated Index (`public/llms.txt`):** Added a clean, accurate markdown summary of Qryptex's services and canonical URLs. Documented objectively as a supplementary discovery aid—not a Google ranking factor or citation guarantee.
4. **Heading & Accessibility Hygiene:** Fixed missing `<h1>` on `/events`, fixed DOM heading order in `Navbar.astro`, `Footer.astro`, and `terms.astro`, and resolved `Navbar.astro` `label-content-name-mismatch`.

---

## 3. Content & Editorial Gaps Requiring Approval (Not Auto-Modified)

1. **Visible PQC & Location Alignment:** `/about` states Qryptex focuses on post-quantum cryptography (PQC) and quantum computing, while `/` and `/services/cybersecurity` omit PQC and Tamil Nadu / India location context.
2. **Technical Proof & Case Studies:** Add an `/insights` Astro Content Collection covering NIST PQC (FIPS 203/204), private VPC RAG security, and DevSecOps hardening with named author (`Person`) attribution and verifiable evidence.
3. **Service-Specific FAQs:** Add 4–5 buyer-intent Q&As on each `/services/*` route (`cybersecurity`, `ai-solutions`, `software-engineering`, `custom-technology-solutions`).
4. **Scoped Evidence for Claims:** Replace or substantiate *"reduce operational bottlenecks by up to 70%"* (`/services/ai-solutions`) with a concrete workflow example.
5. **Contextual Footer Navigation:** Add direct text links in `Footer.astro` to `/services/*`, `/about`, `/events`, and `/contact`.
