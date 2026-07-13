---
name: velixir-plasmic-integration
description: Handle Plasmic visual builder integrations, register local Next.js components to Plasmic, configure editor schemas, and manage rendering paths.
when_to_use: Use when adding new interactive UI components that need to be editable in the Plasmic Studio, modifying register properties in src/plasmic-init.ts, troubleshooting server/client loading state issues, or configuring routes synced from Plasmic.
allowed-tools: Read, Write, Edit, MultiEdit, Glob, Grep, Bash
---

# Velixir Plasmic Integration Skill

## Overview

Velixir utilizes **Plasmic** as a visual drag-and-drop builder for editors to manage page layouts, banners, grids, and landing pages. To bridge the gap between design flexibility and custom code, we build bespoke components in Next.js/React and register them to the **Plasmic Loader**, making them editable blocks in Plasmic Studio.

---

## 1. Loader Configuration

The loader is initialized in [src/plasmic-init.ts](file:///D:/Khoa%20Lee/IT/small%20project/velixir-website/src/plasmic-init.ts) using `@plasmicapp/loader-nextjs`:

* **Required Env Vars**:
  * `NEXT_PUBLIC_PLASMIC_PROJECT_ID`: Target project ID.
  * `PLASMIC_PROJECT_API_TOKEN`: Loader credentials.
* **Preview Mode**: Configured to show unpublished draft changes in development (`preview: true`), and production-ready published items in live environments.

---

## 2. Registering Custom Next.js Components

All custom React components designed for the page-builder are registered in [src/plasmic-init.ts](file:///D:/Khoa%20Lee/IT/small%20project/velixir-website/src/plasmic-init.ts).

### Standard Registration Template:

```typescript
import { PLASMIC } from "@/plasmic-init";
import MyCustomButton from "@/components/MyCustomButton";

PLASMIC.registerComponent(MyCustomButton, {
  name: "MyCustomButton",
  displayName: "Nút Độc Quyền Velixir",
  description: "Nút bấm thiết kế luxury với các hiệu ứng chuyển đổi mượt mà.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    text: {
      type: "string",
      displayName: "Chữ hiển thị",
      defaultValue: "DISCOVER",
    },
    variant: {
      type: "choice",
      displayName: "Kiểu thiết kế",
      options: ["primary", "secondary", "outline"],
      defaultValue: "primary",
    },
    linkUrl: {
      type: "string",
      displayName: "Đường dẫn liên kết",
      defaultValue: "/fragrances",
    },
  },
});
```

### Property Types Supported:
* `string`: Text input fields.
* `number`: Numeric properties (e.g. limits, counts).
* `boolean`: Toggle switch (true/false).
* `choice`: Dropdown selection (needs `options` array).
* `object`: JSON schemas or custom complex shapes.
* `slot`: A React child container area that allows nestable drag-and-drop components inside Plasmic.

---

## 3. Existing Custom Components Registry

The following customized components are configured in [src/plasmic-init.ts](file:///D:/Khoa%20Lee/IT/small%20project/velixir-website/src/plasmic-init.ts):

1. **`VelixirHeroVideo`**: Big top banner with cinematic looped video backgrounds.
2. **`VelixirProductGrid`**: Grid listing products dynamically filtered by collections.
3. **`VelixirProductCarousel`**: Horizontal swipe slideshow of selected perfumes.
4. **`VelixirCollectionBanner`**: Highlight banner for specific campaign launches.
5. **`VelixirEditorialSection`**: Dual layout with styled story images on one side and brand narratives on the other.
6. **`VelixirFounderQuote`**: Centered block displaying quotes from the founder.
7. **`VelixirLendoLabPreview`**: Displays card excerpts from the scent laboratory journal.
8. **`VelixirCTABanner`**: Call-to-action bar linking to Shopee or TikTok Shop.
9. **`VelixirBenefitsRow`**: Premium service benefit line icons (original guarantee, gift packaging, etc.).

---

## 4. Troubleshooting & Best Practices

### Hydration and SSR Conflicts
* If you register a component that relies heavily on browser APIs (like `window` size or dynamic user agents) or React state hooks, it might fail or trigger Next.js hydration errors when loaded via Plasmic Server Component loader.
* **Fix**: Ensure the underlying component handles client-side loading gracefully (e.g., using a `mounted` state inside `useEffect` before rendering client-only UI, or marking the component with `'use client'`).

### Fallbacks & Default Values
* Always supply logical `defaultValue` keys in the prop configurations. If a property is left blank by an editor in Plasmic Studio, it will pass `undefined` or the default value to your component. Verify your React code doesn't crash on `undefined` props.

### Styled Components in Plasmic
* If using `styled-components` within registered components, ensure the server-side style sheet registry is wrapped correctly in `layout.tsx` so styled-component classes compile correctly on both Server and Client routes.
