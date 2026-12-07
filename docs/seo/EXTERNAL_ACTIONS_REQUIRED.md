# External Actions & Credential-Blocked Checklist — `https://qryptex.in`

These actions **cannot** be completed from the local repository alone because they require domain registrar, Cloudflare, Vercel, GitHub, or Google/Bing account access.

---

## 1. Critical Infrastructure & Deployment (P0 — Do Immediately)

1. **Review, Merge & Deploy Branch:**
   * Review `feat/qryptex-search-visibility-recovery` against `main`.
   * Merge into `main` and trigger production deployment on Vercel so `/og-image.png`, `/llms.txt`, non-trailing-slash canonicals, updated `sitemap-0.xml` (9 URLs, no `/errors/*`), `noindex` error headers, and unified JSON-LD go live.
2. **Fix `https://www.qryptex.in/` Cloudflare `HTTP 526` SSL Error:**
   * *Option A (Recommended):* In **Cloudflare Dashboard -> Rules -> Redirect Rules**, add a 301 Permanent Redirect from `https://www.qryptex.in/*` (and `http://www.qryptex.in/*`) to `https://qryptex.in/${1}` so Cloudflare redirects `www` at the edge without hitting origin SSL.
   * *Option B:* Add `www.qryptex.in` inside **Vercel Project -> Settings -> Domains** (configured to redirect to `qryptex.in`) so Vercel provisions a valid origin certificate for `www.qryptex.in`.
3. **Review Cloudflare AI Crawl Control (`robots.txt`):**
   * Confirm in Cloudflare Dashboard -> Security -> Bots / AI Crawl Control whether blocking `GPTBot`, `ClaudeBot`, `Google-Extended`, and `GoogleOther` aligns with your visibility goals. Note that `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Googlebot`, and `Bingbot` remain allowed.

---

## 2. Search Console & Webmaster Setup (P0 — Required for Indexing Recovery)

### Google Search Console (`https://search.google.com/search-console/`)
1. Add **Domain Property:** `qryptex.in` and verify via **DNS TXT** record in Cloudflare DNS.
2. Submit sitemap: `https://qryptex.in/sitemap-index.xml`.
3. Run **URL Inspection -> Request Indexing** on all 9 canonical URLs:
   * `https://qryptex.in/`
   * `https://qryptex.in/about`
   * `https://qryptex.in/contact`
   * `https://qryptex.in/events`
   * `https://qryptex.in/terms`
   * `https://qryptex.in/services/cybersecurity`
   * `https://qryptex.in/services/ai-solutions`
   * `https://qryptex.in/services/software-engineering`
   * `https://qryptex.in/services/custom-technology-solutions`
4. Confirm `/errors/403`, `/errors/404`, `/errors/500` are **not** submitted and report `Excluded by 'noindex' tag` if ever crawled.

### Bing Webmaster Tools (`https://www.bing.com/webmasters/`)
1. Verify `https://qryptex.in` (import from Google Search Console or verify via DNS).
2. Submit `https://qryptex.in/sitemap-index.xml`.
3. Generate an **IndexNow API key**, place `<key>.txt` in `public/`, and submit all 9 URLs post-deploy.
4. Monitor **AI Performance** tab for Microsoft Copilot citations and grounding queries.

---

## 3. Analytics & Brand Entity Consistency (P1/P2)

1. **Configure Analytics:** Connect Vercel Web Analytics or GA4 (`PUBLIC_GA_MEASUREMENT_ID`) and track `#contact-form` completions plus AI referral sources (`chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`).
2. **Social & Domain Separation:**
   * Verify LinkedIn (`company/qryptex-in`) and Instagram (`qryptex.in`) link directly to `https://qryptex.in` with matching cybersecurity/PQC/AI/engineering descriptions.
   * Consider separating `turfbay.qryptex.in` onto a distinct product domain if you want `qryptex.in` associated strictly with enterprise cybersecurity, PQC, AI, and engineering.
3. **Editorial Content Approval:** Approve/author visible PQC positioning on `/` & `/services/cybersecurity`, `/insights` technical articles, service-specific FAQs, and contextual footer links.
