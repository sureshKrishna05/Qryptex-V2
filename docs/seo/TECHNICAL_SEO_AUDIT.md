# Technical SEO Audit — Qryptex (`Qryptex-V2`)

**Repository:** `Qryptex-V2` (Branch: `feat/qryptex-advanced-seo`)  
**Target Origin:** `https://qryptex.in`

---

## 1. Metadata Architecture

| Aspect | Baseline Behavior | Verified Fix Applied | Status |
| :--- | :--- | :--- | :---: |
| Centralized Metadata | `src/components/seo/SEO.astro` handled `title`, `description`, `image`, `type`; `BaseLayout.astro` only forwarded `title` & `description`. | Extended `SEO.astro`, `BaseLayout.astro`, and `ServiceLayout.astro` to support `image`, `imageAlt`, `type`, `noindex`, `keywords`, `pageType`, `breadcrumbs`, `service`, `faqs`, `includeWebSite`. | **Fixed** |
| Title Brand Suffix | Pages including `\| Qryptex` produced `\| Qryptex \| Qryptex` on `/events`, `/terms`, `/errors/*`. | `SEO.astro` strips trailing `\| Qryptex` before formatting `${baseTitle} \| Qryptex`; page titles cleaned across all routes. | **Fixed** |
| Canonical URLs | `SEO.astro` emitted trailing slashes on subpages (`/about/`) contradicting `vercel.json` (`"trailingSlash": false`). | `astro.config.mjs` sets `trailingSlash: "never"`; `SEO.astro` strips trailing slashes on non-root paths. | **Fixed** |
| Error Page Indexing | `/errors/403`, `/errors/404`, `/errors/500` emitted `index, follow` and canonical tags. | Error pages pass `noindex={true}`, emit `noindex, nofollow`, omit `rel="canonical"` and JSON-LD. | **Fixed** |
| Social Preview Image | `og:image` and `twitter:image` pointed to missing `/og-image.jpg` (HTTP 404). | Generated `1200×630` `public/og-image.png`, updated `site.ts` default, added `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`. | **Fixed** |
| Favicons & Manifest | JPEG logo used as favicon/apple-touch-icon; `site.webmanifest` had no `icons` array. | Added `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, and updated `public/site.webmanifest`. | **Fixed** |

---

## 2. Crawling, Indexing & Sitemap

* **XML Sitemap (`@astrojs/sitemap`):** Filtered out `/errors/` and `/api/` routes and normalized non-root URLs without trailing slashes. Sitemap index now lists 9 canonical indexable URLs (down from 12).
* **`robots.txt`:** Explicitly allows `/` and major search-discovery crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `Claude-User`), disallows `/api/`, keeps `/errors/` crawlable so `noindex` is honored, and references `https://qryptex.in/sitemap-index.xml`.
* **Vercel Headers (`vercel.json`):** Added security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`), immutable caching for `/_astro/*`, and `X-Robots-Tag: noindex, nofollow` for `/errors/*` (since Vercel ignores Netlify/Cloudflare `public/_headers`).

---

## 3. Heading Hierarchy & Image SEO

* **Missing `<h1>` on `/events`:** Promoted `Event Gallery` heading from `<h3>` to `<h1>` (preserving identical visual classes) and removed unused `jeganmathaImg` import.
* **DOM Heading Order (`Navbar.astro`, `Footer.astro`, `terms.astro`):**
  * Replaced mobile drawer `<h3>Navigation</h3>` (which appeared before `<h1>` on all 12 routes) with `<p>` using identical typography classes.
  * Updated `Footer.astro` `<h3>Contact</h3>` to `<h2>Contact</h2>` and `terms.astro` sidebar `<h3>Contents</h3>` to `<h2>Contents</h2>` to prevent skipped heading levels.
* **Image Optimization & LCP:**
  * `Hero.astro`: Added `format="webp"` and `quality={85}` to `Shield.png` (`1.4 MB` source asset).
  * `Navbar.astro`: Set `loading="eager"` on above-the-fold brand logo.
  * `events.astro`: Set `loading={index < 2 ? "eager" : "lazy"}`, `fetchpriority={index === 0 ? "high" : undefined}`, and descriptive `alt` text (`Qryptex technical workshop highlight at Jeganmatha School — photo N`).
  * **Remaining Image Opportunity (Requires Asset Rename/Editorial Decision):** Raw filenames in `src/assets/events/gallery/` use UUID/`WhatsApp Image...` names; renaming them to descriptive kebab-case filenames (e.g., `jeganmatha-school-cybersecurity-workshop-01.jpeg`) is safe to schedule during media curation.

---

## 4. Structured Data (`src/lib/seo/schema.ts`)

Every indexable page emits one unified `@graph` JSON-LD block containing:
* `Organization` (`#organization`) with absolute `logo` (`ImageObject`), `slogan`, `email`, `telephone`, `foundingDate`, `areaServed`, `knowsAbout`, `contactPoint`, and `sameAs`.
* `WebPage` (`AboutPage` on `/about`, `ContactPage` on `/contact`, `CollectionPage` on `/events`, `WebPage` elsewhere) linked via `isPartOf` (`#website`) and `about` (`#organization`).
* `WebSite` (`#website`) on `/`.
* `FAQPage` (`#faq`) on `/` sourced directly from `src/data/faq.ts`.
* `Service` (`#service`) + `OfferCatalog` + `BreadcrumbList` (`#breadcrumb`) on all four `/services/*` routes.
* `BreadcrumbList` on `/about`, `/contact`, `/events`, and `/terms`.
