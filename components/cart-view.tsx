"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Minus, Trash2, ShoppingBasket, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import { tr, formatPrice } from "@/lib/i18n";
import { useCartStore, getZonePrice, getCartTotals } from "@/lib/cart-store";
import type { DeliveryZone } from "@/lib/types";

export default function CartView() {
  const { lang, dir } = useLocale();
  const router = useRouter();
  const {
    items,
    currency,
    increment,
    decrement,
    removeItem,
    deliveryZoneId,
    setDeliveryZone,
  } = useCartStore();
  const [zones, setZones] = useState<DeliveryZone[]>([]);

  useEffect(() => {
    let active = true;
    const supabase = createClient();
    supabase
      .from("delivery_zones")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .then(({ data }) => {
        if (active) setZones((data as DeliveryZone[]) ?? []);
      });
    return () => {
      active = false;
    };
  }, []);

  const { subtotal, deliveryFee, total } = getCartTotals(
    items,
    currency,
    zones,
    deliveryZoneId
  );

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-md px-4 pb-24 pt-10 text-center md:pb-10">
        <div className="rounded-3xl border border-gray-100 bg-white p-10 shadow-sm">
          <div className="mb-4 flex justify-center text-6xl">🛒</div>
          <h1 className="mb-2 text-xl font-extrabold text-gray-800">
            {tr("emptyCart", lang)}
          </h1>
          <p className="mb-6 text-sm text-gray-500">
            {tr("emptyCartDesc", lang)}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-6 py-3 font-bold text-white shadow hover:bg-primary-700"
          >
            <ShoppingBasket size={18} />
            {tr("startShopping", lang)}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 md:pb-10">
      <h1 className="mt-6 mb-4 flex items-center gap-2 text-2xl font-extrabold text-gray-800">
        <ShoppingBasket className="text-primary-600" size={24} />
        {tr("cart", lang)}
      </h1>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Items */}
        <div className="space-y-3 md:col-span-2">
          {items.map((item) => {
            const price =
              currency === "USD"
                ? item.product.price_usd
                : item.product.price_lbp;
            return (
              <div
                key={item.product.id}
                className="flex gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm"
              >
                {item.product.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.product.image_url}
                    alt={lang === "ar" ? item.product.name_ar : item.product.name_en}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-primary-100 text-3xl">
                    🛒
                  </div>
                )}
                <div className="flex flex-1 flex-col">
                  <p className="font-bold text-gray-800">
                    {lang === "ar"
                      ? item.product.name_ar
                      : item.product.name_en}
                  </p>
                  <p className="text-xs text-gray-400">
                    {lang === "ar" ? item.product.unit_ar : item.product.unit_en}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => decrement(item.product.id)}
                        className="rounded-lg border border-gray-200 p-1.5 text-primary-700 hover:bg-gray-50"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-7 text-center font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increment(item.product.id)}
                        className="rounded-lg border border-gray-200 p-1.5 text-primary-700 hover:bg-gray-50"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-bold text-primary-700">
                        {formatPrice(price * item.quantity, currency, lang)}
                      </p>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-red-400 hover:text-red-600"
                        aria-label={tr("remove", lang)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-600">
              {tr("deliveryZone", lang)}
            </h2>
            <select
              value={deliveryZoneId ?? ""}
              onChange={(e) => setDeliveryZone(e.target.value || null)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none focus:border-primary-500"
            >
              <option value="">{tr("selectZone", lang)}</option>
              {zones.map((z) => (
                <option key={z.id} value={z.id}>
                  {lang === "ar" ? z.name_ar : z.name_en}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex justify-between py-1 text-sm text-gray-600">
              <span>{tr("subtotal", lang)}</span>
              <span className="font-bold text-gray-800">
                {formatPrice(subtotal, currency, lang)}
              </span>
            </div>
            <div className="flex justify-between py-1 text-sm text-gray-600">
              <span>{tr("delivery", lang)}</span>
              <span className="font-bold text-gray-800">
                {deliveryZoneId
                  ? formatPrice(deliveryFee, currency, lang)
                  : "—"}
              </span>
            </div>
            <div className="mt-2 flex justify-between border-t border-gray-100 pt-3 text-base font-extrabold text-gray-800">
              <span>{tr("total", lang)}</span>
              <span className="text-primary-700">
                {formatPrice(total, currency, lang)}
              </span>
            </div>
          </div>

          <button
            onClick={() => router.push("/checkout")}
            disabled={!deliveryZoneId}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {tr("checkout", lang)}
            <ArrowRight size={20} className={dir === "rtl" ? "rotate-180" : ""} />
          </button>
        </div>
      </div>
    </main>
  );
}
