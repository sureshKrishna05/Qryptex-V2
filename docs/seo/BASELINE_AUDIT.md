# Qryptex Baseline SEO Audit

**Audit Date:** 2026-12-07  
**Repository:** `Qryptex-V2`  
**Baseline Branch / Commit:** `main` @ `464251a` (branched cleanly to `feat/qryptex-advanced-seo`)  
**Target Domain:** `https://qryptex.in`  
**Framework:** Astro `6.4.4`, `@astrojs/vercel` `10.0.8`, `@astrojs/sitemap` `3.7.3`, Tailwind CSS `4.3.0`, TypeScript `6.0.3`

---

## 1. Measurement Methodology & Scope

* **Production Build:** `ASTRO_TELEMETRY_DISABLED=1 ./node_modules/.bin/astro build` (`output: "static"`, `mode: "server"`, `dist/client/` static output).
* **Route Crawl:** Headless Chromium (`/usr/bin/chromium`) driven via Playwright `1.65.2` against a local Node static server serving `dist/client/` on `http://127.0.0.1:4329` with Vercel clean URL fallback.
* **Lighthouse Lab Audits:** Lighthouse `13.7.0` (mobile default preset + `--preset=desktop`), with `/_vercel/image?url=...` mapped locally to `dist/client/_astro/*` so rendered images load during lab measurement. Lab scores are explicitly distinct from real-user CrUX field data (no field CrUX or Search Console data was available in this environment).

---

## 2. Baseline Route Inventory (12 Routes)

| Route | HTTP | Title (`len`) | Desc (`len`) | Canonical | Robots | H1 | OG Image Local Status | JSON-LD Types |
| :--- | :---: | :--- | :---: | :--- | :--- | :---: | :---: | :--- |
| `/` | 200 | `Enterprise Cybersecurity & Custom Software Engineering \| Qryptex` (64) | 155 | `https://qryptex.in/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/about` | 200 | `About Us \| Security-First Engineering Partner \| Qryptex` (55) | 152 | `https://qryptex.in/about/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/contact` | 200 | `Contact Our Engineering Team \| Qryptex` (38) | 127 | `https://qryptex.in/contact/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/events` | 200 | `Events & Gallery \| Qryptex \| Qryptex` (36) | 107 | `https://qryptex.in/events/` | `index, follow, ...` | **0** | **404** (`/og-image.jpg`) | `Organization` |
| `/terms` | 200 | `Terms & Policies \| Qryptex \| Qryptex` (36) | 124 | `https://qryptex.in/terms/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/services/cybersecurity` | 200 | `Enterprise Cybersecurity Services \| Qryptex` (43) | 147 | `https://qryptex.in/services/cybersecurity/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/services/ai-solutions` | 200 | `Secure Enterprise AI & Automation Solutions \| Qryptex` (53) | 144 | `https://qryptex.in/services/ai-solutions/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/services/software-engineering` | 200 | `Custom Software Engineering & Cloud Architecture \| Qryptex` (58) | 153 | `https://qryptex.in/services/software-engineering/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/services/custom-technology-solutions` | 200 | `Custom Enterprise Platforms & Workflow Automation \| Qryptex` (59) | 153 | `https://qryptex.in/services/custom-technology-solutions/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/errors/403` | 200 | `403: Access Denied \| Qryptex \| Qryptex` (38) | 49 | `https://qryptex.in/errors/403/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/errors/404` | 200 | `404: Connection Lost \| Qryptex \| Qryptex` (40) | 59 | `https://qryptex.in/errors/404/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |
| `/errors/500` | 200 | `500: System Fault \| Qryptex \| Qryptex` (37) | 38 | `https://qryptex.in/errors/500/` | `index, follow, ...` | 1 | **404** (`/og-image.jpg`) | `Organization` |

---

## 3. Baseline Lighthouse Lab Scores & Core Web Vitals

| Target | Perf | A11y | Best Practices | SEO | Agentic Browsing | FCP | LCP | TBT | CLS | Speed Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` (Mobile) | **100** | 96 | **100** | **100** | **100** | 1.5 s | 1.5 s | 0 ms | 0 | 1.5 s |
| `/` (Desktop) | **93** | 96 | **100** | **100** | **100** | 0.3 s | 1.7 s | 0 ms | 0.009 | 0.3 s |
| `/services/cybersecurity` (Mobile) | **97** | 95 | **100** | **100** | **100** | 1.4 s | 2.6 s | 0 ms | 0 | 1.4 s |
| `/events` (Mobile) | **88** | 95 | **100** | **100** | **100** | 1.2 s | 3.9 s | 0 ms | 0 | 1.2 s |

### Notable Lighthouse Diagnostics (Non-SEO Categories)
* **Accessibility (95–96):**
  * `color-contrast`: `--color-text-muted` (`#64748b`) and `--color-accent` (`#b8860b`) against `--color-background` (`#f8f5ef`) measured at `4.37:1` and `2.99:1` on small/nav text (preserved per strict UI/color preservation policy; logged as design-level recommendation).
  * `label-content-name-mismatch`: Navbar brand link `aria-label="Qryptex Home"` while visible text is `"Qryptex Security First."`.
* **Performance (`/events` Mobile LCP 3.9 s, `/` Desktop 93):**
  * `Shield.png` (`1.4 MB`) on `/` is large when served without WebP/AVIF conversion; `/events` loads all 14 gallery images with `loading="lazy"` including the above-the-fold LCP image.

---

## 4. Verified Baseline Defects Missed by Lighthouse SEO 100

### P0 — Critical Technical & Indexing Defects
1. **Broken Social Image (`og:image` / `twitter:image`):** `src/components/seo/SEO.astro` defaults `image = "/og-image.jpg"`, which does not exist in `public/`. All 12 routes emit broken social card URLs (`https://qryptex.in/og-image.jpg`).
2. **Error Pages Indexed & Included in Sitemap:** `dist/client/sitemap-0.xml` includes `/errors/403/`, `/errors/404/`, and `/errors/500/`, and every error page serves `<meta name="robots" content="index, follow, ...">`.
3. **Canonical vs. Vercel `trailingSlash: false` Mismatch:** `vercel.json` enforces `"trailingSlash": false`, yet `astro.config.mjs` omits `trailingSlash: "never"` and `SEO.astro` emits canonicals and sitemap URLs with trailing slashes (e.g., `https://qryptex.in/about/`), causing canonical-to-redirect conflicts.
4. **Missing `<h1>` on `/events`:** `src/pages/events.astro` renders `<h3>Event Gallery</h3>` and `<h2>Host a Workshop</h2>` with zero `<h1>` elements.

### P1 — High-Impact Technical & On-Page Defects
5. **Duplicate Brand Suffix (`| Qryptex | Qryptex`):** `/events`, `/terms`, `/errors/403`, `/errors/404`, and `/errors/500` pass `| Qryptex` into `BaseLayout`, and `SEO.astro` appends `| Qryptex` a second time.
6. **Heading Hierarchy Violations Across Every Route:**
   * `src/components/navigation/Navbar.astro` places `<h3>Navigation</h3>` inside the mobile drawer *before* the page `<h1>` on all 12 routes.
   * `src/pages/terms.astro` places `<h3>Contents</h3>` before `<h2>1. Terms of Service</h2>`.
7. **Relative Logo URL in Organization JSON-LD:** `SEO.astro` sets `logo: qryptexLogo.src` (`/_astro/...jpeg`) instead of an absolute HTTPS URL.
8. **Missing Layout Prop Forwarding:** `BaseLayout.astro` only forwards `title` and `description` to `<SEO />`; `image`, `type`, `noindex`, `keywords`, and per-page `schema` props are not exposed.
9. **Incomplete Webmanifest & JPEG Favicons:** `public/site.webmanifest` lacks `icons`, and `SEO.astro` references a raw `.jpeg` for `icon` and `apple-touch-icon`.
10. **Vercel Headers Gap:** `public/_headers` uses Cloudflare/Netlify format and is ignored by Vercel; security headers are not mirrored in `vercel.json`.

### P2 — Structured Data, Semantic/Entity, Image & Internal Linking Gaps
11. **Single Generic Schema:** Only `Organization` is emitted; missing `WebSite`, `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage`, `BreadcrumbList`, `Service` (with `hasOfferCatalog`), and `FAQPage`.
12. **Entity Disambiguation Collision:** Live Google/grounded search results for `Qryptex` surface a separate entity at `qryptex.ai`, while `site:qryptex.in` returns no indexed pages for the primary corporate site (only subdomain `turfbay.qryptex.in`).
13. **Image SEO & LCP:** Gallery images in `src/assets/events/gallery/` use UUID/`WhatsApp Image...` filenames and generic `alt="Qryptex Event Highlight N"` text; first gallery image uses `loading="lazy"`.
14. **Footer Internal Linking:** `src/components/navigation/Footer.astro` links only to `/terms#*` and external profiles, omitting internal links to `/services/*`, `/about`, `/events`, and `/contact`.
