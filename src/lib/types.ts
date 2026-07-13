import type { SanityImageSource } from "@sanity/image-url";

/**
 * Shared content types for data fetched from Sanity.
 *
 * `slug` can be either a raw string (static fallback data, hydrated queries
 * using `"slug": slug.current`) or the Sanity slug object (list queries).
 * Components should use `resolveSlug` to normalize it.
 */
export type SlugValue = string | { current?: string };

export interface MarketplaceChannel {
  channelName?: string;
  url?: string;
}

export interface Product {
  slug: SlugValue;
  name: string;
  subtitle?: string;
  /** Static fallback price label (data/products.ts). */
  price?: string;
  /** Sanity price label. */
  priceText?: string;
  priceNumber?: number;
  sizes?: string[];
  size?: string;
  gender?: string;
  collectionSlug?: string;
  collectionTitle?: string;
  scentFamily?: string;
  shortDescription?: string;
  description?: string;
  notes?: string[];
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  mood?: string;
  /** Static fallback image path (data/products.ts). */
  image?: string;
  mainImage?: SanityImageSource;
  hoverImage?: SanityImageSource;
  gallery?: (SanityImageSource | string)[];
  shopeeUrl?: string;
  tiktokUrl?: string;
  otherMarketplaceUrls?: MarketplaceChannel[];
  isFeatured?: boolean;
  isPublished?: boolean;
  sortOrder?: number;
  marketplaceAvailability?: string;
}

export interface LendoLabArticle {
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImageSource;
  publishedAt?: string;
}

export interface SiteSettings {
  brandName?: string;
  announcementText?: string;
  shopeeUrl?: string;
  tiktokUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  email?: string;
  phone?: string;
  address?: string;
  footerText?: string;
}

/** Normalize a slug that may be a string or a Sanity slug object. */
export function resolveSlug(slug: SlugValue | undefined): string {
  if (typeof slug === "string") return slug;
  return slug?.current || "";
}
