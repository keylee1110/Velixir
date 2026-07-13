"use client";

import {
  PlasmicComponent,
  PlasmicRootProvider,
  type ComponentRenderData,
} from "@plasmicapp/loader-nextjs";
import { PLASMIC } from "@/plasmic-init";
import { PlasmicContentProvider, type PlasmicContentData } from "./PlasmicContentContext";

interface PlasmicPageRendererProps {
  plasmicData: ComponentRenderData;
  component: string;
  pageParams?: Record<string, string | string[]>;
  contentData?: PlasmicContentData;
}

export default function PlasmicPageRenderer({
  plasmicData,
  component,
  pageParams,
  contentData = { products: [], articles: [] },
}: PlasmicPageRendererProps) {
  return (
    <PlasmicContentProvider data={contentData}>
      <PlasmicRootProvider
        loader={PLASMIC}
        prefetchedData={plasmicData}
        pageParams={pageParams}
      >
        <PlasmicComponent component={component} />
      </PlasmicRootProvider>
    </PlasmicContentProvider>
  );
}
