---
name: velixir-luxury-frontend
description: Project-specific frontend skill for rebuilding Velixir as a luxury perfume showroom using Next.js App Router, TypeScript, and Tailwind CSS. Use for homepage, fragrance listing, product detail pages, brand storytelling, styling, accessibility, SEO, and marketplace CTA implementation.
when_to_use: Use when working on the Velixir perfume website, luxury fragrance UI, By Kilian-inspired structure, Next.js/Tailwind frontend components, product catalog pages, Shopee/TikTok Shop external links, or design-system decisions for this project.
allowed-tools: Read, Write, Edit, MultiEdit, Glob, Grep, Bash
---

# Velixir Luxury Frontend Skill

## Core Mission

Build Velixir as a custom-coded luxury perfume brand showroom and product catalog.

The website is **not** a full ecommerce checkout site. It should build trust, showcase products beautifully, tell the brand story, and send users to external Shopee/TikTok Shop links for purchase.

## Reference Rules

Reference site: `https://www.bykilian.com/`

Use the reference only for structure and luxury design inspiration:

- Announcement bar
- Transparent luxury header
- Fullscreen hero media
- Editorial product grid
- Campaign image sections
- Benefits/service icon row
- Dark premium footer

Do **not** copy exact By Kilian assets, code, text, layout one-to-one, product names, icons, videos, imagery, or copyrighted content.

## Brand Identity

Velixir should feel:

- Mythological
- Elegant
- Mysterious
- Refined
- Cinematic
- Sensual
- Premium
- Editorial
- Modern luxury

Core copy lines:

- `VELIXIR PARFUMS`
- `Redefining Luxury`
- `Myths reborn through scent.`
- `Inspired by Legends, Made for Icons`
- `Crafted to Perfection`

## Tech Stack

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Server Components by default
- Client Components only when interaction is required
- `next/image` for meaningful static images
- `next/font` for fonts when possible
- SEO metadata in pages/layouts

## Required Pages

Create or maintain:

```txt
/
 /fragrances
 /products/[slug]
 /story
 /contact
```

## Required Project Structure

```txt
src/
  app/
    page.tsx
    fragrances/page.tsx
    products/[slug]/page.tsx
    story/page.tsx
    contact/page.tsx
  components/
    AnnouncementBar.tsx
    Header.tsx
    HeroVideo.tsx
    ProductGrid.tsx
    ProductCard.tsx
    EditorialSection.tsx
    BenefitsSection.tsx
    Footer.tsx
    ProductDetail.tsx
    Button.tsx
  data/
    products.ts
public/
  videos/hero.mp4
  images/product-demeter.png
  images/product-athena.png
  images/product-icarus.png
  images/product-orion.png
  images/story.jpg
  images/campaign.jpg
```

## Visual System

### Colors

```txt
Primary Black: #050505
Soft Black: #111111
Ivory: #F8F5EF
Warm Beige: #D8C3A5
Champagne Gold: #C9A45C
Bronze: #8A5A32
Muted Gray: #8A8A8A
```

Usage:

- Black for hero overlays, footer, dramatic sections.
- Ivory/white for product discovery and readable sections.
- Champagne gold only as a subtle accent.
- Avoid bright colors, neon gradients, generic SaaS UI, heavy shadows, and crowded ecommerce badges.

### Typography

Recommended:

- Headings: Cormorant Garamond or Playfair Display
- Body/nav/buttons: Inter

Rules:

- Navigation and buttons should be uppercase.
- Use wide letter spacing for luxury feel.
- Product names should be uppercase.
- Body copy should remain readable and minimal.

## Homepage Sections

Implement in this order:

1. Announcement bar
2. Transparent luxury header
3. Fullscreen hero video
4. Featured collection product grid
5. Editorial brand story section
6. Campaign image section
7. Benefits/service icons section
8. Catalogue/social section
9. Dark luxury footer

## Announcement Bar

Text:

```txt
DISCOVER VELIXIR — MYTHS REBORN THROUGH SCENT
```

Style:

- Black background
- White text
- Centered
- Small uppercase
- Letter spacing

## Header

Menu:

- Home
- Fragrances
- Story
- Catalogue
- Contact

Right actions:

- Shopee
- TikTok Shop

Behavior:

- Transparent over hero.
- On scroll, transition to solid black or ivory.
- Mobile menu should be fullscreen drawer or elegant slide-in drawer.
- Keep it minimal and premium.

## Hero Video

Use:

```txt
/videos/hero.mp4
```

Hero requirements:

- Full viewport height
- Background video
- Dark overlay 35–55%
- Centered text
- Cinematic luxury feel

Copy:

```txt
VELIXIR PARFUMS
Redefining Luxury
Myths reborn through scent.
```

Buttons:

```txt
DISCOVER THE COLLECTION
SHOP ON SHOPEE
```

Video attributes:

- `autoPlay`
- `muted`
- `loop`
- `playsInline`
- Decorative video should not be the only source of meaningful content.

## Product Collection

Title:

```txt
EVERY MYTH HAS ITS SCENT
```

Subtitle:

```txt
Discover fragrances shaped by legends, crafted for modern icons.
```

Show products:

- Velixir Demeter
- Velixir Athena
- Velixir Icarus
- Velixir Orion

Card content:

- Product image
- Product name
- Notes
- Price: `From 790.000₫`
- View details
- Shop on Shopee
- Shop on TikTok

Card style:

- Ivory/white background
- Spacious
- No heavy borders
- Product image zoom on hover
- Subtle card lift
- Center-aligned premium presentation

## Product Detail Page

Route:

```txt
/products/[slug]
```

Desktop layout:

- Left: product image/gallery
- Right: product information

Mobile layout:

- Single column
- Product image first
- CTAs easy to tap

Content:

- Product name
- Subtitle
- Price
- Poetic description
- Notes
- Top notes
- Heart notes
- Base notes
- Mood/occasion
- Size
- Shopee CTA
- TikTok Shop CTA

Do not include:

- Add to cart
- Cart drawer
- Checkout
- Quantity selector
- Internal payment
- Login/account flow

## Product Data Contract

Use `src/data/products.ts`.

```ts
export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  price: string;
  notes: string[];
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string;
  mood: string;
  size: string;
  image: string;
  gallery: string[];
  shopeeUrl: string;
  tiktokUrl: string;
};
```

Rules:

- Product pages and grids must use data mapping.
- Do not hardcode repeated product cards.
- Marketplace links come from data.

## Marketplace Links

All Shopee/TikTok links must:

- Open in a new tab
- Use `target="_blank"`
- Use `rel="noopener noreferrer"`
- Have clear `aria-label`

Example:

```tsx
<a
  href={product.shopeeUrl}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={`Shop ${product.name} on Shopee`}
>
  SHOP ON SHOPEE
</a>
```

## Brand Story Copy

```txt
INSPIRED BY LEGENDS, MADE FOR ICONS

Velixir transforms ancient myths into modern scent rituals. Each fragrance is created as a symbol — a presence, a memory, an aura.
```

CTA:

```txt
DISCOVER OUR STORY
```

## Campaign Section Copy

```txt
CRAFTED TO PERFECTION

An invitation to discover elegance through scent.
```

## Benefits Section

Use 4 simple luxury line-icon items:

1. Authentic Velixir Fragrances
2. Available on Shopee & TikTok Shop
3. Gift-ready Presentation
4. Discover Your Signature Scent

## Footer

Dark premium footer.

Copy:

```txt
VELIXIR
Myths reborn through scent.
```

Columns:

- Brand: Our Story, Fragrances, Catalogue, Contact
- Shop: Shopee, TikTok Shop
- Contact: Email, Phone, Address
- Social: Instagram, TikTok, Facebook

## Accessibility Rules

- Use semantic HTML.
- Add meaningful alt text to meaningful images.
- Decorative images/videos should be hidden appropriately.
- Maintain contrast.
- Buttons/links must have visible text.
- Mobile drawer must be keyboard accessible.
- Marketplace links need clear aria-labels.

## SEO Rules

Homepage:

```txt
Title: Velixir Parfums | Redefining Luxury
Description: Discover Velixir fragrances inspired by legends and crafted for modern icons.
```

Fragrances:

```txt
Title: Fragrances | Velixir Parfums
Description: Explore Velixir Eau De Parfum collections inspired by mythology and modern elegance.
```

Product page metadata should be dynamic:

```txt
Title: [Product Name] | Velixir Parfums
Description: Discover [Product Name], a Velixir Eau De Parfum inspired by mythology and crafted for modern icons.
```

## Quality Checklist Before Finishing

Run these checks:

```bash
npm run lint
npm run build
node .agents/scripts/velixir_audit.mjs
```

On Windows PowerShell:

```powershell
.\.agents\scripts\velixir_preflight.ps1 -RunBuild
```

Must pass:

- No cart/checkout/add-to-cart UI.
- All product cards are data-driven.
- External marketplace links open in new tab.
- Required routes exist.
- Required components exist.
- Hero references `/videos/hero.mp4`.
- Product data contains Demeter, Athena, Icarus, Orion.
- Mobile layout is considered.
- Build succeeds.
