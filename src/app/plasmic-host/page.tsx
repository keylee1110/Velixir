"use client";

import React, { useEffect, useState } from "react";
import { PlasmicCanvasHost } from "@plasmicapp/loader-nextjs";
import "@/plasmic-init"; // Ensure components are registered
import { client } from "@/sanity/lib/client";
import { allArticlesQuery, allProductsQuery } from "@/sanity/lib/queries";
import {
  PlasmicContentProvider,
  type PlasmicContentData,
} from "@/components/plasmic/PlasmicContentContext";

/**
 * Host page rendered inside the Plasmic Studio canvas.
 * Fetches real Sanity content client-side so editors see actual
 * products/articles while designing instead of empty placeholders.
 */
export default function PlasmicHost() {
  const [content, setContent] = useState<PlasmicContentData>({ products: [], articles: [] });

  useEffect(() => {
    let cancelled = false;
    Promise.all([client.fetch(allProductsQuery), client.fetch(allArticlesQuery)])
      .then(([products, articles]) => {
        if (!cancelled) setContent({ products: products || [], articles: articles || [] });
      })
      .catch((error) => {
        console.warn("Plasmic host: failed to fetch Sanity content for canvas preview:", error);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <PlasmicContentProvider data={content}>
      <PlasmicCanvasHost />
    </PlasmicContentProvider>
  );
}
