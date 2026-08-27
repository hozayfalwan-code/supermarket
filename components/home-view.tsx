"use client";

import Banner from "@/components/banner";
import CategoryCard from "@/components/category-card";
import ProductGrid from "@/components/product-grid";
import Link from "next/link";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import type { Category, Product } from "@/lib/types";

export default function HomeView({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  const { lang } = useLocale();

  const featured = products.filter((p) => p.is_featured);
  const newProducts = products.filter((p) => p.is_new);
  const bestSeller = products.filter((p) => p.is_best_seller);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 md:pb-10">
      <div className="pt-4">
        <Banner />
      </div>

      <section id="categories" className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-gray-800">
            {tr("categories", lang)}
          </h2>
          <Link
            href="/categories"
            className="text-sm font-semibold text-primary-600 hover:underline"
          >
            {tr("allCategories", lang)}
          </Link>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-extrabold text-gray-800">
            {tr("featured", lang)}
          </h2>
          <ProductGrid products={featured} />
        </section>
      )}

      {newProducts.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-extrabold text-gray-800">
            {tr("newProducts", lang)}
          </h2>
          <ProductGrid products={newProducts} />
        </section>
      )}

      {bestSeller.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-extrabold text-gray-800">
            {tr("bestSeller", lang)}
          </h2>
          <ProductGrid products={bestSeller} />
        </section>
      )}
    </main>
  );
}
