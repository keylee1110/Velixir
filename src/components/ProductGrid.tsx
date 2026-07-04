import React from "react";
import ProductCard from "./ProductCard";
import { Product } from "@/data/products";
import ScrollReveal from "./ScrollReveal";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-6 md:gap-8">
      {products.map((product, idx) => (
        <ScrollReveal key={typeof product.slug === "string" ? product.slug : (product.slug as any)?.current || idx} delay={idx * 120} direction="up" distance={30}>
          <ProductCard product={product} />
        </ScrollReveal>
      ))}
    </div>
  );
}
