"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Minus, ShoppingBasket, ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { tr, formatPrice } from "@/lib/i18n";
import { useCartStore } from "@/lib/cart-store";
import { useCartDrawer } from "@/components/providers/store-providers";
import type { Product } from "@/lib/types";

export default function ProductView({ product }: { product: Product }) {
  const { lang, dir } = useLocale();
  const currency = useCartStore((s) => s.currency);
  const addItem = useCartStore((s) => s.addItem);
  const { openCart } = useCartDrawer();
  const [qty, setQty] = useState(1);

  const name = lang === "ar" ? product.name_ar : product.name_en;
  const unit = lang === "ar" ? product.unit_ar : product.unit_en;
  const desc =
    lang === "ar" ? product.description_ar : product.description_en;
  const price = currency === "USD" ? product.price_usd : product.price_lbp;

  const add = () => {
    if (!product.is_available) return;
    for (let i = 0; i < qty; i++) addItem(product);
    openCart();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 md:pb-10">
      <nav className="mt-6 mb-4 flex items-center gap-1 text-sm text-gray-500">
        <Link href="/" className="hover:text-primary-600">
          {tr("home", lang)}
        </Link>
        <span>/</span>
        {product.category && (
          <>
            <Link
              href={`/category/${product.category.id}`}
              className="hover:text-primary-600"
            >
              {lang === "ar"
                ? product.category.name_ar
                : product.category.name_en}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="font-semibold text-gray-700">{name}</span>
      </nav>

      <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex items-center justify-center bg-primary-50/50 p-6">
            {product.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image_url}
                alt={name}
                className="h-72 w-72 rounded-3xl object-cover"
              />
            ) : (
              <div className="flex h-72 w-72 items-center justify-center rounded-3xl bg-white text-8xl">
                🍎
              </div>
            )}
          </div>

          <div className="p-6 md:p-8">
            {!product.is_available && (
              <span className="mb-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-400">
                {tr("unavailable", lang)}
              </span>
            )}
            <h1 className="text-2xl font-extrabold text-gray-800">{name}</h1>
            <p className="mt-1 text-sm text-gray-400">{unit}</p>

            <p className="mt-4 text-3xl font-extrabold text-primary-700">
              {formatPrice(price, currency, lang)}
            </p>

            {desc && (
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                {desc}
              </p>
            )}

            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-600">
                {tr("qtyLabel", lang)}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={!product.is_available}
                  className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-8 text-center text-lg font-bold">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  disabled={!product.is_available}
                  className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <button
              onClick={add}
              disabled={!product.is_available}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingBasket size={20} />
              {product.is_available
                ? tr("addToCart", lang)
                : tr("unavailable", lang)}
            </button>

            <Link
              href="/"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
            >
              {tr("browseProducts", lang)}
              <ArrowRight size={16} className={dir === "rtl" ? "rotate-180" : ""} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
