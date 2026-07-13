"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { LendoLabArticle, Product } from "@/lib/types";

export type PlasmicContentData = {
  products: Product[];
  articles: LendoLabArticle[];
};

const PlasmicContentContext = createContext<PlasmicContentData>({ products: [], articles: [] });

export function PlasmicContentProvider({ data, children }: { data: PlasmicContentData; children: ReactNode }) {
  return <PlasmicContentContext.Provider value={data}>{children}</PlasmicContentContext.Provider>;
}

export function usePlasmicContent() {
  return useContext(PlasmicContentContext);
}
