"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  marketplace: "shopee" | "tiktok" | "other";
  productName?: string;
  children: ReactNode;
};

export default function MarketplaceLink({ href, marketplace, productName, children, onClick, ...props }: Props) {
  return (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        onClick?.(event);
        const win = window as typeof window & { dataLayer?: Record<string, unknown>[] };
        win.dataLayer = win.dataLayer || [];
        win.dataLayer.push({ event: "marketplace_click", marketplace, product_name: productName || null });
      }}
    >
      {children}
    </a>
  );
}
