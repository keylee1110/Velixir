#!/usr/bin/env node

import fs from "fs";
import path from "path";

const root = process.cwd();

const requiredFiles = [
  "design.md",
  "src/app/page.tsx",
  "src/app/fragrances/page.tsx",
  "src/app/products/[slug]/page.tsx",
  "src/app/story/page.tsx",
  "src/app/contact/page.tsx",
  "src/data/products.ts",
  "src/components/AnnouncementBar.tsx",
  "src/components/Header.tsx",
  "src/components/HeroVideo.tsx",
  "src/components/ProductGrid.tsx",
  "src/components/ProductCard.tsx",
  "src/components/EditorialSection.tsx",
  "src/components/BenefitsSection.tsx",
  "src/components/Footer.tsx",
  "src/components/ProductDetail.tsx",
  "src/components/Button.tsx",
];

const requiredAssets = [
  "public/videos/hero.mp4",
  "public/images/product-demeter.png",
  "public/images/product-athena.png",
  "public/images/product-icarus.png",
  "public/images/product-orion.png",
  "public/images/story.jpg",
  "public/images/campaign.jpg",
];

const forbiddenPatterns = [
  /\badd\s*to\s*cart\b/i,
  /\bcart\b/i,
  /\bcheckout\b/i,
  /\bquantity\b/i,
  /\bpayment\b/i,
];

let errors = 0;
let warnings = 0;

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

function read(rel) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) return "";
  return fs.readFileSync(full, "utf8");
}

function logPass(msg) {
  console.log(`PASS ${msg}`);
}

function logWarn(msg) {
  warnings++;
  console.warn(`WARN ${msg}`);
}

function logFail(msg) {
  errors++;
  console.error(`FAIL ${msg}`);
}

function walk(dir, out = []) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return out;
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name).replaceAll("\\", "/");
    if (entry.isDirectory()) {
      if (!["node_modules", ".next", ".git"].includes(entry.name)) walk(rel, out);
    } else if (/\.(tsx|ts|jsx|js|md|css)$/.test(entry.name)) {
      out.push(rel);
    }
  }
  return out;
}

console.log("\n== Velixir Project Audit ==\n");

console.log("Required files:");
for (const file of requiredFiles) {
  if (exists(file)) logPass(file);
  else logFail(`Missing ${file}`);
}

console.log("\nAssets:");
for (const asset of requiredAssets) {
  if (exists(asset)) logPass(asset);
  else logWarn(`Missing placeholder asset ${asset}`);
}

const allSourceFiles = walk("src");
const combined = allSourceFiles.map((f) => `\n/* ${f} */\n${read(f)}`).join("\n");

console.log("\nBrand and content checks:");

if (/VELIXIR PARFUMS/i.test(combined)) logPass("Hero/brand copy includes VELIXIR PARFUMS");
else logWarn("Could not find VELIXIR PARFUMS in source");

if (/EVERY MYTH HAS ITS SCENT/i.test(combined)) logPass("Collection title found");
else logWarn("Could not find EVERY MYTH HAS ITS SCENT");

if (/\/videos\/hero\.mp4/.test(combined)) logPass("Hero video path referenced");
else logWarn("Could not find /videos/hero.mp4 reference");

const products = read("src/data/products.ts");

for (const slug of ["demeter", "athena", "icarus", "orion"]) {
  if (new RegExp(slug, "i").test(products)) logPass(`Product data includes ${slug}`);
  else logFail(`Product data missing ${slug}`);
}

for (const field of [
  "slug",
  "name",
  "subtitle",
  "price",
  "notes",
  "topNotes",
  "heartNotes",
  "baseNotes",
  "description",
  "mood",
  "size",
  "image",
  "gallery",
  "shopeeUrl",
  "tiktokUrl",
]) {
  if (new RegExp(`\\b${field}\\b`).test(products)) logPass(`Product field found: ${field}`);
  else logWarn(`Product field not found: ${field}`);
}

console.log("\nMarketplace link checks:");

if (/target=["']_blank["']/.test(combined)) logPass('External links use target="_blank"');
else logWarn('Could not find target="_blank"');

if (/rel=["'][^"']*noopener[^"']*noreferrer[^"']*["']/.test(combined)) logPass("External links use noopener noreferrer");
else logWarn("Could not find rel=\"noopener noreferrer\"");

if (/aria-label/.test(combined)) logPass("aria-label found");
else logWarn("No aria-label found");

console.log("\nForbidden ecommerce flow checks:");

for (const pattern of forbiddenPatterns) {
  const matches = [];
  for (const file of allSourceFiles) {
    const text = read(file);
    if (pattern.test(text)) matches.push(file);
  }
  if (matches.length) {
    logWarn(`Potential forbidden ecommerce term ${pattern} found in: ${matches.join(", ")}`);
  } else {
    logPass(`No ${pattern} matches`);
  }
}

console.log("\nNext/Image checks:");

if (/from\s+["']next\/image["']/.test(combined)) logPass("next/image is used");
else logWarn("next/image not found; use it for product/editorial images when possible");

console.log("\nSummary:");
console.log(`Errors: ${errors}`);
console.log(`Warnings: ${warnings}`);

if (errors > 0) {
  process.exit(1);
}
