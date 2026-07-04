import React from "react";
import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { siteSettingsQuery } from "@/sanity/lib/queries";
import type { Metadata } from "next";

// Plasmic imports
import { PLASMIC } from "@/plasmic-init";
import PlasmicPageRenderer from "@/components/plasmic/PlasmicPageRenderer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const slug = params.slug;
  const projectId = process.env.NEXT_PUBLIC_PLASMIC_PROJECT_ID;

  if (projectId) {
    try {
      const plasmicData = await PLASMIC.maybeFetchComponentData(`/campaign/${slug}`);
      if (plasmicData && plasmicData.entryCompMetas.length > 0) {
        const pageMeta = plasmicData.entryCompMetas[0];
        return {
          title: (pageMeta as any).title || `${pageMeta.displayName} | Velixir Parfums`,
          description: (pageMeta as any).description || "Discover Velixir campaign page.",
        };
      }
    } catch {
      // Ignore
    }
  }

  return {
    title: "Campaign | Velixir Parfums",
    description: "Discover Velixir campaign page.",
  };
}

export default async function CampaignPage(props: Props) {
  const params = await props.params;
  const slug = params.slug;
  const projectId = process.env.NEXT_PUBLIC_PLASMIC_PROJECT_ID;

  if (!projectId) {
    console.warn("Plasmic project ID is not configured.");
    notFound();
  }

  let plasmicData: any = null;
  try {
    plasmicData = await PLASMIC.maybeFetchComponentData(`/campaign/${slug}`);
  } catch (error) {
    console.error("Failed to fetch Plasmic campaign page:", error);
  }

  if (!plasmicData || plasmicData.entryCompMetas.length === 0) {
    notFound();
  }

  // Fetch Sanity settings for layout
  let settingsData: any = null;
  try {
    settingsData = await client.fetch(siteSettingsQuery);
  } catch (error) {
    console.warn("Failed to fetch settings from Sanity:", error);
  }

  const shopeeUrl = settingsData?.shopeeUrl || "https://shopee.vn/";
  const tiktokUrl = settingsData?.tiktokUrl || "https://www.tiktok.com/";
  const pageMeta = plasmicData.entryCompMetas[0];

  return (
    <>
      <AnnouncementBar />
      <Header forceSolid={true} shopeeUrl={shopeeUrl} tiktokUrl={tiktokUrl} />
      <main className="flex-grow">
        <PlasmicPageRenderer
          plasmicData={plasmicData}
          component={pageMeta.displayName}
          pageParams={pageMeta.params}
        />
      </main>
      <Footer />
    </>
  );
}

export const dynamic = "force-dynamic";
