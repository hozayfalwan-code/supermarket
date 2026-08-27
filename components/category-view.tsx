"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import ProductGrid from "@/components/product-grid";
import type { Category, Product } from "@/lib/types";

export default function CategoryView({
  category,
  products,
}: {
  category: Category;
  products: Product[];
}) {
  const { lang, dir } = useLocale();
  const name = lang === "ar" ? category.name_ar : category.name_en;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 md:pb-10">
      <nav className="mt-6 mb-4 flex items-center gap-1 text-sm text-gray-500">
        <Link href="/" className="hover:text-primary-600">
          {tr("home", lang)}
        </Link>
        <span>/</span>
        <span className="font-semibold text-gray-700">{name}</span>
      </nav>

      <div className="mb-6 flex items-center gap-3">
        {category.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={category.image_url}
            alt={name}
            className="h-16 w-16 rounded-2xl object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-3xl">
            🛒
          </div>
        )}
        <h1 className="text-2xl font-extrabold text-gray-800">{name}</h1>
        <span className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700">
          {products.length}
        </span>
      </div>

      <ProductGrid products={products} />

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
        >
          {tr("browseProducts", lang)}
          <ArrowRight size={16} className={dir === "rtl" ? "rotate-180" : ""} />
        </Link>
      </div>
    </main>
  );
}
