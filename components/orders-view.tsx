"use client";

import { MessageCircle, Info, Truck, Receipt } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";
import { normalizePhone, buildWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/whatsapp-button";
import type { Settings } from "@/lib/types";

export default function OrdersView({ settings }: { settings: Settings | null }) {
  const { lang } = useLocale();
  const phone = settings?.whatsapp_number ?? "+96170557556";
  const storeName =
    lang === "ar"
      ? settings?.store_name_ar ?? "سوبر ماركت علي شحادة"
      : settings?.store_name_en ?? "Ali Shehada Supermarket";

  const whatsappHref = buildWhatsAppUrl(phone, {
    orderNumber: "QUEST",
    customerName: "",
    customerAddress: "",
    zone: null,
    note: `أرغب بمتابعة طلبي - ${storeName}`,
    items: [],
    currency: "USD",
    subtotal: 0,
    deliveryFee: 0,
    total: 0,
    storeName,
  });

  return (
    <main className="mx-auto max-w-2xl px-4 pb-24 md:pb-10">
      <h1 className="mt-6 mb-4 flex items-center gap-2 text-2xl font-extrabold text-gray-800">
        <Receipt className="text-primary-600" size={24} />
        {tr("orders", lang)}
      </h1>

      <div className="space-y-4">
        <div className="rounded-2xl border border-primary-100 bg-primary-50 p-5">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 shrink-0 text-primary-600" size={22} />
            <p className="text-sm leading-relaxed text-primary-900">
              {lang === "ar"
                ? `طلبك محفوظ في المتجر. لمتابعة حالة طلبك أو الاستفسار عنه، يرجى التواصل معنا مباشرة عبر الواتساب وإرسال رقم الطلب الموجود في رسالة تأكيد الطلب.`
                : `Your order is saved at the store. To track your order or ask about it, contact us directly on WhatsApp and send the order number from your confirmation message.`}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <Truck className="mb-2 text-primary-600" size={28} />
            <h2 className="mb-1 font-bold text-gray-800">
              {lang === "ar" ? "توصيل سريع" : "Fast Delivery"}
            </h2>
            <p className="text-sm text-gray-500">
              {lang === "ar"
                ? "نوصّل طلبك حتى باب منزلك خلال وقت قصير."
                : "We deliver your order to your door quickly."}
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <MessageCircle className="mb-2 text-green-500" size={28} />
            <h2 className="mb-1 font-bold text-gray-800">
              {lang === "ar" ? "متابعة عبر الواتساب" : "Track via WhatsApp"}
            </h2>
            <p className="text-sm text-gray-500">
              {lang === "ar"
                ? "اسألنا عن حالتك عبر الواتساب في أي وقت."
                : "Ask about your order on WhatsApp anytime."}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm">
          <p className="mb-3 text-sm text-gray-500">{normalizePhone(phone)}</p>
          <WhatsAppButton href={whatsappHref} />
        </div>
      </div>
    </main>
  );
}
