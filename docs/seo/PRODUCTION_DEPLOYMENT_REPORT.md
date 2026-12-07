# Production Deployment & Release Gate Report — `Qryptex-V2`

**Date:** 2026-12-07  
**Target Production URL:** `https://qryptex.in`

---

## 1. Git & Deployment State

* **Original `main` & Live Production Commit:** `464251a9cbfe5711bf486a6fd117ae865d5882fd` (Vercel Production Deployment ID `7910695998`, deployed `2026-11-19T10:38:20Z`).
* **Local Rollback Tag Created:** `rollback/main-pre-seo-464251a` pointing to `464251a`.
* **Recovery Branch Pushed:** `origin/feat/qryptex-search-visibility-recovery` (`fa824e6166484f2378a58f0b8a76461f02f0a748` + final docs commit).
* **GitHub Actions CI (`SEO & Build Validation`):**
  * **Run ID:** `47861226795` (`https://github.com/sureshKrishna05/Qryptex-V2/actions/runs/47861226795`)
  * **Result:** **`success`** (`typecheck`, `build`, `test:seo`)
* **Vercel Preview Deployment (`vercel[bot]`):**
  * **Deployment ID:** `8353262215` (`Preview`)
  * **Status:** **`success`** (`https://qryptex-7pw6r9zyo-sureshkrishna05s-projects.vercel.app`)
  * **Access Note:** Preview URL is protected by Vercel SSO (`302 -> vercel.com/sso-api`).

---

## 2. Why `main` Was Not Merged or Deployed to Production

Two mandatory safety/authorization gates prevent autonomous merge and production deployment from this workstation:

1. **GitHub Repository Ruleset on `main` (`ruleset_id: 17656213`):**
   * Enforces `pull_request` with `required_approving_review_count: 1`, `required_review_thread_resolution: true`, and `require_extra_approval_for_unattributed_changes: true`.
   * Authenticated GitHub account (`Sai-shashank-2005`) has `push: true, triage: true, admin: false`, so bypassing branch rulesets or approving own changes is prohibited/blocked.
2. **Unresolved External Domain Gate (`https://www.qryptex.in/` HTTP `526`):**
   * Neither Cloudflare (`wrangler`/API) nor Vercel CLI (`~/.vercel` / `VERCEL_TOKEN`) credentials exist in this environment.

---

## 3. Exact Production Release Sequence for Repository Owner (`sureshKrishna05`)

1. Fix `www.qryptex.in` HTTP `526` in Cloudflare Redirect Rules (see [PRODUCTION_DOMAIN_RECOVERY.md](./PRODUCTION_DOMAIN_RECOVERY.md)).
2. Open/approve PR from `feat/qryptex-search-visibility-recovery` -> `main` (GitHub Actions `SEO & Build Validation` and Vercel Preview checks already pass).
3. Merge via GitHub UI (`merge` or `squash`); `vercel[bot]` will automatically deploy `main` to `https://qryptex.in`.
4. Verify live `https://qryptex.in/og-image.png`, `/llms.txt`, `/sitemap-0.xml` (9 URLs), and `/robots.txt` return HTTP `200`, and `https://www.qryptex.in/` returns `301 -> https://qryptex.in/`.
5. **Rollback Plan (if ever needed):** Revert merge commit on `main` or re-promote Vercel Production deployment `7910695998` (`464251a`, tagged locally as `rollback/main-pre-seo-464251a`).
