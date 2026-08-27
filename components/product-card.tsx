"use client";

import Link from "next/link";
import { Plus, Star, BadgePercent, Zap } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { tr, formatPrice } from "@/lib/i18n";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const { lang } = useLocale();
  const currency = useCartStore((s) => s.currency);
  const addItem = useCartStore((s) => s.addItem);

  const name = lang === "ar" ? product.name_ar : product.name_en;
  const unit = lang === "ar" ? product.unit_ar : product.unit_en;
  const price =
    currency === "USD" ? product.price_usd : product.price_lbp;

  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md">
      <div className="absolute left-2 top-2 flex flex-col gap-1">
        {product.is_new && (
          <span className="flex items-center gap-0.5 rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-bold text-white">
            <Zap size={10} /> {lang === "ar" ? "جديد" : "New"}
          </span>
        )}
        {product.is_best_seller && (
          <span className="flex items-center gap-0.5 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white">
            <Star size={10} /> {lang === "ar" ? "الأكثر طلباً" : "Best"}
          </span>
        )}
      </div>

      <Link href={`/product/${product.id}`}>
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image_url}
            alt={name}
            className="aspect-square h-36 w-full object-cover"
          />
        ) : (
          <div className="flex aspect-square h-36 w-full items-center justify-center bg-primary-50 text-4xl">
            🍎
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-1 text-sm font-bold text-gray-800"
        >
          {name}
        </Link>
        <span className="text-xs text-gray-400">{unit}</span>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div>
            {currency === "USD" && product.price_usd > 0 && (
              <p className="text-base font-extrabold text-primary-700">
                {formatPrice(price, currency, lang)}
              </p>
            )}
            {currency === "LBP" && (
              <p className="text-sm font-extrabold text-primary-700">
                {formatPrice(price, currency, lang)}
              </p>
            )}
          </div>

          {product.is_available ? (
            <button
              onClick={() => addItem(product)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-white shadow transition hover:bg-primary-700 active:scale-95"
              aria-label={tr("addToCart", lang)}
            >
              <Plus size={20} />
            </button>
          ) : (
            <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-bold text-gray-400">
              {tr("unavailable", lang)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
