# Production Domain, DNS & SSL Recovery Report — `https://qryptex.in`

**Verification Date:** 2026-12-07 (`21:27–21:35 IST`)  
**Preferred Canonical Host:** `https://qryptex.in`

---

## 1. Verified DNS Configuration

| Host | Record Type | Observed Values | Notes |
| :--- | :---: | :--- | :--- |
| `qryptex.in` | `NS` | `bart.ns.cloudflare.com`, `carol.ns.cloudflare.com` | Cloudflare authoritative DNS |
| `qryptex.in` | `A` | `172.67.212.66`, `104.21.42.237` | Cloudflare orange-cloud proxy |
| `qryptex.in` | `AAAA` | `2606:4700:3033::ac43:d442`, `2606:4700:3033::6815:2aed` | Cloudflare IPv6 proxy |
| `qryptex.in` | `MX` | `route1.mx.cloudflare.net` (7), `route3.mx.cloudflare.net` (15), `route2.mx.cloudflare.net` (73) | Cloudflare Email Routing (do not modify) |
| `qryptex.in` | `TXT` | `v=spf1 include:_spf.mx.cloudflare.net include:amazonses.com ~all` | No `google-site-verification` or `msvalidate` TXT record present yet |
| `www.qryptex.in` | `A` / `AAAA` | `104.21.42.237`, `172.67.212.66` / `2606:4700:3033::6815:2aed`, `2606:4700:3033::ac43:d442` | Cloudflare proxied; no `CNAME` returned directly |

---

## 2. TLS & Root Cause of `https://www.qryptex.in/` HTTP `526`

* **Cloudflare Edge Certificate (Valid):**
  * `openssl s_client` on both `qryptex.in:443` and `www.qryptex.in:443` returns Let's Encrypt `YE1` (`CN=qryptex.in`, SAN `*.qryptex.in, qryptex.in`, valid `Oct 18 2026` – `Jan 16 2027`).
* **Root Cause of HTTP `526` (`Invalid SSL Certificate`):**
  * `http://www.qryptex.in/` redirects `301 -> https://www.qryptex.in/`.
  * Cloudflare connects to the origin (Vercel) in **Full (strict)** SSL/TLS mode without an edge `www -> apex` redirect rule.
  * When Cloudflare requests `https://www.qryptex.in/` from Vercel, Vercel does not present a valid origin certificate matching `www.qryptex.in` (likely because `www.qryptex.in` is not added/verified in Vercel Project Domains), causing Cloudflare Full (strict) to abort with **`HTTP/2 526`**.

---

## 3. Safe Remediation Procedure (Requires Cloudflare / Vercel Account Access)

**Do NOT switch Cloudflare SSL/TLS to Flexible or disable origin certificate checks.**

1. **Preferred Fix — Cloudflare Edge Redirect Rule:**
   * In **Cloudflare Dashboard -> Rules -> Redirect Rules**, create a rule:
     * **When incoming requests match:** Hostname equals `www.qryptex.in`
     * **Then URL redirect:** Dynamic `concat("https://qryptex.in", http.request.uri.path)`, Status code **`301`**, Preserve query string **enabled**.
   * This resolves both `http://www.qryptex.in/*` and `https://www.qryptex.in/*` at the Cloudflare edge in one hop without touching origin SSL or mail/DNS records.
2. **Defense-in-Depth — Vercel Project Domains:**
   * In **Vercel Project -> Settings -> Domains**, confirm `qryptex.in` is the primary Production domain and optionally add `www.qryptex.in` configured as **Redirect to `qryptex.in` (308/301)** so Vercel provisions an origin TLS certificate for `www.qryptex.in`.

---

## 4. Redirect & Canonical Verification

| Check | Live Production (`main` @ `464251a`) | Recovery Branch (`feat/qryptex-search-visibility-recovery`) | Status |
| :--- | :--- | :--- | :---: |
| `http://qryptex.in/` | `301 -> https://qryptex.in/` -> `200` | Unchanged | **PASS** |
| `http://www.qryptex.in/` | `301 -> https://www.qryptex.in/` -> **`526`** | Requires Cloudflare/Vercel fix | **BLOCKED BY CREDENTIALS** |
| `https://qryptex.in/about/` | `308 -> /about` while canonical says `/about/` | Local HTTP test: `308 -> /about`, canonical says `https://qryptex.in/about` | **Fixed in branch (awaiting merge/deploy)** |
| `https://qryptex.in/robots.txt` | HTTP `200`, Cloudflare Managed Content concatenated without newline | Leading/trailing newlines + explicit `Googlebot`/`Bingbot`/AI-search rules | **Fixed in branch (awaiting merge/deploy)** |
