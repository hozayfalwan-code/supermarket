"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import ProductGrid from "@/components/product-grid";
import type { Product } from "@/lib/types";

export default function SearchView() {
  const { lang } = useLocale();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!q.trim()) {
      setProducts([]);
      return;
    }
    let active = true;
    setLoading(true);
    const supabase = createClient();
    supabase
      .from("products")
      .select("*, category:categories(*)")
      .eq("is_available", true)
      .or(`name_ar.ilike.%${q}%,name_en.ilike.%${q}%`)
      .limit(50)
      .then(({ data }) => {
        if (active) {
          setProducts((data as Product[]) ?? []);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [q]);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 md:pb-10">
      <h1 className="mt-6 mb-1 flex items-center gap-2 text-xl font-extrabold text-gray-800">
        <Search size={22} className="text-primary-600" />
        {tr("searchResults", lang)}
      </h1>
      <p className="mb-6 text-sm text-gray-500">
        {q ? `"${q}"` : ""}
      </p>

      {loading ? (
        <p className="text-gray-400">{tr("loading", lang)}</p>
      ) : q && products.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-200 p-8 text-center text-gray-400">
          {tr("noProducts", lang)}
        </p>
      ) : (
        <ProductGrid products={products} />
      )}
    </main>
  );
}
