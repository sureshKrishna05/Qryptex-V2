# Live Domain & Indexing Diagnostics — `https://qryptex.in`

**Diagnostic Timestamp:** 2026-12-07 20:35–20:42 IST (`15:05–15:12 UTC`)

---

## 1. Live DNS, TLS & HTTP Diagnostics

| Check | Target | Observed Result | Assessment |
| :--- | :--- | :--- | :---: |
| **DNS A / AAAA (`getent ahosts`)** | `qryptex.in`, `www.qryptex.in` | `172.67.212.66`, `104.21.42.237` (Cloudflare proxy) | Active |
| **TLS Certificate (`openssl s_client`)** | `qryptex.in:443` | `CN=qryptex.in`, Let's Encrypt `YE1`, SAN: `*.qryptex.in`, `qryptex.in`, valid `Oct 18 2026` – `Jan 16 2027` | Valid |
| **Apex HTTP -> HTTPS** | `http://qryptex.in/` | `HTTP/1.1 301` -> `https://qryptex.in/` | **PASS** |
| **WWW HTTP -> HTTPS** | `http://www.qryptex.in/` | `HTTP/1.1 301` -> `https://www.qryptex.in/` | Redirects to broken target |
| **WWW HTTPS** | `https://www.qryptex.in/` | **`HTTP/2 526`** (Cloudflare Invalid SSL Certificate from origin) | **FAIL (P0)** |
| **Apex HTTPS & Compression** | `https://qryptex.in/` | `HTTP/2 200`, `content-encoding: br`, `strict-transport-security: max-age=63072000`, `x-vercel-cache: HIT`, `server: cloudflare` | **PASS** |
| **Trailing Slash Redirect** | `https://qryptex.in/about/` | `HTTP/2 308` -> `/about` (conflicts with live canonical `/about/`) | **FAIL on live** (Fixed in branch) |
| **Live `/robots.txt`** | `https://qryptex.in/robots.txt` | HTTP `200`; Cloudflare Managed Content prepended (blocks `GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`, `Bytespider`, etc.; `Content-Signal: search=yes,ai-train=no,use=reference`), concatenated directly before repo `User-agent: *` | **Needs newline safety** (Fixed in branch) |
| **Live `/sitemap-index.xml` & `/sitemap-0.xml`** | `https://qryptex.in/sitemap-0.xml` | HTTP `200`; still lists 12 trailing-slash URLs including `/errors/403/`, `/errors/404/`, `/errors/500/` | **Stale live deploy** (Fixed in branch) |
| **Live `/og-image.jpg` & `/og-image.png`** | `https://qryptex.in/og-image.jpg` | Both return **HTTP `404`** on live site | **FAIL on live** (Fixed in branch) |
| **Live `/llms.txt`** | `https://qryptex.in/llms.txt` | HTTP **`404`** on live site | **Stale live deploy** (Added in branch) |
| **Live `/.well-known/security.txt`** | `https://qryptex.in/.well-known/security.txt` | HTTP `200` | **PASS** |
| **Unknown Route Status** | `https://qryptex.in/does-not-exist-404-check` | HTTP `404` | **PASS** |
| **Vercel Image Proxy** | `/_vercel/image?url=_astro%2FShield...png&w=828&q=100` | HTTP `200`, `58,152` bytes | **PASS** |

---

## 2. Live Deployed Code vs. Recovery Branch Diff Summary

Production (`https://qryptex.in`) currently serves commit `464251a` (`main`), **not** `feat/qryptex-advanced-seo` or `feat/qryptex-search-visibility-recovery`:
* Live `/` JSON-LD has `"logo": "/_astro/qryptex.BhxdXrcc.jpeg"` and `"image": "https://qryptex.in/og-image.jpg"` (no `WebSite`, no `FAQPage`, no `Service`, no `BreadcrumbList`).
* Live `/events` has `<title>Events &amp; Gallery | Qryptex | Qryptex</title>` and zero `<h1>`.
* Live `/errors/{403,404,500}` return HTTP `200` when requested directly, serve `index, follow`, and remain inside live `sitemap-0.xml`.

---

## 3. Search Engine Indexing Matrix (Observed 2026-12-07)

| Route | Live HTTP | Eligibility (Current Branch) | Google Discoverability Evidence | Bing Discoverability Evidence | Classification |
| :--- | :---: | :--- | :--- | :--- | :---: |
| `/` (`https://qryptex.in/`) | 200 | Indexable | `site:qryptex.in` returned 0 corporate pages; `"https://qryptex.in"` surfaced GitHub repo `sureshKrishna05/Qryptex-V2` | `site:bing.com "qryptex.in"` returned 0 results | **Discovered via external links / Not confirmed indexed on Google/Bing** |
| `/about` | 200 | Indexable | Not returned in `site:qryptex.in/about` | No evidence | **Not confirmed indexed (Blocked by unverified GSC & trailing-slash 308 canonical on live)** |
| `/contact` | 200 | Indexable | Not returned | No evidence | **Not confirmed indexed** |
| `/events` | 200 | Indexable | Not returned | No evidence | **Not confirmed indexed** |
| `/terms` | 200 | Indexable | Not returned | No evidence | **Not confirmed indexed** |
| `/services/cybersecurity` | 200 | Indexable | Not returned | No evidence | **Not confirmed indexed** |
| `/services/ai-solutions` | 200 | Indexable | Not returned | No evidence | **Not confirmed indexed** |
| `/services/software-engineering` | 200 | Indexable | Not returned | No evidence | **Not confirmed indexed** |
| `/services/custom-technology-solutions` | 200 | Indexable | Not returned | No evidence | **Not confirmed indexed** |
| `/errors/{403,404,500}` | 200 | `noindex, nofollow` (branch) | Should remain excluded | Should remain excluded | **Excluded in branch; still in live sitemap** |
| `turfbay.qryptex.in` *(subdomain)* | N/A | External subdomain | Surfaced via Google Play / Play Store listing referencing `contact@qryptex.in` | Unknown | **Indexed (Subdomain / App Listing)** |

*Note:* Public `site:` searches are a sampling indicator, not an authoritative index inventory. Exact crawl/indexation states (*Discovered — currently not indexed*, *Crawled — currently not indexed*, *Duplicate without user-selected canonical*) require Google Search Console and Bing Webmaster Tools inspection.
