"use client";

import { useEffect, useState } from "react";
import { Truck, MapPin, Clock, MessageCircle, Phone } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import WhatsAppButton from "@/components/whatsapp-button";
import { buildWhatsAppUrl, normalizePhone } from "@/lib/whatsapp";
import type { DeliveryZone, Settings } from "@/lib/types";

export default function AboutView({ settings }: { settings: Settings | null }) {
  const { lang } = useLocale();
  const [zones, setZones] = useState<DeliveryZone[]>([]);
  const [contactPhone, setContactPhone] = useState("");

  const storeName =
    lang === "ar"
      ? settings?.store_name_ar ?? "سوبر ماركت علي شحادة"
      : settings?.store_name_en ?? "Ali Shehada Supermarket";
  const phone = settings?.whatsapp_number ?? "+96170557556";
  const workingHours =
    lang === "ar"
      ? settings?.working_hours_ar ?? "يومياً 8 صباحاً - 11 مساءً"
      : settings?.working_hours_en ?? "Daily 8 AM - 11 PM";
  const storeInfo =
    lang === "ar" ? settings?.store_info_ar : settings?.store_info_en;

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
    try {
      const num = normalizePhone(phone);
      setContactPhone(`+${num}`);
    } catch {
      /* ignore */
    }
    return () => {
      active = false;
    };
  }, [phone]);

  const waHref = buildWhatsAppUrl(phone, {
    orderNumber: "",
    customerName: "",
    customerAddress: "",
    zone: null,
    note: lang === "ar" ? "مرحباً، لدي استفسار" : "Hello, I have an inquiry",
    items: [],
    currency: "USD",
    subtotal: 0,
    deliveryFee: 0,
    total: 0,
    storeName,
  });

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 md:pb-10">
      <div className="mt-6 mb-6 text-center">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 text-3xl text-white">
          🛒
        </div>
        <h1 className="text-2xl font-extrabold text-gray-800">{storeName}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {lang === "ar"
            ? "تسوق أونلاين مع توصيل سريع"
            : "Shop online with fast delivery"}
        </p>
      </div>

      {storeInfo && (
        <div className="mb-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm leading-relaxed text-gray-600">{storeInfo}</p>
        </div>
      )}

      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm">
          <Truck className="mx-auto mb-2 text-primary-600" size={26} />
          <p className="text-sm font-semibold text-gray-700">
            {lang === "ar" ? "توصيل سريع" : "Fast Delivery"}
          </p>
          <p className="text-xs text-gray-500">
            {lang === "ar" ? "إلى باب منزلك" : "To your door"}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm">
          <Clock className="mx-auto mb-2 text-primary-600" size={26} />
          <p className="text-sm font-semibold text-gray-700">
            {lang === "ar" ? "أوقات العمل" : "Working Hours"}
          </p>
          <p className="text-xs text-gray-500">{workingHours}</p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm">
          <Phone className="mx-auto mb-2 text-primary-600" size={26} />
          <p className="text-sm font-semibold text-gray-700">
            {lang === "ar" ? "التواصل" : "Contact"}
          </p>
          <p className="text-xs text-gray-500">{contactPhone}</p>
        </div>
      </div>

      <div className="mb-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="mb-3 flex items-center gap-2 font-bold text-gray-800">
          <MapPin className="text-primary-600" size={20} />
          {lang === "ar" ? "مناطق التوصيل" : "Delivery Zones"}
        </h2>
        <ul className="space-y-2">
          {zones.map((z) => (
            <li
              key={z.id}
              className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2 text-sm"
            >
              <span className="font-semibold text-gray-700">
                {lang === "ar" ? z.name_ar : z.name_en}
              </span>
              <span className="text-primary-700">
                ${Number(z.price_usd).toFixed(2)}
              </span>
            </li>
          ))}
          {zones.length === 0 && (
            <li className="text-sm text-gray-400">
              {lang === "ar" ? "لا توجد مناطق محددة حالياً" : "No zones yet"}
            </li>
          )}
        </ul>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm">
        <p className="mb-3 text-sm text-gray-500">
          {lang === "ar"
            ? "لأي استفسار أو طلب تواصل معنا عبر الواتساب"
            : "For any inquiry or order, contact us on WhatsApp"}
        </p>
        <WhatsAppButton href={waHref} />
      </div>
    </main>
  );
}
