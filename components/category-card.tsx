"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/lib/locale";
import type { Category } from "@/lib/types";

export default function CategoryCard({ category }: { category: Category }) {
  const { lang, dir } = useLocale();
  const name = lang === "ar" ? category.name_ar : category.name_en;
  const Arrow = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <Link
      href={`/category/${category.id}`}
      className="flex min-w-[120px] flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition hover:shadow-md"
    >
      {category.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={category.image_url}
          alt={name}
          className="h-16 w-16 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-2xl">
          🛒
        </div>
      )}
      <span className="line-clamp-1 text-xs font-bold text-gray-700">
        {name}
      </span>
      <span className="text-primary-500">
        <Arrow size={16} />
      </span>
    </Link>
  );
}
