"use client";

import { useProducts } from "@/lib/queries";
import ProductCard from "@/components/shop/ProductCard";

interface RelatedProductsProps {
  currentId: string;
}

export default function RelatedProducts({ currentId }: RelatedProductsProps) {
  const { data } = useProducts({ limit: 5 });
  const related = (data?.products ?? [])
    .filter((p) => p.id !== currentId)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section>
      <h2 className="mb-6 text-xl font-bold uppercase sm:mb-8 sm:text-2xl">You May Also Like</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
