"use client";

import React, { type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePlasmicCanvasContext } from "@plasmicapp/loader-nextjs";
import HeroVideo from "@/components/HeroVideo";
import ProductGrid from "@/components/ProductGrid";
import EditorialSection from "@/components/EditorialSection";
import BenefitsSection from "@/components/BenefitsSection";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

import { urlFor } from "@/sanity/lib/image";
import { usePlasmicContent } from "./PlasmicContentContext";
import { resolveSlug, type Product } from "@/lib/types";
import type { SanityImageSource } from "@sanity/image-url";

type PlasmicStyleProps = {
  className?: string;
  style?: CSSProperties;
};

type SectionSpacing = "compact" | "normal" | "spacious";

/** Image props coming from Plasmic are URLs; Sanity image objects also supported. */
type PlasmicImageValue = string | SanityImageSource;

function resolveImageUrl(image: PlasmicImageValue | undefined, fallback: string): string {
  if (!image) return fallback;
  if (typeof image === "string") return image;
  try {
    return urlFor(image).url();
  } catch (e) {
    console.warn("Failed to resolve image:", e);
    return fallback;
  }
}

const DEFAULT_HERO_VIDEO = "/videos/hero.mp4";

function getSectionPadding(spacing: SectionSpacing = "normal") {
  switch (spacing) {
    case "compact":
      return "py-16 md:py-20";
    case "spacious":
      return "py-24 md:py-32";
    default:
      return "py-20 md:py-28";
  }
}

function clampItems(value: unknown, fallback: number, max: number) {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return Math.min(Math.floor(parsed), max);
}

function normalizeSlug(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function resolveProducts(products: Product[], collectionSlug?: string) {
  const slug = normalizeSlug(collectionSlug);
  return slug ? products.filter((product) => product.collectionSlug === slug) : products;
}

interface VelixirHeroVideoProps extends PlasmicStyleProps {
  title?: string;
  subtitle?: string;
  video?: string;
  posterImage?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
}

// 1. VelixirHeroVideo
export function VelixirHeroVideo({
  title = "Redefining Luxury",
  subtitle = "VELIXIR PARFUMS",
  video = DEFAULT_HERO_VIDEO,
  posterImage,
  primaryCtaText = "Discover Collection",
  primaryCtaUrl = "/fragrances",
  secondaryCtaText = "Shop on Shopee",
  secondaryCtaUrl = "https://shopee.vn/",
  className,
  style,
}: VelixirHeroVideoProps) {
  return (
    <HeroVideo
      heroTitle={title}
      heroSubtitle={subtitle}
      heroVideo={video}
      heroPoster={posterImage}
      heroPrimaryCTA={{ text: primaryCtaText, link: primaryCtaUrl }}
      heroSecondaryCTA={{ text: secondaryCtaText, link: secondaryCtaUrl }}
      className={className}
      style={style}
    />
  );
}

interface VelixirProductSectionProps extends PlasmicStyleProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  collectionSlug?: string;
  maxItems?: number;
  spacing?: SectionSpacing;
  showHeader?: boolean;
}

// 2. VelixirProductGrid
export function VelixirProductGrid({
  title = "EVERY MYTH HAS ITS SCENT",
  subtitle = "Discover fragrances shaped by legends, crafted for modern icons.",
  eyebrow = "The Collection",
  collectionSlug,
  maxItems = 8,
  spacing = "spacious",
  showHeader = true,
  className = "",
  style,
}: VelixirProductSectionProps) {
  const content = usePlasmicContent();
  const products = resolveProducts(content.products, collectionSlug).slice(0, clampItems(maxItems, 8, 24));
  const inPlasmicCanvas = !!usePlasmicCanvasContext();

  return (
    <section
      className={`${getSectionPadding(spacing)} bg-primary-black px-5 sm:px-6 md:px-12 border-b border-muted-gray/10 w-full text-ivory overflow-hidden ${className}`}
      style={style}
    >
      <div className="max-w-7xl mx-auto">
        {showHeader && (
          <ScrollReveal direction="up" distance={30} className="text-center mb-12 md:mb-16">
            {eyebrow && (
              <span className="font-sans text-[0.65rem] tracking-[0.3em] text-champagne-gold mb-3 uppercase font-semibold block">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif text-3xl md:text-5xl font-light tracking-[0.1em] text-ivory mb-4 uppercase break-words">
              {title}
            </h2>
            {subtitle && (
              <p className="font-sans text-xs md:text-sm text-muted-gray tracking-widest font-light max-w-xl mx-auto leading-relaxed">
                {subtitle}
              </p>
            )}
          </ScrollReveal>
        )}
        {products.length === 0 ? (
          <div className="text-center py-12 text-muted-gray font-sans text-xs uppercase tracking-widest border border-dashed border-muted-gray/20 rounded-lg p-6">
            {inPlasmicCanvas 
              ? `No products found for collection "${collectionSlug || "all"}". Add products in Sanity with collection "${collectionSlug || ""}" or leave blank to show all.`
              : "No fragrances available in this collection."}
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </section>
  );
}

// 3. VelixirProductCarousel
export function VelixirProductCarousel({
  title = "EXPLORE THE FRAGRANCES",
  subtitle = "Swipe to discover scent stories",
  eyebrow = "Featured",
  collectionSlug,
  maxItems = 8,
  spacing = "normal",
  showHeader = true,
  className = "",
  style,
}: VelixirProductSectionProps) {
  const content = usePlasmicContent();
  const products = resolveProducts(content.products, collectionSlug).slice(0, clampItems(maxItems, 8, 24));
  const inPlasmicCanvas = !!usePlasmicCanvasContext();

  return (
    <section
      className={`${getSectionPadding(spacing)} bg-primary-black px-5 sm:px-6 md:px-12 border-b border-muted-gray/10 overflow-hidden w-full text-ivory ${className}`}
      style={style}
    >
      <div className="max-w-7xl mx-auto">
        {showHeader && (
          <ScrollReveal direction="up" distance={30} className="text-center mb-12 md:mb-16">
            {eyebrow && (
              <span className="font-sans text-[0.65rem] tracking-[0.3em] text-champagne-gold mb-3 uppercase font-semibold block">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.1em] text-ivory mb-4 uppercase break-words">
              {title}
            </h2>
            {subtitle && (
              <p className="font-sans text-xs md:text-sm text-muted-gray tracking-widest font-light max-w-xl mx-auto leading-relaxed">
                {subtitle}
              </p>
            )}
          </ScrollReveal>
        )}

        {products.length === 0 ? (
          <div className="text-center py-12 text-muted-gray font-sans text-xs uppercase tracking-widest border border-dashed border-muted-gray/20 rounded-lg p-6 w-full">
            {inPlasmicCanvas 
              ? `No products found for collection "${collectionSlug || "all"}". Add products in Sanity with collection "${collectionSlug || ""}" or leave blank to show all.`
              : "No fragrances available in this collection."}
          </div>
        ) : (
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar scroll-smooth">
            {products.map((product) => (
              <div key={resolveSlug(product.slug)} className="min-w-[280px] sm:min-w-[320px] max-w-[360px] snap-start flex-shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface VelixirCollectionBannerProps extends PlasmicStyleProps {
  title?: string;
  subtitle?: string;
  image?: PlasmicImageValue;
  minHeight?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
}

// 4. VelixirCollectionBanner
export function VelixirCollectionBanner({
  title = "THE GOLDEN HOUR",
  subtitle = "A timeless luxury fragrance campaign.",
  image,
  minHeight = "520px",
  primaryCtaText = "Explore Collection",
  primaryCtaUrl = "/fragrances",
  className = "",
  style,
}: VelixirCollectionBannerProps) {
  const inPlasmicCanvas = !!usePlasmicCanvasContext();
  const resolvedImageUrl = resolveImageUrl(image, "/images/campaign.jpg");

  return (
    <section
      className={`relative w-full ${inPlasmicCanvas ? "" : "min-h-[60vh] md:min-h-[70vh]"} flex items-center justify-center overflow-hidden bg-primary-black text-ivory ${className}`}
      style={{ minHeight: inPlasmicCanvas ? minHeight : undefined, ...style }}
    >
      <div
        className="absolute inset-0 bg-primary-black"
        aria-hidden="true"
      >
        <Image
          src={resolvedImageUrl}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-60 z-10"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary-black via-primary-black/20 to-primary-black/60 z-20" />
      <div className="relative z-30 text-center px-6 max-w-3xl mx-auto flex flex-col items-center">
        <h2 className="font-serif text-3xl md:text-5xl font-light tracking-[0.1em] text-ivory mb-6 uppercase leading-tight break-words">
          {title}
        </h2>
        {subtitle && (
          <p className="font-sans text-sm md:text-base text-ivory/80 tracking-widest font-light mb-8 max-w-xl leading-relaxed">
            {subtitle}
          </p>
        )}
        {primaryCtaText && primaryCtaUrl && (
          <Link
            href={primaryCtaUrl}
            className="font-sans text-[0.65rem] tracking-[0.2em] text-ivory hover:text-primary-black hover:bg-ivory border border-ivory/30 hover:border-ivory py-4 px-8 uppercase font-semibold transition-all duration-300 hover:scale-102"
          >
            {primaryCtaText}
          </Link>
        )}
      </div>
    </section>
  );
}

interface VelixirEditorialSectionProps extends PlasmicStyleProps {
  title?: string;
  description?: string;
  image?: PlasmicImageValue;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  imageRight?: boolean;
  fullWidth?: boolean;
}

// 5. VelixirEditorialSection
export function VelixirEditorialSection({
  title = "INSPIRED BY LEGENDS",
  description = "Velixir transforms ancient myths into modern scent rituals.",
  image,
  primaryCtaText,
  primaryCtaUrl,
  imageRight = false,
  fullWidth = false,
  className,
  style,
}: VelixirEditorialSectionProps) {
  const resolvedImageUrl = resolveImageUrl(image, "/images/story.jpg");

  return (
    <EditorialSection
      title={title}
      description={description}
      image={resolvedImageUrl}
      ctaText={primaryCtaText}
      ctaLink={primaryCtaUrl}
      imageRight={imageRight}
      fullWidth={fullWidth}
      className={className}
      style={style}
    />
  );
}

interface VelixirFounderQuoteProps extends PlasmicStyleProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

// 6. VelixirFounderQuote
export function VelixirFounderQuote({
  eyebrow = "A MESSAGE FROM THE FOUNDER",
  title = "Scents of Mythological Grace",
  description = "Myths are not stories that never happened, but stories that happen over and over again.",
  className = "",
  style,
}: VelixirFounderQuoteProps) {
  return (
    <section
      className={`py-24 md:py-32 bg-primary-black px-6 md:px-12 border-b border-muted-gray/10 text-center relative overflow-hidden w-full text-ivory ${className}`}
      style={style}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.03)_0%,rgba(5,5,5,1)_80%)] pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {eyebrow && (
          <span className="font-sans text-[0.55rem] tracking-[0.35em] text-champagne-gold mb-6 uppercase font-semibold block">
            {eyebrow}
          </span>
        )}
        <h2 className="font-serif text-2xl md:text-3xl font-light tracking-[0.1em] text-ivory/90 mb-10 italic max-w-2xl leading-relaxed">
          &ldquo;{description}&rdquo;
        </h2>
        {title && (
          <span className="font-sans text-xs tracking-[0.2em] text-ivory uppercase font-light">
            - {title}
          </span>
        )}
      </div>
    </section>
  );
}

interface VelixirLendoLabPreviewProps extends PlasmicStyleProps {
  title?: string;
  subtitle?: string;
}

// 7. VelixirLendoLabPreview
export function VelixirLendoLabPreview({
  title = "THE LENDO-LAB DIARY",
  subtitle = "Insights into modern scent chemistry and ancient inspirations.",
  className = "",
  style,
}: VelixirLendoLabPreviewProps) {
  const { articles } = usePlasmicContent();
  const inPlasmicCanvas = !!usePlasmicCanvasContext();

  return (
    <section
      className={`py-24 bg-primary-black px-6 md:px-12 border-b border-muted-gray/10 w-full text-ivory ${className}`}
      style={style}
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal direction="up" distance={30} className="text-center mb-16">
          <span className="font-sans text-[0.65rem] tracking-[0.3em] text-champagne-gold mb-3 uppercase font-semibold block">
            Lendo-Lab
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.1em] text-ivory mb-4 uppercase">
            {title}
          </h2>
          {subtitle && (
            <p className="font-sans text-xs md:text-sm text-muted-gray tracking-widest font-light max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </ScrollReveal>

        {articles.length === 0 ? (
          <div className="text-center py-12 text-muted-gray font-sans text-xs uppercase tracking-widest border border-dashed border-muted-gray/20 rounded-lg p-6 w-full">
            {inPlasmicCanvas 
              ? "No Lendo-Lab articles found. Add articles in Sanity to display them here."
              : "No articles available."}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article) => {
              const covImage = resolveImageUrl(article.coverImage, "/images/story.jpg");
              return (
                <div key={article.slug} className="group flex flex-col bg-[#0b0b0b] border border-muted-gray/10 hover:border-champagne-gold/20 p-6 transition-all duration-300">
                  <Link href={`/lendo-lab/${article.slug}`} className="block relative aspect-[16/10] overflow-hidden mb-6 bg-[#070707]">
                    <Image
                      src={covImage}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </Link>
                  <h3 className="font-serif text-lg tracking-[0.05em] text-ivory mb-3 font-light">
                    <Link href={`/lendo-lab/${article.slug}`} className="hover:text-champagne-gold transition-colors duration-300">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="font-sans text-xs text-muted-gray tracking-wide leading-relaxed mb-6 flex-grow line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Link href={`/lendo-lab/${article.slug}`} className="font-sans text-[0.55rem] tracking-[0.25em] text-champagne-gold hover:text-ivory uppercase font-semibold transition-colors duration-300 mt-auto">
                    Read Article
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

interface VelixirCTABannerProps extends PlasmicStyleProps {
  title?: string;
  description?: string;
  eyebrow?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
  spacing?: SectionSpacing;
}

// 8. VelixirCTABanner
export function VelixirCTABanner({
  title = "EXPLORE THE VELIXIR CATALOGUE",
  description = "Discover the full fragrance universe of Velixir. View details or buy online.",
  eyebrow = "Velixir Parfums",
  primaryCtaText = "View Catalogue",
  primaryCtaUrl = "/fragrances",
  secondaryCtaText = "Shop on Shopee",
  secondaryCtaUrl = "https://shopee.vn/",
  spacing = "normal",
  className = "",
  style,
}: VelixirCTABannerProps) {
  return (
    <section
      className={`${getSectionPadding(spacing)} bg-primary-black px-5 sm:px-6 md:px-12 border-b border-muted-gray/10 text-center relative overflow-hidden w-full text-ivory ${className}`}
      style={style}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.05)_0%,rgba(5,5,5,1)_70%)] pointer-events-none" />
      <ScrollReveal direction="up" distance={30} className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        {eyebrow && (
          <span className="font-sans text-[0.65rem] tracking-[0.3em] text-champagne-gold mb-4 uppercase font-semibold block">
            {eyebrow}
          </span>
        )}
        <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.1em] text-ivory mb-6 uppercase break-words">
          {title}
        </h2>
        {description && (
          <p className="font-sans text-xs md:text-sm text-muted-gray tracking-widest font-light leading-relaxed mb-10 max-w-md mx-auto">
            {description}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          {primaryCtaText && primaryCtaUrl && (
            <Link
              href={primaryCtaUrl}
              className="font-sans text-[0.65rem] tracking-[0.3em] text-ivory hover:text-primary-black hover:bg-ivory border border-ivory/20 hover:border-ivory py-4 px-8 uppercase font-semibold transition-all duration-300 hover:scale-102 flex items-center justify-center"
            >
              {primaryCtaText}
            </Link>
          )}
          {secondaryCtaText && secondaryCtaUrl && (
            <a
              href={secondaryCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[0.65rem] tracking-[0.3em] text-primary-black bg-champagne-gold hover:bg-transparent hover:text-champagne-gold border border-champagne-gold py-4 px-8 uppercase font-bold transition-all duration-300 hover:scale-102 flex items-center justify-center"
              aria-label={`Open ${secondaryCtaText} in a new tab`}
            >
              {secondaryCtaText}
            </a>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}

interface VelixirBenefitsRowProps extends PlasmicStyleProps {
  isEnabled?: boolean;
}

// 9. VelixirBenefitsRow
export function VelixirBenefitsRow({ isEnabled = true, className, style }: VelixirBenefitsRowProps) {
  if (!isEnabled) return null;
  return <BenefitsSection className={className} style={style} />;
}
