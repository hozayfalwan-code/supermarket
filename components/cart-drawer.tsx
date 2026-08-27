"use client";

import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/i18n";
import { X, Plus, Minus, Trash2, ShoppingBasket } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang } = useLocale();
  const { items, currency, setCurrency, increment, decrement, removeItem } =
    useCartStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const subtotal = items.reduce((sum, i) => {
    const price = currency === "USD" ? i.product.price_usd : i.product.price_lbp;
    return sum + price * i.quantity;
  }, 0);

  const goCheckout = () => {
    onClose();
    router.push("/checkout");
  };

  if (!mounted) return null;

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed top-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-300 z-50 flex flex-col ${
          lang === "ar" ? "left-0 -translate-x-full" : "right-0 translate-x-full"
        } ${open ? "translate-x-0 !-translate-x-0" : ""}`}
        style={
          lang === "ar"
            ? { transform: open ? "translateX(0)" : "translateX(-100%)" }
            : { transform: open ? "translateX(0)" : "translateX(100%)" }
        }
      >
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800">
            <ShoppingBasket className="text-primary-600" size={22} />
            {tr("cart", lang)}
            {items.length > 0 && (
              <span className="rounded-full bg-primary-600 px-2 py-0.5 text-xs font-bold text-white">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-lg border border-gray-200 text-xs font-semibold">
              <button
                onClick={() => setCurrency("USD")}
                className={`px-2 py-1 ${
                  currency === "USD"
                    ? "bg-primary-600 text-white"
                    : "bg-white text-gray-600"
                }`}
              >
                USD
              </button>
              <button
                onClick={() => setCurrency("LBP")}
                className={`px-2 py-1 ${
                  currency === "LBP"
                    ? "bg-primary-600 text-white"
                    : "bg-white text-gray-600"
                }`}
              >
                LBP
              </button>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="text-5xl">🛒</div>
            <p className="text-lg font-semibold text-gray-700">
              {tr("emptyCart", lang)}
            </p>
            <p className="text-sm text-gray-500">{tr("emptyCartDesc", lang)}</p>
            <button
              onClick={onClose}
              className="mt-2 rounded-xl bg-primary-600 px-6 py-3 font-bold text-white"
            >
              {tr("startShopping", lang)}
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {items.map((item) => {
                  const price =
                    currency === "USD"
                      ? item.product.price_usd
                      : item.product.price_lbp;
                  return (
                    <div
                      key={item.product.id}
                      className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3"
                    >
                      {item.product.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.product.image_url}
                          alt={lang === "ar" ? item.product.name_ar : item.product.name_en}
                          className="h-16 w-16 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                          🛒
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">
                          {lang === "ar" ? item.product.name_ar : item.product.name_en}
                        </p>
                        <p className="text-xs text-gray-500">
                          {lang === "ar" ? item.product.unit_ar : item.product.unit_en}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            onClick={() => decrement(item.product.id)}
                            className="rounded-lg bg-white p-1 text-primary-700 shadow-sm"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="min-w-6 text-center font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => increment(item.product.id)}
                            className="rounded-lg bg-white p-1 text-primary-700 shadow-sm"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-red-400 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                        <p className="font-bold text-primary-700">
                          {formatPrice(price * item.quantity, currency, lang)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="border-t p-4">
              <div className="mb-1 flex justify-between text-sm font-semibold text-gray-600">
                <span>{tr("subtotal", lang)}</span>
                <span className="font-bold text-gray-800">
                  {formatPrice(subtotal, currency, lang)}
                </span>
              </div>
              <p className="mb-3 text-xs text-gray-400">
                {tr("checkout", lang)}
              </p>
              <button
                onClick={goCheckout}
                className="w-full rounded-2xl bg-primary-600 py-4 text-base font-bold text-white shadow-lg transition hover:bg-primary-700"
              >
                {tr("checkout", lang)}
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

