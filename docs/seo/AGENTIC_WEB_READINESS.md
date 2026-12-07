# Agentic Web Readiness — Qryptex (`Qryptex-V2`)

**Assessment Date:** 2026-12-07

---

## 1. Static Render & Client-Side Accessibility

* **Zero JS Content Gate:** All core navigation, headings, service descriptions, deliverables, FAQs, contact details, and JSON-LD are rendered directly into static HTML at build time (`dist/client/*/index.html`). Non-JS HTTP clients and AI fetchers read 100% of page content without executing JavaScript.
* **Lighthouse Agentic Browsing Score:** Measured **100/100** across tested baseline routes (`/`, `/services/cybersecurity`, `/events`).

---

## 2. Semantic HTML & Interaction Surface

* **Landmarks & Skip Link:** `<header>`, `<nav aria-label="Main Navigation">`, `<main id="main-content">`, `<footer>`, and a keyboard-accessible `"Skip to main content"` link are present on every page.
* **Headings Fixed:** Resolved `<h3>` before `<h1>` in `Navbar.astro` mobile drawer, added missing `<h1>` on `/events`, and fixed heading hierarchy skips in `terms.astro` and `Footer.astro`.
* **Interactive FAQ Disclosure:** `src/sections/home/FAQ.astro` uses native `<details>` / `<summary>` HTML elements, making every question and answer directly accessible in the DOM without requiring JS click handlers to inject text.
* **Contact Form (`src/pages/contact.astro`):**
  * All required fields (`#name`, `#email`, `#details`) use explicit `<label for="...">` associations, standard `type` attributes (`text`, `email`), and `required` validation.
  * Includes a hidden honeypot input (`name="website"`, `tabindex="-1"`, `autocomplete="off"`). *Agentic note:* `class="hidden"` (`display: none`) prevents automated keyboard/screen-reader agents from accidentally filling the honeypot, though very naive DOM-scraping bots might still populate it if they ignore CSS visibility.
  * Machine-readable contact details (`mailto:contact@qryptex.in`, `tel:+917598576406`) are exposed via semantic `<address>`, anchor tags, `/.well-known/security.txt`, `/llms.txt`, and JSON-LD `ContactPoint`.

---

## 3. Remaining Non-Blocking Agentic Observations

* **Navbar Brand `aria-label` (`label-content-name-mismatch`):** `Navbar.astro` line 18 sets `aria-label="Qryptex Home"` while the visible link text contains `"Qryptex Security First."`. Flagged by Lighthouse Accessibility; left untouched under UI preservation rules or safe for minor `aria-label` alignment later.
* **WebMCP:** Not added because Qryptex is an informational B2B marketing/contact site with no complex client-side application workflows requiring WebMCP tool exposure.
