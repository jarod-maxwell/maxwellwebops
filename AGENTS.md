# AGENTS.md — Maxwell Web Ops

## Project Overview
- **Business Name:** Maxwell Web Ops
- **Operator:** Jarod Maxwell
- **Location:** Fort Wayne, Indiana (serving Fort Wayne & Northeast Indiana)
- **Operating Hours:** Monday – Friday, 9:00 AM – 5:00 PM EST
- **Production URL:** `https://maxwellwebops.com`
- **Repository:** `github.com/jarod-maxwell/maxwellwebops` (branch: `main`)

## Architecture & Infrastructure
- **Framework:** Astro v7 (Static Site Generation / SSG — `output: 'static'`, no SSR adapters)
- **Runtime & Package Manager:** Node `>=22.23.4`, `npm`
- **Hosting & CI/CD:** Cloudflare Workers Builds / Pages (`npm run build` -> `dist/`, `npx wrangler deploy`), auto-deploying on push to `main`
- **Registrar & DNS:** Registered at Namecheap; nameservers delegated to Cloudflare
- **Canonical Routing:**
  - `https://maxwellwebops.com` serves the primary site via Cloudflare custom domain
  - `www.maxwellwebops.com` has a proxied `A` record (`192.0.2.1`) with a Cloudflare 301 Redirect Rule (`concat("https://maxwellwebops.com", http.request.uri.path)`)
- **Email & Authentication:**
  - Google Workspace Business Standard (`jarod@maxwellwebops.com`)
  - MX routed to `smtp.google.com`; SPF (`v=spf1 include:_spf.google.com ~all`), 2048-bit DKIM (`google._domainkey`), and DMARC (`v=DMARC1; p=none; rua=mailto:jarod@maxwellwebops.com`) configured and passing
- **Lead Intake & Scheduling:**
  - Web3Forms HTML endpoint in `src/pages/contact.astro` (honeypot field `botcheck`, redirecting to `/thanks`)
  - Cal.com inline booking widget (`jarod-maxwell/20-min`) embedded on `contact.astro` and `thanks.astro`
- **Analytics & Search:**
  - Cloudflare Web Analytics (cookie-free edge beacon; do NOT add Google Analytics / `gtag.js`)
  - Google Search Console verified via domain DNS; XML sitemap generated automatically via `@astrojs/sitemap` (`/sitemap-index.xml`, excluding `/thanks/`) and referenced in `public/robots.txt`

## Commands & Verification
- `npm run dev` — Start local dev server (`localhost:4321`)
- `npm run build` — Build production static site to `dist/` (run before finishing structural, content, or CSS changes to verify zero build errors)
- `npm run preview` — Preview production build locally
- `npx astro sync && npx astro check` — Sync Content Layer types and run Astro/TypeScript diagnostics

## Codebase Conventions
- **Zero-Framework Rule:** Semantic HTML5 and vanilla CSS only. Do NOT introduce Tailwind CSS, Bootstrap, Sass, or client-side JS frameworks (React/Vue/Svelte) unless explicitly requested.
- **Global vs. Scoped CSS:**
  - `src/styles/global.css` owns CSS custom properties (`--color-*`, `--font-*`, `--max-width`, `--radius`), resets, `@view-transition` cross-document fade rules, and shared layout/UI primitives: `.container`, `.section`, `.section-alt`, `.section-header`, `.page-header`, `.eyebrow`, `.page-lead`, `.cta-box`, `.btn`, `.btn-primary`, and `.btn-secondary`.
  - Reuse those global classes on new pages. Keep route-specific grids and component rules in scoped `<style>` blocks inside each `.astro` file.
- **Third-Party Embeds & Mobile Containment:**
  - Load external widget scripts (such as Cal.com) with `<script is:inline>` so Astro does not bundle or defer them unexpectedly.
  - Any CSS Grid item or card wrapping an `<iframe>` must include `min-width: 0; overflow: hidden;` along with `.cal-embed-wrap :global(iframe) { width: 100% !important; max-width: 100% !important; min-width: 0 !important; }` to prevent horizontal viewport overflow on iOS Safari.
- **SEO, Schema & Sitemap (`BaseLayout.astro` & `astro.config.mjs`):**
  - Every page wraps `<main>` in `<BaseLayout title="..." description="..." ogImage="...">`, which injects canonical URLs, Open Graph/Twitter card tags (defaulting to `/og-default.png`), and `ProfessionalService` JSON-LD schema (including `openingHoursSpecification`).
  - Pass `noindex={true}` on post-submission or utility routes (e.g., `thanks.astro`) and exclude them in `astro.config.mjs`'s `sitemap({ filter })` configuration.
- **Images & Assets:**
  - Store local photos (such as the founder portrait) in `src/assets/` and render with Astro's built-in `<Image />` component (`astro:assets`).
  - Store static root assets (`favicon.svg`, `og-default.png`, `robots.txt`) and blog post diagrams in `public/`.
- **Directory Structure:**
  - `astro.config.mjs` — Astro config with `site: 'https://maxwellwebops.com'` and `@astrojs/sitemap` integration
  - `src/content.config.ts` — Content Layer schema (`blog` collection using `z` from `astro/zod`, with `Web Hosting & DNS`, `Google Workspace`, `Local Visibility`, and `Data Hygiene` categories)
  - `src/content/blog/` — Markdown blog posts (`draft: true` excluded from production builds)
  - `src/layouts/BaseLayout.astro` — Global HTML shell, `<head>` metadata, JSON-LD `ProfessionalService` schema, sticky `<Navbar />` and `<Footer />`
  - `src/layouts/BlogPostLayout.astro` — Article wrapper with `BlogPosting` JSON-LD schema and `.prose` typography
  - `src/components/` — Reusable UI modules (`Navbar.astro`, `Footer.astro`, `ServiceCard.astro`)
  - `src/pages/` — `index.astro`, `services.astro`, `about.astro`, `contact.astro`, `thanks.astro`
  - `src/pages/blog/` — `index.astro` (`/blog` listing) and `[...slug].astro` (individual article pages)
  - `src/assets/` — Build-optimized local images
  - `public/` — Static assets served at root (`favicon.svg`, `og-default.png`, `robots.txt`)
- **Layout Breakpoints:**
  - 4-card service grid uses a 2×2 layout (`repeat(2, minmax(0, 1fr))`), collapsing to 1 column at `max-width: 44rem`
  - 3-column principles/standards grids use `repeat(3, minmax(0, 1fr))`, collapsing to 1 column at `max-width: 48rem` / `52rem`

## Tone, Copy & Security Guidelines
- **Voice:** Plain-English, practical, non-jargon communication aimed at Fort Wayne & Northeast Indiana small business owners.
- **Core Themes:** Emphasize client ownership of domains/accounts, clean data/DNS hygiene, predictable fixed-scope pricing, and zero agency bloat or unnecessary recurring SaaS lock-in.
- **Prohibited References:** Never reference `jaymax.co` or `jaymaxco` in commits, comments, or copy.
- **Secrets:** Never commit private API keys or credentials. Only public client-side identifiers (such as the Web3Forms public access key) belong in source files.