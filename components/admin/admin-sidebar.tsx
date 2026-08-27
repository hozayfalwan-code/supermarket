"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  Receipt,
  MapPin,
  Settings,
  LogOut,
  ShoppingBasket,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/locale";

const items = [
  { href: "/admin", key: "dashboard", labelAr: "الرئيسية", labelEn: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", key: "products", labelAr: "المنتجات", labelEn: "Products", icon: Package },
  { href: "/admin/categories", key: "categories", labelAr: "التصنيفات", labelEn: "Categories", icon: Tags },
  { href: "/admin/orders", key: "orders", labelAr: "الطلبات", labelEn: "Orders", icon: Receipt },
  { href: "/admin/zones", key: "zones", labelAr: "مناطق التوصيل", labelEn: "Delivery Zones", icon: MapPin },
  { href: "/admin/settings", key: "settings", labelAr: "الإعدادات", labelEn: "Settings", icon: Settings },
];

export default function AdminSidebar({ storeName }: { storeName: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang } = useLocale();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="flex w-60 shrink-0 flex-col border-e border-gray-200 bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-gray-100 px-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
          <ShoppingBasket size={18} />
        </div>
        <span className="truncate text-sm font-extrabold text-gray-800">
          {storeName}
        </span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-primary-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={18} />
              {lang === "ar" ? item.labelAr : item.labelEn}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-100 p-3">
        <Link
          href="/"
          className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
        >
          <ShoppingBasket size={18} />
          {lang === "ar" ? "العودة للمتجر" : "Back to store"}
        </Link>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} />
          {lang === "ar" ? "تسجيل الخروج" : "Logout"}
        </button>
      </div>
    </aside>
  );
}
