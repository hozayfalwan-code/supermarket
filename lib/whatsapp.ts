import type { CartItem, DeliveryZone } from "@/lib/types";

export interface BuildParams {
  orderNumber: string;
  customerName: string;
  customerAddress: string;
  zone: DeliveryZone | null;
  note: string;
  items: CartItem[];
  currency: "USD" | "LBP";
  subtotal: number;
  deliveryFee: number;
  total: number;
  storeName: string;
}

/** ينظف رقم الهاتف إلى صيغة رقمية دولية صالحة لـ wa.me */
export function normalizePhone(raw: string): string {
  return raw.replace(/[^0-9]/g, "");
}

/** يبني رسالة نصية للواتساب ثم يحولها إلى URL بترميز صحيح */
export function buildWhatsAppUrl(phone: string, p: BuildParams): string {
  const money = (n: number) =>
    p.currency === "USD"
      ? `$${Number(n).toFixed(2)}`
      : `${Math.round(Number(n)).toLocaleString("en-US")} L.L`;

  const lines: string[] = [];
  lines.push(`*طلب جديد - ${p.storeName}*`);
  lines.push(`*رقم الطلب:* #${p.orderNumber}`);
  lines.push("");
  lines.push(`*الاسم:* ${p.customerName}`);
  lines.push(`*العنوان:* ${p.customerAddress}`);
  if (p.zone) lines.push(`*المنطقة:* ${p.zone.name_ar}`);
  lines.push("");
  lines.push("*المنتجات:*");
  p.items.forEach((item, idx) => {
    const unitPrice =
      p.currency === "USD" ? item.product.price_usd : item.product.price_lbp;
    const itemTotal = unitPrice * item.quantity;
    lines.push(`${idx + 1}. ${item.product.name_ar} × ${item.quantity}`);
    lines.push(`      ${money(itemTotal)}`);
  });
  lines.push("");
  lines.push(`*المجموع الفرعي:* ${money(p.subtotal)}`);
  lines.push(`*التوصيل:* ${money(p.deliveryFee)}`);
  lines.push(`*الإجمالي:* ${money(p.total)}`);
  if (p.note && p.note.trim()) {
    lines.push("");
    lines.push("*ملاحظات:*");
    lines.push(p.note.trim());
  }

  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
