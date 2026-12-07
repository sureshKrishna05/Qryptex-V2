# Analytics Activation Status (GA4 & Microsoft Clarity) — `Qryptex-V2`

**Date:** 2026-12-07  
**Status:** **BLOCKED BY CREDENTIALS** (No existing GA4 Measurement ID, Clarity Project ID, or Vercel Analytics token present in repository or environment)

---

## 1. Repository Inspection

* Inspected `src/layouts/BaseLayout.astro`, `src/components/seo/SEO.astro`, `src/pages/contact.astro`, and `package.json`.
* **Result:** Zero GA4 (`gtag.js` / `G-*`), Google Tag Manager (`GTM-*`), Microsoft Clarity (`clarity.ms`), or `@vercel/analytics` integrations exist today. No placeholder or unverified tracking IDs were fabricated.

---

## 2. Recommended Privacy-Safe Setup (Once Property IDs Are Provisioned)

### Google Analytics 4 (GA4)
1. Create a GA4 property for `qryptex.in` and obtain the `G-XXXXXXXXXX` Measurement ID.
2. Store it in Vercel Environment Variables as `PUBLIC_GA_MEASUREMENT_ID` (never hardcode secrets; `G-*` is a public measurement ID).
3. Load `gtag.js` cleanly once in `BaseLayout.astro` (handling Astro `ClientRouter` navigation via `astro:page-load` to avoid duplicate `page_view` hits).
4. Fire a clean custom conversion event (`generate_lead`) inside `src/pages/contact.astro` only after `POST /api/contact` succeeds (never send raw form PII such as name/email/message body to GA4!).
5. Add a custom **AI Referral** channel group in GA4 matching `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, and `claude.ai`.

### Microsoft Clarity
1. Create a Clarity project for `https://qryptex.in` and store its ID in `PUBLIC_CLARITY_PROJECT_ID`.
2. Enable Clarity **Strict Masking** (or add `data-clarity-mask="true"` on `#contact-form` inputs `#name`, `#email`, `#details` in `src/pages/contact.astro`) so visitor PII is masked before session replay capture.
3. Verify zero duplicate script injection across `astro:page-load` transitions.
