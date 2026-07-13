import React from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import HeroVideo from "@/components/HeroVideo";
import ProductGrid from "@/components/ProductGrid";
import EditorialSection from "@/components/EditorialSection";
import BenefitsSection from "@/components/BenefitsSection";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";
import { products as fallbackProducts } from "@/data/products";
import { client } from "@/sanity/lib/client";
import { homepageQuery, allProductsQuery, allArticlesQuery, siteSettingsQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { LendoLabArticle, Product, SiteSettings } from "@/lib/types";
import type { Metadata } from "next";

// Plasmic imports
import { PLASMIC } from "@/plasmic-init";
import PlasmicPageRenderer from "@/components/plasmic/PlasmicPageRenderer";

export async function generateMetadata(): Promise<Metadata> {
  const projectId = process.env.NEXT_PUBLIC_PLASMIC_PROJECT_ID;
  if (projectId) {
    try {
      const plasmicData = await PLASMIC.maybeFetchComponentData("/");
      if (plasmicData && plasmicData.entryCompMetas.length > 0) {
        const pageMeta = plasmicData.entryCompMetas[0];
        return {
          title: (pageMeta as any).title || "Velixir Parfums | Redefining Luxury",
          description: (pageMeta as any).description || "Discover Velixir fragrances inspired by legends and crafted for modern icons.",
        };
      }
    } catch {
      // Ignore
    }
  }

  return {
    title: "Velixir Parfums | Redefining Luxury",
    description: "Discover Velixir fragrances inspired by legends and crafted for modern icons.",
  };
}

export default async function Home() {
  const projectId = process.env.NEXT_PUBLIC_PLASMIC_PROJECT_ID;
  let plasmicData: any = null;

  if (projectId) {
    try {
      plasmicData = await PLASMIC.maybeFetchComponentData("/");
    } catch (error) {
      console.warn("Failed to fetch homepage from Plasmic, using coded fallback:", error);
    }
  }

  // Fetch Sanity settings & data for fallback homepage / layout wrapper
  let settingsData: SiteSettings | null = null;
  let productsData: Product[] = [];
  let articlesData: LendoLabArticle[] = [];
  try {
    [settingsData, productsData, articlesData] = await Promise.all([
      client.fetch(siteSettingsQuery),
      client.fetch(allProductsQuery),
      client.fetch(allArticlesQuery),
    ]);
  } catch (error) {
    console.error("Failed to fetch homepage content from Sanity:", error);
  }

  const shopeeUrl = settingsData?.shopeeUrl || "https://shopee.vn/";
  const tiktokUrl = settingsData?.tiktokUrl || "https://www.tiktok.com/";

  // Render Plasmic page once it has actual content. A newly-created blank
  // Plasmic page still has a path, but would otherwise hide the coded homepage.
  if (
    plasmicData &&
    plasmicData.entryCompMetas.length > 0
  ) {
    const pageMeta = plasmicData.entryCompMetas[0];
    return (
      <>
        <AnnouncementBar />
        <Header forceSolid={false} shopeeUrl={shopeeUrl} tiktokUrl={tiktokUrl} />
        <main className="flex-grow">
          <PlasmicPageRenderer
            plasmicData={plasmicData}
            component={pageMeta.displayName}
            pageParams={pageMeta.params}
            contentData={{ products: productsData, articles: articlesData }}
          />
        </main>
        <Footer />
      </>
    );
  }

  // FALLBACK HOMEPAGE
  let homepageData: any = null;
  try {
    homepageData = await client.fetch(homepageQuery);
  } catch (error) {
    console.warn("Failed to fetch homepage data from Sanity, using static fallback:", error);
  }

  let featuredProducts = productsData.filter((p) => p.isFeatured);
  if (featuredProducts.length === 0) {
    featuredProducts = productsData.slice(0, 4);
  }
  if (featuredProducts.length === 0) {
    featuredProducts = fallbackProducts.slice(0, 4);
  }

  const aboutTitle = homepageData?.aboutTitle || "INSPIRED BY LEGENDS, MADE FOR ICONS";
  const aboutText = homepageData?.aboutText || "Velixir transforms ancient myths into modern scent rituals. Each fragrance is created as a symbol — a presence, a memory, an aura. Designed to make your essence unforgettable.";
  let aboutImageUrl = "/images/story.jpg";
  if (homepageData?.aboutImage) {
    try {
      aboutImageUrl = urlFor(homepageData.aboutImage).url();
    } catch (e) {
      console.warn("Failed to resolve aboutImage:", e);
    }
  }

  const campaignTitle = homepageData?.collectionBannerTitle || "CRAFTED TO PERFECTION";
  const campaignText = homepageData?.collectionBannerSubtitle || "An invitation to discover elegance through scent. An experience that begins the moment the noble notes touch your pulse.";
  let campaignImageUrl = "/images/campaign.jpg";
  if (homepageData?.collectionBannerImage) {
    try {
      campaignImageUrl = urlFor(homepageData.collectionBannerImage).url();
    } catch (e) {
      console.warn("Failed to resolve campaign image:", e);
    }
  }

  return (
    <>
      <AnnouncementBar />
      <Header forceSolid={false} shopeeUrl={shopeeUrl} tiktokUrl={tiktokUrl} />
      
      <main className="flex-grow">
        <HeroVideo 
          heroTitle={homepageData?.heroTitle}
          heroSubtitle={homepageData?.heroSubtitle}
          heroVideo={homepageData?.heroVideo}
          heroPoster={homepageData?.heroPoster}
          heroPrimaryCTA={homepageData?.heroPrimaryCTA}
          heroSecondaryCTA={homepageData?.heroSecondaryCTA || { text: "Shop on Shopee", link: shopeeUrl }}
        />

        <section className="py-24 md:py-32 bg-primary-black px-6 md:px-12 border-b border-muted-gray/10">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal direction="up" distance={30} className="text-center mb-16 md:mb-20">
              <span className="font-sans text-[0.65rem] tracking-[0.3em] text-champagne-gold mb-3 uppercase font-semibold block">
                The Collection
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-light tracking-[0.1em] text-ivory mb-4 uppercase">
                EVERY MYTH HAS ITS SCENT
              </h2>
              <p className="font-sans text-xs md:text-sm text-muted-gray tracking-widest font-light max-w-xl mx-auto leading-relaxed">
                Discover fragrances shaped by legends, crafted for modern icons.
              </p>
            </ScrollReveal>
            <ProductGrid products={featuredProducts} />
          </div>
        </section>

        <EditorialSection
          title={aboutTitle}
          description={aboutText}
          image={aboutImageUrl}
          ctaText="Discover Our Story"
          ctaLink="/story"
          imageRight={false}
        />

        <EditorialSection
          title={campaignTitle}
          description={campaignText}
          image={campaignImageUrl}
          fullWidth={true}
        />

        <BenefitsSection />

        <section className="py-24 bg-primary-black px-6 md:px-12 border-b border-muted-gray/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.05)_0%,rgba(5,5,5,1)_70%)] pointer-events-none" />
          <ScrollReveal direction="up" distance={30} className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <span className="font-sans text-[0.65rem] tracking-[0.3em] text-champagne-gold mb-4 uppercase font-semibold block">
              The Catalogue
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.1em] text-ivory mb-6 uppercase">
              EXPLORE THE VELIXIR CATALOGUE
            </h2>
            <p className="font-sans text-xs md:text-sm text-muted-gray tracking-widest font-light leading-relaxed mb-10 max-w-md mx-auto">
              Discover the full fragrance universe of Velixir. Download our editorial booklet or view details online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Button href="/fragrances" variant="outline" className="border-ivory/20 hover:border-ivory">
                View Catalogue
              </Button>
              <Button href={shopeeUrl} variant="gold" external className="text-primary-black font-semibold">
                Shop on Shopee
              </Button>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </>
  );
}

export const revalidate = 3600;
