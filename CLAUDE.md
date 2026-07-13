# Velixir Luxury Perfume Website - Claude Guidelines

This guide outlines common development commands, the project stack, design guidelines, scoping guardrails, and code style standards for working on Velixir.

## Development & Verification Commands

### Development
* **Start Dev Server**: `npm run dev` (Runs Next.js local server at `http://localhost:3000`)
* **Build Project**: `npm run build` (Compiles the Next.js application for production)
* **Start Production Server**: `npm run start` (Runs the compiled production server)
* **Lint Code**: `npm run lint` (Runs ESLint check)

### Verification & Audits
Before finalizing features, run:
* **Project Linter & Build Check**: `npm run lint && npm run build`
* **Custom Audit Script**: `node .agents/scripts/velixir_audit.mjs`
* **PowerShell Preflight Script** (on Windows): `.\.agents\scripts\velixir_preflight.ps1 -RunBuild`

---

## Scope Guardrails

### ❌ DO NOT BUILD (Out of Scope)
* **No Cart / Checkout**: Do not implement a shopping cart, add-to-cart state, or checkout flow.
* **No Quantity Selector**: Do not add quantity counters on product or fragrance lists.
* **No Payment**: Do not integrate payment gateways (Stripe, Paypal, etc.).
* **No User Accounts**: Do not build login, signup, user dashboard, or profile management flows.

###  DO BUILD (In Scope)
* **Luxury Showroom Pages**: Product grid, search, filters, dynamic product detail pages.
* **Redirection CTAs**: Use external buttons/links redirecting to official marketplaces (**Shopee** and **TikTok Shop**).
* **Brand Storytelling**: Story page, fragrance notes/accords details, elegant aesthetics.
* **SEO & Responsiveness**: Fully responsive designs (mobile to large desktop) and dynamic meta tags per page.

---

## Tech Stack & Architecture
* **Framework**: Next.js (App Router, Strict TypeScript)
* **Styling**: Tailwind CSS v4 (with `@tailwindcss/postcss`) and `styled-components`
* **CMS / Visual Builder**: 
  * **Sanity CMS**: Client integration located in `src/sanity/`. Used for dynamic product information, notes, and media.
  * **Plasmic**: Visual builder integration configured in `src/plasmic-init.ts` and `src/app/plasmic-host/`.
* **Database / Backend**: External APIs + Next.js Server Actions and API routes (located in `src/app/api/`).

---

## Design System & Aesthetics (Luxury Brand)
To maintain the premium, luxury feel of Velixir, ensure all UI components adhere to:
* **Color Palette**:
  * Primary Black: `var(--color-primary-black)` (`#050505`) - Dominant dark theme background.
  * Soft Black: `var(--color-soft-black)` (`#111111`) - Cards, headers, elements requiring separation.
  * Ivory: `var(--color-ivory)` (`#F8F5EF`) - Main typography, light accents.
  * Champagne Gold: `var(--color-champagne-gold)` (`#C9A45C`) - Primary accents, borders, CTA highlights.
  * Bronze: `var(--color-bronze)` (`#8A5A32`) - Secondary accents.
  * Muted Gray: `var(--color-muted-gray)` (`#8A8A8A`) - Secondary text.
* **Typography**:
  * Headings: Cormorant Serif (`var(--font-serif)` / `var(--font-cormorant)`) with `.font-luxury-heading` (light letter-spacing).
  * Body: Inter Sans (`var(--font-sans)` / `var(--font-inter)`).
* **Interactions**:
  * Links: Use `.link-underline` for smooth hover transitions.
  * Buttons/Inputs: Add explicit, elegant `:focus-visible` outlines matching `--velixir-gold`.
  * Animations: Use `.animate-fade-in` and `.animate-scroll-line` for luxury animations. Respect `prefers-reduced-motion`.

---

## Code Guidelines & Best Practices

### Next.js & React
* **Client vs. Server Components**: By default, components in `src/app` are Server Components. Explicitly add `'use client'` at the very top of files that require React hooks (`useState`, `useEffect`, context) or browser APIs.
* **Suspense Wrapper**: Wrap pages/components using search parameters (`useSearchParams()`) in a `<Suspense>` boundary to prevent build-time failures.
* **Image Optimization**: Always use Next.js `<Image />` (`next/image`) for optimized images. Permitted hosts are configured in `next.config.ts` (`cdn.sanity.io` and `img.plasmic.app`). Make sure to provide descriptive `alt` tags and proper sizing (e.g. `width`/`height` or `fill` with `sizes`).

### TypeScript & Linting
* **Strict Types**: Avoid the `any` keyword. Define explicit interfaces or types for all component props, API payloads, and state objects.
* **Imports**: Use relative imports or absolute aliases defined in `tsconfig.json`.
* **Comments**: Preserve all existing comments and docstrings. Document non-obvious helper logic and data mappings.
