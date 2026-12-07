# Search Visibility Recovery Plan — Qryptex (`https://qryptex.in`)

**Audit & Recovery Date:** 2026-12-07  
**Branch:** `feat/qryptex-search-visibility-recovery` (branched from `feat/qryptex-advanced-seo` @ `1a2f2ca`)

---

## 1. Root Cause Summary (Why `qryptex.in` Corporate Pages Are Not Surfacing in Search)

Live inspection of `https://qryptex.in` on 2026-12-07 confirmed that production is **still serving pre-SEO `main` (`464251a`)**, compounded by Cloudflare edge/SSL settings and external entity collision:

| Priority | Root Cause | Live Evidence (2026-12-07) | Fix Location |
| :---: | :--- | :--- | :--- |
| **P0** | **Production not updated with SEO branch** | Live `/sitemap-0.xml` still lists `/errors/{403,404,500}/` + trailing slashes; `/og-image.jpg` returns HTTP `404`; `/llms.txt` returns HTTP `404`. | Repo fixes ready on `feat/qryptex-search-visibility-recovery` (requires PR/merge/deploy by repo owner). |
| **P0** | **`https://www.qryptex.in/` fails with Cloudflare HTTP `526`** | `http://www.qryptex.in/` redirects `301 -> https://www.qryptex.in/`, which returns **HTTP/2 526 (Invalid SSL Certificate)**. | **External Cloudflare / Vercel config:** add Cloudflare `www -> apex` 301 Redirect Rule or add `www.qryptex.in` to Vercel Project Domains. |
| **P0** | **Canonical URLs point to `308` redirects in production** | Live `/about` returns `<link rel="canonical" href="https://qryptex.in/about/">`, while `https://qryptex.in/about/` returns `HTTP 308 -> /about`. | **Fixed in branch** (`trailingSlash: "never"` + normalized canonicals in `SEO.astro`). |
| **P0** | **Zero GSC / Bing Webmaster Verification & Sitemap Submission** | `site:qryptex.in` returns 0 corporate pages (only `turfbay.qryptex.in` / Play Store references); `site:bing.com "qryptex.in"` returns 0 results. | **External Owner Action:** Verify `sc-domain:qryptex.in` in GSC & Bing Webmaster Tools + submit `sitemap-index.xml`. |
| **P1** | **Cloudflare Managed `robots.txt` concatenation & AI training blocks** | Live `robots.txt` prepends `# BEGIN Cloudflare Managed content ... # END Cloudflare Managed Content` immediately before `User-agent: *` with no newline; blocks `GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`. | **Hardened in branch** (leading/trailing newlines + explicit `Googlebot`/`Bingbot`/`OAI-SearchBot`/`PerplexityBot`/`Claude-SearchBot` groups). Cloudflare AI Crawl Control reviewed separately. |
| **P1** | **Brand Entity Collision with `qryptex.ai` (and `qryptek.com`)** | Grounded queries for `"Qryptex"`, `"Qryptex India"`, `"Qryptex cybersecurity"`, `"Qryptex AI"` return `qryptex.ai` (founded by Satish Bommareddy). | **Hardened in branch** (`Organization` `@id`, `identifier`, `sameAs`, `knowsAbout`, `Service` graphs) + external profile consistency required. |
| **P2** | **Broken Social Image & Duplicate Titles / Missing `<h1>` on Live `/events`** | Live `/events` renders `<title>Events & Gallery \| Qryptex \| Qryptex</title>` and `0` `<h1>` elements; all live pages emit broken `og-image.jpg`. | **Fixed in branch** (`public/og-image.png`, `<h1>` on `/events`, normalized titles). |

---

## 2. Recovery Sequence

1. **Merge & Deploy SEO Branch (Owner Action):** Review and merge `feat/qryptex-search-visibility-recovery` -> `main` and deploy to Vercel.
2. **Fix `www.qryptex.in` HTTP 526 (Owner Action):** Add `www.qryptex.in/* -> https://qryptex.in/$1` (301) in Cloudflare Redirect Rules (or bind `www.qryptex.in` in Vercel Domains).
3. **Verify & Submit to Search Engines (Owner Action):** Verify domain TXT in Google Search Console & Bing Webmaster Tools, submit `https://qryptex.in/sitemap-index.xml`, inspect all 9 canonical URLs, and configure IndexNow.
4. **Execute Entity Disambiguation & Content Plan:** Align LinkedIn/GitHub/Instagram descriptions to `https://qryptex.in`, publish original PQC/cybersecurity/AI technical articles, and build legitimate institutional/developer backlinks.
