---
name: velixir-quality-audit
description: Validate Velixir project completeness, ensure strict alignment with luxury showroom guardrails, check compliance against forbidden ecommerce patterns, and run validation/preflight scripts.
when_to_use: Use before committing code, before completing a task, after adding new features, or when running the audit/preflight checks to verify there are no lint or build errors.
allowed-tools: Read, Write, Edit, MultiEdit, Glob, Grep, Bash
---

# Velixir Quality Audit Skill

## Overview

To preserve the brand's luxurious feel and ensure code compliance, Velixir has automated auditing tools. This skill describes how to run validation checks, identify forbidden patterns, and solve common compilation issues.

---

## 1. Audit and Validation Scripts

Always validate changes using these commands:

### A. JavaScript Audit Tool
Runs a deep file scan on routing structure, required image placeholders, brand copywriting, and checkouts.
* **Run command**: `node .agents/scripts/velixir_audit.mjs`

### B. PowerShell Preflight Tool (Windows)
Executes compile-time checks, linters, and custom code analyzers to ensure the repository remains in a buildable state.
* **Run command**: `.\.agents\scripts\velixir_preflight.ps1 -RunBuild`

---

## 2. Dealing with Forbidden Patterns

The audit tool scans all `.ts`, `.tsx`, `.js`, `.jsx`, `.md`, and `.css` files under `src/` to ensure no traditional e-commerce flows are accidentally introduced.

### Forbidden Regular Expression Patterns:
* `/\badd\s*to\s*cart\b/i`
* `/\bcart\b/i`
* `/\bcheckout\b/i`
* `/\bquantity\b/i`
* `/\bpayment\b/i`

### How to resolve warning triggers:
* If a component has an interactive shop link, name it `Shop on Shopee` or `Buy on TikTok Shop`. **Do not** write "Add to cart" or "Checkout".
* If showing sizes, label the options directly (e.g., `50ml`, `100ml`) rather than referencing "Quantity".
* Instead of custom inputs for purchasing, use simple anchor redirects linking to official external storefront pages.

---

## 3. Pre-Commit Verification Checklist

Before completing any task, check off the following requirements:

- [ ] **No compilation failures**: `npm run build` exits with code `0`.
- [ ] **Lint errors resolved**: `npm run lint` passes without errors.
- [ ] **No shopping cart UI**: No icons representing shopping carts, checkout carts, or order quantity incrementors.
- [ ] **Marketplace links**: Check that all dynamic marketplace links open in a new window with correct safety attributes:
  ```html
  target="_blank" rel="noopener noreferrer"
  ```
- [ ] **Accessibility & Aria Labels**: All image tags use semantic alt tags. Interactive buttons/anchors include specific descriptive `aria-label` elements.
