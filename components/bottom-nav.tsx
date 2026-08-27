"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingBasket, Receipt, Store } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";

const links = [
  { href: "/", key: "home", icon: Home },
  { href: "/categories", key: "categories", icon: LayoutGrid },
  { href: "/cart", key: "cart", icon: ShoppingBasket },
  { href: "/orders", key: "orders", icon: Receipt },
  { href: "/about", key: "account", icon: Store },
] as const;

export default function BottomNav({
  onOpenCart,
}: {
  onOpenCart?: () => void;
}) {
  const pathname = usePathname();
  const { lang } = useLocale();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-gray-200 bg-white/95 backdrop-blur md:hidden">
      <div className="grid grid-cols-5">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          const Icon = link.icon;
          if (link.key === "cart" && onOpenCart) {
            return (
              <button
                key={link.key}
                onClick={onOpenCart}
                className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-gray-500 hover:text-primary-600"
              >
                <Icon size={22} className={active ? "text-primary-600" : ""} />
                {tr(link.key, lang)}
              </button>
            );
          }
          return (
            <Link
              key={link.key}
              href={link.href}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${
                active ? "text-primary-600" : "text-gray-500"
              }`}
            >
              <Icon size={22} />
              {tr(link.key, lang)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
