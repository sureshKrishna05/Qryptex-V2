# Google Search Console Activation Status — `https://qryptex.in`

**Date:** 2026-12-07  
**Status:** **BLOCKED BY CREDENTIALS** (No authenticated GSC account, OAuth token, or Cloudflare DNS access available)

---

## 1. Verified Public Evidence

* **DNS TXT Check (`qryptex.in`):** Only `v=spf1 include:_spf.mx.cloudflare.net include:amazonses.com ~all` is present — **no `google-site-verification=` TXT record** exists yet.
* **HTML Verification Tag Check:** No `google-site-verification` `<meta>` tag exists in `src/`.
* **Public Search Sampling:** `site:qryptex.in` and subpage `site:` queries returned `0` primary corporate pages (`turfbay.qryptex.in` and `github.com/sureshKrishna05/Qryptex-V2` surfaced instead).

---

## 2. Exact Owner Activation Checklist (Post-Deploy)

1. Open [Google Search Console](https://search.google.com/search-console/) and add **Domain property:** `qryptex.in`.
2. Copy the `google-site-verification=...` TXT record and add it in **Cloudflare Dashboard -> DNS -> Records (`qryptex.in`)** (do not modify existing MX/SPF records).
3. Confirm verification succeeds.
4. Go to **Sitemaps** and submit: `https://qryptex.in/sitemap-index.xml`.
5. Run **URL Inspection -> Request Indexing** (once per URL) for the 9 canonical URLs:
   * `https://qryptex.in/`
   * `https://qryptex.in/about`
   * `https://qryptex.in/contact`
   * `https://qryptex.in/events`
   * `https://qryptex.in/terms`
   * `https://qryptex.in/services/cybersecurity`
   * `https://qryptex.in/services/ai-solutions`
   * `https://qryptex.in/services/software-engineering`
   * `https://qryptex.in/services/custom-technology-solutions`
6. Confirm **Page Indexing** reports `0` submitted `/errors/*` URLs and check **Enhancements / Breadcrumbs / Sitelinks / Performance** after crawl completes.
