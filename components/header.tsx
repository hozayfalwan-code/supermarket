"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShoppingBasket, Search, Globe, Menu, X } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import { useCartStore } from "@/lib/cart-store";
import { useCartDrawer } from "@/components/providers/store-providers";
import type { Settings } from "@/lib/types";

export default function Header({ settings }: { settings: Settings | null }) {
  const { lang, toggleLang } = useLocale();
  const currency = useCartStore((s) => s.currency);
  const setCurrency = useCartStore((s) => s.setCurrency);
  const cartCount = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + i.quantity, 0)
  );
  const { openCart } = useCartDrawer();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [curOpen, setCurOpen] = useState(false);

  const storeName =
    lang === "ar"
      ? settings?.store_name_ar ?? "سوبر ماركت علي شحادة"
      : settings?.store_name_en ?? "Ali Shehada Supermarket";

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
              <ShoppingBasket size={20} />
            </div>
            <span className="hidden text-sm font-extrabold text-gray-800 sm:block">
              {storeName}
            </span>
          </Link>

          <form
            onSubmit={submitSearch}
            className="mx-auto hidden flex-1 max-w-md md:block"
          >
            <div className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr("searchPlaceholder", lang)}
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-4 pr-10 text-sm outline-none focus:border-primary-500 focus:bg-white"
              />
              <button
                type="submit"
                className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-600"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              <Globe size={16} className="text-primary-600" />
              {lang === "ar" ? "EN" : "عربي"}
            </button>

            <div className="relative">
              <button
                onClick={() => setCurOpen((o) => !o)}
                className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-50"
              >
                {currency}
              </button>
              {curOpen && (
                <div className="absolute left-0 top-full z-30 mt-1 w-28 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                  {(["USD", "LBP"] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c);
                        setCurOpen(false);
                      }}
                      className={`block w-full px-3 py-2 text-left text-sm font-semibold hover:bg-primary-50 ${
                        currency === c ? "text-primary-600" : "text-gray-700"
                      }`}
                    >
                      {c === "USD" ? "USD $" : "ل.ل LBP"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={openCart}
              className="relative rounded-lg bg-primary-600 p-2 text-white shadow-sm hover:bg-primary-700"
            >
              <ShoppingBasket size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="space-y-1 pb-2 md:hidden">
            {["/categories", "/orders", "/about"].map((href) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-primary-50"
              >
                {tr(
                  href === "/categories"
                    ? "categories"
                    : href === "/orders"
                    ? "orders"
                    : "account",
                  lang
                )}
              </Link>
            ))}
          </nav>
        )}

        <form onSubmit={submitSearch} className="pb-3 md:hidden">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr("searchPlaceholder", lang)}
            className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-4 pr-4 text-sm outline-none focus:border-primary-500 focus:bg-white"
          />
        </form>
      </div>
    </header>
  );
}
