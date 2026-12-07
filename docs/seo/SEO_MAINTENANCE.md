# SEO Maintenance & Search Analytics Playbook — Qryptex

---

## 1. Local Verification Workflow

Run before every pull request or release:

```bash
pnpm run typecheck
pnpm run check:seo
```

* `pnpm run typecheck` runs `astro sync && tsc --noEmit`.
* `pnpm run check:seo` runs `astro build` followed by `node scripts/seo-audit.mjs` across all built HTML routes, sitemaps, `robots.txt`, `llms.txt`, manifest, social assets, and JSON-LD graphs.

---

## 2. Adding New Pages or Services Checklist

1. **Pass explicit `BaseLayout` / `ServiceLayout` props:**
   * `title` (unique, concise, **do not** append `| Qryptex` manually—`SEO.astro` handles it).
   * `description` (unique, 120–160 characters summarizing user value).
   * `keywords` (page-specific, natural terms).
   * `breadcrumbs` (`Home` -> section -> current page).
   * `pageType` (`WebPage`, `AboutPage`, `ContactPage`, or `CollectionPage`).
   * `noindex={true}` on any utility, staging, or error route.
2. **Enforce single `<h1>` and sequential `<h2>` -> `<h3>` hierarchy.**
3. **Use `astro:assets` `<Image>`** with `format="webp"`, descriptive `alt` text, `loading="eager"` + `fetchpriority="high"` for above-the-fold hero images, and `loading="lazy"` below the fold.
4. **Update `public/llms.txt`** if adding a major cornerstone or service route.
5. **Run `pnpm run check:seo`** and confirm zero failures/warnings.

---

## 3. External Analytics & Search Console Setup (Requires Account Access)

Currently, **zero** analytics or webmaster verification tokens exist in `Qryptex-V2`. Configure the following manually with account credentials:

### A. Google Search Console (GSC)
1. Add Domain property `qryptex.in` in [Google Search Console](https://search.google.com/search-console/).
2. Verify ownership via DNS `TXT` record (preferred—covers root + subdomains like `turfbay.qryptex.in`).
3. Submit `https://qryptex.in/sitemap-index.xml`.
4. Use **URL Inspection** to request indexing for `/`, `/about`, `/contact`, `/events`, `/services/*`.
5. Monitor weekly: indexed page count (target: 9/9 indexable URLs, 0 `/errors/*` indexed), Search & AI Overview impressions, clicks, CTR, and Core Web Vitals field data.

### B. Bing Webmaster Tools & IndexNow
1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/) and import verified property from GSC (or verify via DNS/XML).
2. Submit `https://qryptex.in/sitemap-index.xml`.
3. Generate an **IndexNow** key, place `<key>.txt` in `public/`, and ping IndexNow after content deployments for fast Bing/Copilot freshness.
4. Monitor the **AI Performance** report for Copilot citations and grounding queries.

### C. Privacy-Respecting Web Analytics (GA4 / Vercel Analytics / Clarity)
1. Add analytics snippet via environment variable (`PUBLIC_GA_MEASUREMENT_ID` or Vercel Web Analytics) without committing private keys.
2. Track custom conversion events on `#contact-form` submission success (`src/pages/contact.astro`) to measure **organic search leads** and **AI-referred traffic** (`chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`).

---

## 4. Quarterly Audit Cadence
* Run Lighthouse Mobile & Desktop on `/`, `/about`, `/events`, and `/services/*`.
* Review `public/.well-known/security.txt` `Expires` timestamp (currently `2027-01-01T00:00:00.000Z`).
* Audit GSC queries for cannibalization between `/`, `/about`, and `/services/*`, and review AI search citations monthly.
