"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, X, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import type { DeliveryZone } from "@/lib/types";

interface FormState {
  name_ar: string;
  name_en: string;
  price_usd: string;
  price_lbp: string;
  sort_order: string;
  is_active: boolean;
}

const emptyForm: FormState = {
  name_ar: "",
  name_en: "",
  price_usd: "0",
  price_lbp: "0",
  sort_order: "0",
  is_active: true,
};

export default function ZonesView() {
  const { lang } = useLocale();
  const [zones, setZones] = useState<DeliveryZone[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);

  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const load = async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("delivery_zones")
      .select("*")
      .order("sort_order", { ascending: true });
    setZones((data as DeliveryZone[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inputCls =
    "w-full rounded-xl border border-gray-200 bg-gray-50 p-2.5 text-sm outline-none focus:border-primary-500 focus:bg-white";
  const labelCls = "mb-1 block text-xs font-semibold text-gray-500";

  const toggleActive = async (z: DeliveryZone) => {
    const supabase = createClient();
    await supabase.from("delivery_zones").update({ is_active: !z.is_active }).eq("id", z.id);
    load();
  };

  const deleteZone = async (z: DeliveryZone) => {
    if (!confirm(L("حذف هذه المنطقة؟", "Delete this zone?"))) return;
    const supabase = createClient();
    await supabase.from("delivery_zones").delete().eq("id", z.id);
    load();
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    const payload = {
      name_ar: form.name_ar,
      name_en: form.name_en,
      price_usd: parseFloat(form.price_usd) || 0,
      price_lbp: parseFloat(form.price_lbp) || 0,
      sort_order: parseInt(form.sort_order) || 0,
      is_active: form.is_active,
    };
    if (editingId) {
      await supabase.from("delivery_zones").update(payload).eq("id", editingId);
    } else {
      await supabase.from("delivery_zones").insert(payload);
    }
    setModalOpen(false);
    setSaving(false);
    load();
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gray-800">{L("مناطق التوصيل", "Delivery Zones")}</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setForm(emptyForm);
            setModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700"
        >
          <Plus size={18} />
          {L("إضافة منطقة", "Add Zone")}
        </button>
      </div>

      {loading ? (
        <p className="text-gray-400">{L("جارٍ التحميل...", "Loading...")}</p>
      ) : zones.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-400">
          {L("لا توجد مناطق", "No zones")}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="px-4 py-3 font-semibold">{L("المنطقة", "Zone")}</th>
                <th className="px-4 py-3 font-semibold">USD</th>
                <th className="px-4 py-3 font-semibold">LBP</th>
                <th className="px-4 py-3 font-semibold">{L("الترتيب", "Order")}</th>
                <th className="px-4 py-3 font-semibold">{L("الحالة", "Status")}</th>
                <th className="px-4 py-3 font-semibold">{L("إجراءات", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {zones.map((z) => (
                <tr key={z.id} className="border-b border-gray-50">
                  <td className="px-4 py-2.5">
                    <p className="font-bold text-gray-800">{z.name_ar}</p>
                    <p className="text-xs text-gray-400">{z.name_en}</p>
                  </td>
                  <td className="px-4 py-2.5 text-gray-700">${Number(z.price_usd).toFixed(2)}</td>
                  <td className="px-4 py-2.5 text-gray-700">{Math.round(Number(z.price_lbp)).toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-gray-600">{z.sort_order}</td>
                  <td className="px-4 py-2.5">
                    <button
                      onClick={() => toggleActive(z)}
                      className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                        z.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {z.is_active ? <Eye size={12} /> : <EyeOff size={12} />}
                      {z.is_active ? L("مفعل", "Active") : L("معطل", "Inactive")}
                    </button>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingId(z.id);
                          setForm({
                            name_ar: z.name_ar,
                            name_en: z.name_en,
                            price_usd: String(z.price_usd),
                            price_lbp: String(z.price_lbp),
                            sort_order: String(z.sort_order),
                            is_active: z.is_active,
                          });
                          setModalOpen(true);
                        }}
                        className="rounded-lg p-1.5 text-primary-600 hover:bg-primary-50"
                      >
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => deleteZone(z)} className="rounded-lg p-1.5 text-red-500 hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-gray-800">
                {editingId ? L("تعديل منطقة", "Edit Zone") : L("إضافة منطقة", "Add Zone")}
              </h2>
              <button onClick={() => setModalOpen(false)} className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={save} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{L("الاسم (عربي)", "Name (AR)")}</label>
                  <input className={inputCls} value={form.name_ar} onChange={(e) => setForm({ ...form, name_ar: e.target.value })} required />
                </div>
                <div>
                  <label className={labelCls}>{L("الاسم (English)", "Name (EN)")}</label>
                  <input className={inputCls} value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>{L("السعر USD", "Price USD")}</label>
                  <input type="number" step="0.01" className={inputCls} value={form.price_usd} onChange={(e) => setForm({ ...form, price_usd: e.target.value })} required />
                </div>
                <div>
                  <label className={labelCls}>{L("السعر LBP", "Price LBP")}</label>
                  <input type="number" className={inputCls} value={form.price_lbp} onChange={(e) => setForm({ ...form, price_lbp: e.target.value })} required />
                </div>
              </div>
              <div>
                <label className={labelCls}>{L("الترتيب", "Sort Order")}</label>
                <input type="number" className={inputCls} value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
              </div>
              <label className="flex items-center gap-2 rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-600">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="h-4 w-4 accent-primary-600" />
                {L("مفعلة", "Active")}
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50">
                  {L("إلغاء", "Cancel")}
                </button>
                <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700 disabled:opacity-40">
                  {saving && <Loader2 size={16} className="animate-spin" />}
                  {L("حفظ", "Save")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
