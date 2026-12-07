# SEO Automation & CI Integration — Qryptex

---

## 1. Automated SEO Validation Script (`scripts/seo-audit.mjs`)

A zero-dependency Node.js validation suite integrated into `package.json`:

* **Command:** `pnpm run test:seo` (or `pnpm run check:seo` to build + validate)
* **Target:** Built static output at `dist/client/`

### Checks Enforced Automatically
1. **Crawl & Index Controls:**
   * `robots.txt` exists, allows `/`, disallows `/api/`, does **not** disallow `/errors/` (allowing `noindex` to be crawled), and declares `Sitemap: https://qryptex.in/sitemap-index.xml`.
   * `sitemap-index.xml` and `sitemap-0.xml` exist and parse cleanly.
   * All 9 indexable routes appear in `sitemap-0.xml`; `/errors/*` and `/api/*` are strictly excluded; all non-root sitemap URLs omit trailing slashes.
2. **Metadata & Canonical Integrity:**
   * `<html lang="en">` present on all routes.
   * Unique `<title>` per route, `<= 75` characters, zero duplicate `| Qryptex | Qryptex` suffixes.
   * Unique `<meta name="description">` per route (`80–170` chars on indexable pages).
   * Exact canonical match (`https://qryptex.in/` for root, `https://qryptex.in/<route>` without trailing slash for subpages); error routes emit `noindex, nofollow` and omit `rel="canonical"`.
3. **Social & PWA Assets:**
   * `og:title`, `og:description`, `og:image`, `og:image:width`, `og:image:height`, `twitter:card`, `twitter:image` present with absolute `https://` URLs.
   * Target files (`og-image.png`, `favicon-32x32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `site.webmanifest`, `llms.txt`) verified on disk.
4. **DOM Structure, Images & Links:**
   * Exactly 1 `<h1>` per route, `<h1>` is the first heading in DOM order, no skipped heading levels (`h1` -> `h3` emits warning/failure).
   * Every `<img>` has non-empty `alt`, explicit `width`/`height`, and valid asset path.
   * Every internal `<a href="/...">` resolves to an existing built route or asset.
5. **JSON-LD Structured Data:**
   * Valid JSON parsing on every indexable route, `@context: "https://schema.org"`, unified `@graph` with `Organization` (zero relative `/_astro/` URLs).
   * Route-specific schema assertions: `WebSite` + `FAQPage` on `/`, `AboutPage` on `/about`, `ContactPage` on `/contact`, `CollectionPage` on `/events`, `Service` + `BreadcrumbList` on `/services/*`, and zero JSON-LD on `noindex` error pages.

---

## 2. GitHub Actions CI (`.github/workflows/seo-ci.yml`)

Triggered on pushes to `main`, `develop`, and `feat/qryptex-advanced-seo` as well as pull requests targeting `main` and `develop`:
1. `pnpm install --frozen-lockfile`
2. `pnpm run typecheck` (`astro sync && tsc --noEmit`)
3. `pnpm run build` (`astro build`)
4. `pnpm run test:seo` (`node scripts/seo-audit.mjs`)
