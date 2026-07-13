---
name: velixir-build
description: Workflow for implementing the Velixir luxury perfume frontend from design.md using Next.js, TypeScript, and Tailwind CSS.
---

# Velixir Build Workflow

Use this workflow when the user asks to build, enhance, audit, or refactor the Velixir website.

## 1. Read Context

Read these first:

1. `design.md`
2. `.agents/skills/velixir-luxury-frontend/SKILL.md`
3. `src/data/products.ts` if it exists
4. Existing `src/app` and `src/components`

## 2. Plan

Create a short implementation checklist:

- Pages needed
- Components needed
- Data needed
- Assets missing
- Styling tasks
- Validation commands

## 3. Build Order

Implement in this order:

1. Global styles/fonts/colors
2. Product data
3. Reusable Button
4. Header and Footer
5. HeroVideo
6. ProductCard and ProductGrid
7. Homepage
8. Fragrances page
9. Product detail page
10. Story page
11. Contact page
12. Responsive polish
13. Accessibility and SEO metadata

## 4. Guardrails

Do not build:

- Cart
- Checkout
- Quantity selector
- Payment
- Account/login flow

Do build:

- Product detail pages
- External Shopee and TikTok Shop CTAs
- Luxury brand storytelling
- Responsive layout
- SEO metadata

## 5. Verify

Run:

```bash
npm run lint
npm run build
node .agents/scripts/velixir_audit.mjs
```

On Windows PowerShell:

```powershell
.\.agents\scripts\velixir_preflight.ps1 -RunBuild
```

## 6. Report

End with:

- Files changed
- What was implemented
- Any missing assets
- Validation results
- Next recommended step
