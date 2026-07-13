"use client";

import { useEffect } from "react";

export default function ProductViewTracker({ name, slug }: { name: string; slug: string }) {
  useEffect(() => {
    const win = window as typeof window & { dataLayer?: Record<string, unknown>[] };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ event: "product_view", product_name: name, product_slug: slug });
  }, [name, slug]);
  return null;
}
