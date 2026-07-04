"use client";

import {
  PlasmicComponent,
  PlasmicRootProvider,
  type ComponentRenderData,
} from "@plasmicapp/loader-nextjs";
import { PLASMIC } from "@/plasmic-init";

interface PlasmicPageRendererProps {
  plasmicData: ComponentRenderData;
  component: string;
  pageParams?: Record<string, string | string[]>;
}

export default function PlasmicPageRenderer({
  plasmicData,
  component,
  pageParams,
}: PlasmicPageRendererProps) {
  return (
    <PlasmicRootProvider
      loader={PLASMIC}
      prefetchedData={plasmicData}
      pageParams={pageParams}
    >
      <PlasmicComponent component={component} />
    </PlasmicRootProvider>
  );
}
