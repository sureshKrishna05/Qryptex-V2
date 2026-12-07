# Bing Webmaster Tools & IndexNow Status — `https://qryptex.in`

**Date:** 2026-12-07  
**Status:** **BLOCKED BY CREDENTIALS** (No Bing Webmaster account or IndexNow API key available)

---

## 1. Current Readiness & Findings

* **Bing Search Visibility:** `site:bing.com "qryptex.in"` returned `0` indexed results on 2026-12-07.
* **Bingbot Crawlability (`public/robots.txt`):** Explicit `User-agent: Bingbot` (`Allow: /`, `Disallow: /api/`) and `Sitemap: https://qryptex.in/sitemap-index.xml` configured on `feat/qryptex-search-visibility-recovery`.
* **IndexNow Implementation Status:** **BLOCKED BY CREDENTIALS** — generating and publishing an arbitrary unverified key without registering it in Bing Webmaster Tools or configuring a post-deploy webhook provides no verified submission tracking.

---

## 2. Exact Owner Activation Checklist (Post-Deploy)

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/) and add `https://qryptex.in` (can import directly once GSC Domain property is verified, or verify via Cloudflare DNS CNAME/TXT).
2. Submit sitemap: `https://qryptex.in/sitemap-index.xml`.
3. Under **IndexNow** (or **Configure My Site -> IndexNow**), generate an API key and place `<INDEXNOW_KEY>.txt` containing the key string inside `public/`.
4. After future production deploys, notify `https://api.indexnow.org/indexnow` with the updated canonical URLs (do not spam unchanged URLs on every CI run).
5. Monitor the **AI Performance** tab in Bing Webmaster Tools for Microsoft Copilot citations, cited pages, and grounding queries.
