"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  Tags,
  Receipt,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import type { Order } from "@/lib/types";

const statusLabels: Record<string, { ar: string; en: string }> = {
  new: { ar: "جديد", en: "New" },
  processing: { ar: "قيد التجهيز", en: "Processing" },
  delivered: { ar: "تم التوصيل", en: "Delivered" },
  cancelled: { ar: "ملغي", en: "Cancelled" },
};

export default function DashboardView() {
  const { lang } = useLocale();
  const [stats, setStats] = useState({
    products: 0,
    unavailable: 0,
    categories: 0,
    orders: 0,
    newOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const supabase = createClient();
    (async () => {
      const [prod, cat, ord] = await Promise.all([
        supabase.from("products").select("id,is_available"),
        supabase.from("categories").select("id"),
        supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(6),
      ]);

      const products = prod.data ?? [];
      const orders = (ord.data ?? []) as Order[];
      const newOrders = orders.filter((o) => o.status === "new").length;

      if (active) {
        setStats({
          products: (prod.data ?? []).length,
          unavailable: products.filter((p) => !(p as any).is_available).length,
          categories: (cat.data ?? []).length,
          orders: (ord.data ?? []).length,
          newOrders,
        });
        setRecentOrders(orders);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: tr("products", lang), value: stats.products, icon: Package, color: "bg-primary-100 text-primary-700" },
    { label: lang === "ar" ? "غير المتوفرة" : "Unavailable", value: stats.unavailable, icon: AlertTriangle, color: "bg-amber-100 text-amber-700" },
    { label: tr("categories", lang), value: stats.categories, icon: Tags, color: "bg-blue-100 text-blue-700" },
    { label: tr("orders", lang), value: stats.orders, icon: Receipt, color: "bg-violet-100 text-violet-700" },
    { label: lang === "ar" ? "طلبات جديدة" : "New Orders", value: stats.newOrders, icon: Clock, color: "bg-green-100 text-green-700" },
  ];

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString(lang === "ar" ? "ar-SY" : "en-GB", {
      dateStyle: "short",
      timeStyle: "short",
    });

  return (
    <div>
      <h1 className="mb-5 text-2xl font-extrabold text-gray-800">
        {lang === "ar" ? "لوحة التحكم" : "Dashboard"}
      </h1>

      {loading ? (
        <p className="text-gray-400">{tr("loading", lang)}</p>
      ) : (
        <>
          <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {cards.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                >
                  <div className={`mb-2 inline-flex rounded-xl p-2 ${c.color}`}>
                    <Icon size={20} />
                  </div>
                  <p className="text-2xl font-extrabold text-gray-800">
                    {c.value}
                  </p>
                  <p className="text-xs text-gray-500">{c.label}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-bold text-gray-800">
                {lang === "ar" ? "آخر الطلبات" : "Recent Orders"}
              </h2>
              <Link
                href="/admin/orders"
                className="text-sm font-semibold text-primary-600 hover:underline"
              >
                {lang === "ar" ? "عرض الكل" : "View all"}
              </Link>
            </div>
            {recentOrders.length === 0 ? (
              <p className="rounded-xl bg-gray-50 p-4 text-center text-sm text-gray-400">
                {lang === "ar" ? "لا توجد طلبات بعد" : "No orders yet"}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-left text-gray-500">
                      <th className="py-2 pr-3 font-semibold">#</th>
                      <th className="py-2 pr-3 font-semibold">{tr("name", lang)}</th>
                      <th className="py-2 pr-3 font-semibold">{tr("total", lang)}</th>
                      <th className="py-2 pr-3 font-semibold">{tr("status", lang)}</th>
                      <th className="py-2 pr-3 font-semibold">{tr("date", lang)}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((o) => {
                      const st = statusLabels[o.status] ?? { ar: o.status, en: o.status };
                      return (
                        <tr key={o.id} className="border-b border-gray-50">
                          <td className="py-2 pr-3 font-bold text-primary-700">
                            #{o.id.slice(-4).toUpperCase()}
                          </td>
                          <td className="py-2 pr-3 font-semibold text-gray-700">
                            {o.customer_name}
                          </td>
                          <td className="py-2 pr-3 text-gray-700">
                            {o.currency === "USD"
                              ? `$${Number(o.total).toFixed(2)}`
                              : `${Math.round(Number(o.total)).toLocaleString()} ل.ل`}
                          </td>
                          <td className="py-2 pr-3">
                            <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-700">
                              {lang === "ar" ? st.ar : st.en}
                            </span>
                          </td>
                          <td className="py-2 pr-3 text-xs text-gray-500">
                            {fmtDate(o.created_at)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
