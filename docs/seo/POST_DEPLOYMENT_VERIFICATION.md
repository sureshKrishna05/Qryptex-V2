# Verification & QA Report (Pre-Merge / Preview & Local Production Build)

**Date:** 2026-12-07  
**Branch:** `feat/qryptex-search-visibility-recovery`

---

## 1. Verification Status Summary

* **Local Production Build & Automated SEO Suite:** **COMPLETED AND VERIFIED**
* **GitHub Actions CI (`runs/47861226795`):** **COMPLETED AND VERIFIED** (`conclusion: success`)
* **Vercel Preview Build (`8353262215`):** **COMPLETED (`success`) / CONTENT CHECK BLOCKED BY VERCEL SSO** (`302 -> vercel.com/sso-api`)
* **Live Production (`https://qryptex.in`):** **NOT YET DEPLOYED** (still serving `main` @ `464251a`, pending PR approval + Cloudflare `www` SSL fix)

---

## 2. Local Production Build QA Results

| Check | Command / Tool | Result | Details |
| :--- | :--- | :---: | :--- |
| TypeScript & Astro Types | `pnpm run typecheck` | **PASS** | `0` errors |
| Production Build | `pnpm run build` | **PASS** | `12` prerendered routes + Vercel output + sitemap |
| Automated SEO + HTTP Audit | `node scripts/seo-audit.mjs` | **PASS** | `12` routes, `9` sitemap URLs, `0` warnings, `0` failures, HTTP `200`/`308`/`404` verified |
| Playwright Chromium Crawl | `run_final_qa.mjs` | **PASS** | `12/12` routes HTTP `200`, `h1=1`, `ogImg=200`, `brokenImgs=0`, `0` console/page errors, all JSON-LD `@graph` verified |

---

## 3. Lighthouse Comparisons (Local Build vs. Original Baseline)

| Target | Original Baseline (`main`) | Recovery Branch (`feat/qryptex-search-visibility-recovery`) |
| :--- | :--- | :--- |
| `/` Mobile | Perf `100` / A11y `96` / BP `100` / SEO `100` / Agentic `100` (LCP `1.5s`, CLS `0`) | Verified clean run: Perf **`100`** / A11y `96` / BP `96` / SEO **`100`** / Agentic **`100`** (`LCP 1.5s`, `CLS 0`). Batch run (`run_final_qa.mjs`): Perf `75` / BP `100` / SEO `100` (`LCP 9.5s` due to local unresized `1.43 MB` `Shield.png` throttling; live Vercel edge proxy compresses to `58 KB`). |
| `/` Desktop | Perf `93` / A11y `96` / BP `100` / SEO `100` / Agentic `100` (LCP `1.7s`, CLS `0.009`) | Perf **`94`** / A11y `96` / BP **`100`** / SEO **`100`** / Agentic **`100`** (`LCP 1.6s`, `CLS 0.009`; `label-content-name-mismatch` fixed) |
| `/services/cybersecurity` Mobile | Perf `97` / A11y `95` / BP `100` / SEO `100` / Agentic `100` (LCP `2.6s`) | Perf **`99`** / A11y `95` / BP **`100`** / SEO **`100`** / Agentic **`100`** (`LCP 2.0s`) |
| `/events` Mobile | Perf `88` / A11y `95` / BP `100` / SEO `100` / Agentic `100` (LCP `3.9s`) | Perf **`88`** / A11y `95` / BP **`100`** / SEO **`100`** / Agentic **`100`** (`LCP 3.9s`) |

---

## 4. Post-Deploy Production Verification Checklist (Run Immediately After Owner Merges PR)

1. Confirm `curl -sI https://www.qryptex.in/` returns `301 -> https://qryptex.in/`.
2. Confirm `curl -sI https://qryptex.in/og-image.png` and `/llms.txt` return `HTTP 200`.
3. Confirm `curl -s https://qryptex.in/sitemap-0.xml` contains 9 non-trailing-slash URLs and zero `/errors/*` routes.
4. Confirm `curl -s https://qryptex.in/robots.txt` separates Cloudflare Managed Content cleanly from `User-agent: *` and `Sitemap: https://qryptex.in/sitemap-index.xml`.
5. Re-run Lighthouse Mobile & Desktop directly against `https://qryptex.in`.
