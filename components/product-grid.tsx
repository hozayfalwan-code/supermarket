"use client";

import ProductCard from "@/components/product-card";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import type { Product } from "@/lib/types";

export default function ProductGrid({
  products,
  emptyMessage,
}: {
  products: Product[];
  emptyMessage?: string;
}) {
  const { lang } = useLocale();

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 p-8 text-center text-gray-400">
        {emptyMessage ?? tr("noProducts", lang)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
