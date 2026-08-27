"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  MapPin,
  Truck,
  StickyNote,
  ShoppingBasket,
  AlertCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import { tr, formatPrice } from "@/lib/i18n";
import {
  useCartStore,
  getZonePrice,
  getProductPrice,
} from "@/lib/cart-store";
import { createOrder } from "@/lib/order";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { DeliveryZone, Settings } from "@/lib/types";

export default function CheckoutView({
  settings,
}: {
  settings: Settings | null;
}) {
  const { lang, dir } = useLocale();
  const router = useRouter();
  const { items, currency, deliveryZoneId, setDeliveryZone, clear } =
    useCartStore();
  const [zones, setZones] = useState<DeliveryZone[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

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

  const zone = zones.find((z) => z.id === deliveryZoneId) ?? null;
  const subtotal = items.reduce(
    (sum, i) => sum + getProductPrice(i.product, currency) * i.quantity,
    0
  );
  const deliveryFee = zone ? getZonePrice(zone, currency) : 0;
  const total = subtotal + deliveryFee;

  const storeName =
    lang === "ar"
      ? settings?.store_name_ar ?? "سوبر ماركت علي شحادة"
      : settings?.store_name_en ?? "Ali Shehada Supermarket";
  const phone = settings?.whatsapp_number ?? "+96170557556";

  const validate = () => {
    const errs: string[] = [];
    if (!name.trim()) errs.push(tr("name", lang));
    if (!address.trim()) errs.push(tr("address", lang));
    if (!deliveryZoneId) errs.push(tr("deliveryZone", lang));
    setErrors(errs);
    return errs.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const orderCreated = await createOrder({
        customerName: name.trim(),
        customerAddress: address.trim(),
        deliveryZoneId,
        note: note.trim(),
        currency,
        subtotal,
        deliveryFee,
        total,
        items: items.map((it) => ({
          item: it,
          unitPrice: getProductPrice(it.product, currency),
          lineTotal: getProductPrice(it.product, currency) * it.quantity,
        })),
      });

      // فتح الواتساب برسالة جاهزة
      const waUrl = buildWhatsAppUrl(phone, {
        orderNumber: orderCreated.orderNumber,
        customerName: name.trim(),
        customerAddress: address.trim(),
        zone,
        note: note.trim(),
        items,
        currency,
        subtotal,
        deliveryFee,
        total,
        storeName,
      });

      window.open(waUrl, "_blank");

      // إفراغ السلة بعد النجاح
      clear();

      // عرض رسالة نجاح
      window.alert(
        lang === "ar"
          ? `تم إنشاء طلبك بنجاح! رقم الطلب: #${orderCreated.orderNumber}. تم فتح الواتساب لإرسال طلبك.`
          : `Your order was created! Order #${orderCreated.orderNumber}. WhatsApp has been opened to send your order.`
      );
      router.push("/");
    } catch (err) {
      setErrors([tr("orderFailed", lang)]);
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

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

  const inputCls =
    "w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none focus:border-primary-500 focus:bg-white";

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 md:pb-10">
      <h1 className="mt-6 mb-4 flex items-center gap-2 text-2xl font-extrabold text-gray-800">
        <ShoppingBasket className="text-primary-600" size={24} />
        {tr("checkout", lang)}
      </h1>

      {errors.length > 0 && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <div className="mb-1 flex items-center gap-2 font-bold">
            <AlertCircle size={16} />
            {lang === "ar" ? "يرجى إكمال الحقول التالية:" : "Please complete:"}
          </div>
          <ul className="list-inside list-disc space-y-0.5">
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid gap-6 md:grid-cols-5"
      >
        {/* Customer form */}
        <div className="space-y-4 md:col-span-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-600">
              <User className="text-primary-600" size={18} />
              {tr("customerInfo", lang)}
            </h2>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-500">
                  {tr("name", lang)} *
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={tr("namePlaceholder", lang)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-gray-500">
                  <MapPin size={13} />
                  {tr("address", lang)} *
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={tr("addressPlaceholder", lang)}
                  rows={2}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-600">
              <Truck className="text-primary-600" size={18} />
              {tr("deliveryZone", lang)} *
            </h2>
            <select
              value={deliveryZoneId ?? ""}
              onChange={(e) => setDeliveryZone(e.target.value || null)}
              className={inputCls}
            >
              <option value="">{tr("selectZone", lang)}</option>
              {zones.map((z) => (
                <option key={z.id} value={z.id}>
                  {lang === "ar" ? z.name_ar : z.name_en} —{" "}
                  {formatPrice(getZonePrice(z, currency), currency, lang)}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-600">
              <StickyNote className="text-primary-600" size={18} />
              {tr("note", lang)}
            </h2>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={lang === "ar" ? "أي ملاحظات إضافية..." : "Any extra notes..."}
              rows={2}
              className={inputCls}
            />
          </div>
        </div>

        {/* Review / summary */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:col-span-2 md:self-start">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-600">
            <ShoppingBasket className="text-primary-600" size={18} />
            {tr("reviewOrder", lang)}
          </h2>

          <div className="mb-3 max-h-60 space-y-2 overflow-y-auto pr-1">
            {items.map((it) => {
              const price = getProductPrice(it.product, currency);
              return (
                <div
                  key={it.product.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="font-semibold text-gray-700">
                    {lang === "ar" ? it.product.name_ar : it.product.name_en}
                    <span className="ml-1 text-xs text-gray-400">
                      × {it.quantity}
                    </span>
                  </span>
                  <span className="text-primary-700">
                    {formatPrice(price * it.quantity, currency, lang)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-1 border-t border-gray-100 pt-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>{tr("subtotal", lang)}</span>
              <span className="font-semibold">
                {formatPrice(subtotal, currency, lang)}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>{tr("delivery", lang)}</span>
              <span className="font-semibold">
                {zone
                  ? formatPrice(deliveryFee, currency, lang)
                  : "—"}
              </span>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-extrabold text-gray-800">
              <span>{tr("total", lang)}</span>
              <span className="text-primary-700">
                {formatPrice(total, currency, lang)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-green-500 py-4 text-base font-bold text-white shadow-lg transition hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {submitting ? tr("loading", lang) : tr("sendWhatsApp", lang)}
          </button>
        </div>
      </form>
    </main>
  );
}
