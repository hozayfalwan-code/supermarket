"use client";

import { useEffect, useState } from "react";
import { RefreshCw, MessageCircle, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import { formatPrice } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Order, OrderItem, DeliveryZone } from "@/lib/types";

interface OrderRow extends Order {
  delivery_zone?: DeliveryZone | null;
  items?: OrderItem[];
}

const statuses = ["new", "processing", "delivered", "cancelled"];
const statusLabels: Record<string, { ar: string; en: string }> = {
  new: { ar: "جديد", en: "New" },
  processing: { ar: "قيد التجهيز", en: "Processing" },
  delivered: { ar: "تم التوصيل", en: "Delivered" },
  cancelled: { ar: "ملغي", en: "Cancelled" },
};

export default function OrdersView() {
  const { lang } = useLocale();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<OrderRow | null>(null);
  const [msg, setMsg] = useState("");
  const [phone, setPhone] = useState("+96170557556");
  const [storeName, setStoreName] = useState(
    "سوبر ماركت علي شحادة"
  );

  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const load = async () => {
    setLoading(true);
    const supabase = createClient();
    const [s, o] = await Promise.all([
      supabase.from("settings").select("*").eq("id", 1).single(),
      supabase
        .from("orders")
        .select("*, delivery_zone:delivery_zones(*), items:order_items(*)")
        .order("created_at", { ascending: false }),
    ]);
    if (s.data?.whatsapp_number) setPhone(s.data.whatsapp_number);
    if (s.data?.store_name_ar) setStoreName(s.data.store_name_ar);
    if (o.error) {
      setMsg(L("لا يمكن تحميل الطلبات", "Could not load orders"));
    }
    setOrders((o.data as OrderRow[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setStatus = async (id: string, status: string) => {
    const supabase = createClient();
    await supabase.from("orders").update({ status }).eq("id", id);
    load();
    if (selected?.id === id) {
      setSelected((s) => (s ? { ...s, status } : s));
    }
  };

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString(lang === "ar" ? "ar-SY" : "en-GB", {
      dateStyle: "short",
      timeStyle: "short",
    });

  const openWhatsApp = (o: OrderRow) => {
    const items = (o.items ?? []).map((it) => ({
      product: {
        id: it.product_id ?? "",
        name_ar: it.product_name_ar,
        name_en: it.product_name_en,
        price_usd: it.unit_price,
        price_lbp: it.unit_price,
      } as any,
      quantity: it.quantity,
    }));
    const currency = (o.currency as "USD") || "USD";
    const waUrl = buildWhatsAppUrl(phone, {
      orderNumber: o.id.slice(-4).toUpperCase(),
      customerName: o.customer_name,
      customerAddress: o.customer_address,
      zone: o.delivery_zone ?? null,
      note: o.note ?? "",
      items: items as any,
      currency,
      subtotal: o.subtotal,
      deliveryFee: o.delivery_fee,
      total: o.total,
      storeName,
    });
    window.open(waUrl, "_blank");
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gray-800">{L("الطلبات", "Orders")}</h1>
        <button onClick={load} className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50">
          <RefreshCw size={16} />
          {L("تحديث", "Refresh")}
        </button>
      </div>

      {msg && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{msg}</div>
      )}

      {loading ? (
        <p className="text-gray-400">{L("جارٍ التحميل...", "Loading...")}</p>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-400">
          {L("لا توجد طلبات", "No orders")}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">{L("الاسم", "Name")}</th>
                <th className="px-4 py-3 font-semibold">{L("العنوان", "Address")}</th>
                <th className="px-4 py-3 font-semibold">{L("المنطقة", "Zone")}</th>
                <th className="px-4 py-3 font-semibold">{L("الإجمالي", "Total")}</th>
                <th className="px-4 py-3 font-semibold">{L("التاريخ", "Date")}</th>
                <th className="px-4 py-3 font-semibold">{L("الحالة", "Status")}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const st = statusLabels[o.status] ?? { ar: o.status, en: o.status };
                return (
                  <tr key={o.id} onClick={() => setSelected(o)} className="cursor-pointer border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-2.5 font-bold text-primary-700">#{o.id.slice(-4).toUpperCase()}</td>
                    <td className="px-4 py-2.5 font-semibold text-gray-700">{o.customer_name}</td>
                    <td className="max-w-[180px] truncate px-4 py-2.5 text-gray-600">{o.customer_address}</td>
                    <td className="px-4 py-2.5 text-gray-600">
                      {o.delivery_zone ? (lang === "ar" ? o.delivery_zone.name_ar : o.delivery_zone.name_en) : "—"}
                    </td>
                    <td className="px-4 py-2.5 font-bold text-gray-800">{formatPrice(o.total, o.currency as any, lang)}</td>
                    <td className="px-4 py-2.5 text-xs text-gray-500">{fmtDate(o.created_at)}</td>
                    <td className="px-4 py-2.5">
                      <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-700">
                        {lang === "ar" ? st.ar : st.en}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-3xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-extrabold text-gray-800">
                {L("الطلب رقم", "Order")} #{selected.id.slice(-4).toUpperCase()}
              </h2>
              <button onClick={() => setSelected(null)} className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-gray-400">{L("الزبون", "Customer")}</p>
                  <p className="font-semibold text-gray-800">{selected.customer_name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">{L("التاريخ", "Date")}</p>
                  <p className="font-semibold text-gray-800">{fmtDate(selected.created_at)}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-gray-400">{L("العنوان", "Address")}</p>
                  <p className="font-semibold text-gray-800">{selected.customer_address}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">{L("المنطقة", "Zone")}</p>
                  <p className="font-semibold text-gray-800">
                    {selected.delivery_zone ? (lang === "ar" ? selected.delivery_zone.name_ar : selected.delivery_zone.name_en) : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">{L("الملاحظات", "Notes")}</p>
                  <p className="font-semibold text-gray-800">{selected.note || "—"}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-3">
                <p className="mb-2 text-sm font-bold text-gray-600">{L("المنتجات", "Items")}</p>
                {(selected.items ?? []).map((it) => (
                  <div key={it.id} className="flex items-center justify-between py-1 text-sm">
                    <span className="text-gray-700">
                      {lang === "ar" ? it.product_name_ar : it.product_name_en}
                      <span className="ml-1 text-xs text-gray-400">× {it.quantity}</span>
                    </span>
                    <span className="font-semibold text-gray-700">
                      {formatPrice(it.total_price, selected.currency as any, lang)}
                    </span>
                  </div>
                ))}
                <div className="mt-2 space-y-1 border-t border-gray-200 pt-2 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>{L("المجموع الفرعي", "Subtotal")}</span>
                    <span>{formatPrice(selected.subtotal, selected.currency as any, lang)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>{L("التوصيل", "Delivery")}</span>
                    <span>{formatPrice(selected.delivery_fee, selected.currency as any, lang)}</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-gray-800">
                    <span>{L("الإجمالي", "Total")}</span>
                    <span>{formatPrice(selected.total, selected.currency as any, lang)}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-gray-600">{L("الحالة", "Status")}</p>
                <div className="grid grid-cols-2 gap-2">
                  {statuses.map((s) => {
                    const lbl = statusLabels[s];
                    const active = selected.status === s;
                    return (
                      <button
                        key={s}
                        onClick={() => setStatus(selected.id, s)}
                        className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                          active
                            ? "border-primary-600 bg-primary-600 text-white"
                            : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {lang === "ar" ? lbl.ar : lbl.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => openWhatsApp(selected)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-500 py-3 font-bold text-white shadow hover:bg-green-600"
              >
                <MessageCircle size={18} />
                {L("فتح واتساب", "Open WhatsApp")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
