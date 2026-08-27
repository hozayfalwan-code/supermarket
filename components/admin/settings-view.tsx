"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";

interface SettingsForm {
  store_name_ar: string;
  store_name_en: string;
  whatsapp_number: string;
  default_currency: string;
  default_language: string;
  delivery_enabled: boolean;
  working_hours_ar: string;
  working_hours_en: string;
  store_info_ar: string;
  store_info_en: string;
}

const defaults: SettingsForm = {
  store_name_ar: "سوبر ماركت علي شحادة",
  store_name_en: "Ali Shehada Supermarket",
  whatsapp_number: "+96170557556",
  default_currency: "USD",
  default_language: "ar",
  delivery_enabled: true,
  working_hours_ar: "يومياً 8 صباحاً - 11 مساءً",
  working_hours_en: "Daily 8 AM - 11 PM",
  store_info_ar: "",
  store_info_en: "",
};

export default function SettingsView() {
  const { lang } = useLocale();
  const [form, setForm] = useState<SettingsForm>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const inputCls =
    "w-full rounded-xl border border-gray-200 bg-gray-50 p-2.5 text-sm outline-none focus:border-primary-500 focus:bg-white";
  const labelCls = "mb-1 block text-xs font-semibold text-gray-500";

  useEffect(() => {
    let active = true;
    const supabase = createClient();
    supabase
      .from("settings")
      .select("*")
      .eq("id", 1)
      .single()
      .then(({ data }) => {
        if (active && data) {
          setForm({
            store_name_ar: data.store_name_ar ?? defaults.store_name_ar,
            store_name_en: data.store_name_en ?? defaults.store_name_en,
            whatsapp_number: data.whatsapp_number ?? defaults.whatsapp_number,
            default_currency: data.default_currency ?? defaults.default_currency,
            default_language: data.default_language ?? defaults.default_language,
            delivery_enabled: data.delivery_enabled ?? true,
            working_hours_ar: data.working_hours_ar ?? defaults.working_hours_ar,
            working_hours_en: data.working_hours_en ?? defaults.working_hours_en,
            store_info_ar: data.store_info_ar ?? "",
            store_info_en: data.store_info_en ?? "",
          });
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    const supabase = createClient();
    const { error } = await supabase
      .from("settings")
      .update({
        store_name_ar: form.store_name_ar,
        store_name_en: form.store_name_en,
        whatsapp_number: form.whatsapp_number,
        default_currency: form.default_currency,
        default_language: form.default_language,
        delivery_enabled: form.delivery_enabled,
        working_hours_ar: form.working_hours_ar,
        working_hours_en: form.working_hours_en,
        store_info_ar: form.store_info_ar,
        store_info_en: form.store_info_en,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);
    setSaving(false);
    setMsg(
      error
        ? L("حدث خطأ أثناء الحفظ", "Error saving")
        : L("تم الحفظ بنجاح", "Saved successfully")
    );
    setTimeout(() => setMsg(""), 2500);
  };

  return (
    <div className="max-w-3xl">
      <h1 className="mb-5 text-2xl font-extrabold text-gray-800">
        {L("الإعدادات", "Settings")}
      </h1>

      {loading ? (
        <p className="text-gray-400">{L("جارٍ التحميل...", "Loading...")}</p>
      ) : (
        <form onSubmit={save} className="space-y-5">
          {msg && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              {msg}
            </div>
          )}

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-bold text-gray-800">
              {L("اسم المتجر", "Store Name")}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>{L("الاسم (عربي)", "Name (AR)")}</label>
                <input className={inputCls} value={form.store_name_ar} onChange={(e) => setForm({ ...form, store_name_ar: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>{L("الاسم (English)", "Name (EN)")}</label>
                <input className={inputCls} value={form.store_name_en} onChange={(e) => setForm({ ...form, store_name_en: e.target.value })} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-bold text-gray-800">{L("الواتساب", "WhatsApp")}</h2>
            <div>
              <label className={labelCls}>{L("رقم الواتساب", "WhatsApp Number")}</label>
              <input className={inputCls} value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} placeholder="+96170557556" />
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-bold text-gray-800">{L("الافتراضيات", "Defaults")}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>{L("العملة الافتراضية", "Default Currency")}</label>
                <select className={inputCls} value={form.default_currency} onChange={(e) => setForm({ ...form, default_currency: e.target.value })}>
                  <option value="USD">USD</option>
                  <option value="LBP">LBP</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>{L("اللغة الافتراضية", "Default Language")}</label>
                <select className={inputCls} value={form.default_language} onChange={(e) => setForm({ ...form, default_language: e.target.value })}>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
            <label className="mt-3 flex items-center gap-2 rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-600">
              <input type="checkbox" checked={form.delivery_enabled} onChange={(e) => setForm({ ...form, delivery_enabled: e.target.checked })} className="h-4 w-4 accent-primary-600" />
              {L("تفعيل التوصيل", "Enable Delivery")}
            </label>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-bold text-gray-800">{L("أوقات العمل", "Working Hours")}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>{L("(عربي)", "(AR)")}</label>
                <input className={inputCls} value={form.working_hours_ar} onChange={(e) => setForm({ ...form, working_hours_ar: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>{L("(English)", "(EN)")}</label>
                <input className={inputCls} value={form.working_hours_en} onChange={(e) => setForm({ ...form, working_hours_en: e.target.value })} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="mb-3 font-bold text-gray-800">{L("معلومات المتجر", "Store Info")}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>{L("(عربي)", "(AR)")}</label>
                <textarea rows={3} className={inputCls} value={form.store_info_ar} onChange={(e) => setForm({ ...form, store_info_ar: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>{L("(English)", "(EN)")}</label>
                <textarea rows={3} className={inputCls} value={form.store_info_en} onChange={(e) => setForm({ ...form, store_info_en: e.target.value })} />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow hover:bg-primary-700 disabled:opacity-40"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? L("جارٍ الحفظ...", "Saving...") : L("حفظ الإعدادات", "Save Settings")}
          </button>
        </form>
      )}
    </div>
  );
}
