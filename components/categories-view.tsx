"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import CategoryCard from "@/components/category-card";
import type { Category } from "@/lib/types";

export default function CategoriesView({
  categories,
}: {
  categories: Category[];
}) {
  const { lang } = useLocale();

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 md:pb-10">
      <h1 className="mt-6 mb-4 text-xl font-extrabold text-gray-800">
        {tr("categories", lang)}
      </h1>
      {categories.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-200 p-8 text-center text-gray-400">
          {tr("noProducts", lang)}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
      <div className="mt-8 text-center">
        <Link
          href="/"
          className="text-sm font-semibold text-primary-600 hover:underline"
        >
          {tr("home", lang)}
        </Link>
      </div>
    </main>
  );
}
