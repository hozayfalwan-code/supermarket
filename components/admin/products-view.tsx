"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  X,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import type { Product, Category } from "@/lib/types";

interface FormState {
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  price_usd: string;
  price_lbp: string;
  unit_ar: string;
  unit_en: string;
  category_id: string;
  is_available: boolean;
  is_featured: boolean;
  is_new: boolean;
  is_best_seller: boolean;
}

const emptyForm: FormState = {
  name_ar: "",
  name_en: "",
  description_ar: "",
  description_en: "",
  price_usd: "0",
  price_lbp: "0",
  unit_ar: "1",
  unit_en: "",
  category_id: "",
  is_available: true,
  is_featured: false,
  is_new: false,
  is_best_seller: false,
};

export default function ProductsView() {
  const { lang, dir } = useLocale();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const load = async () => {
    setLoading(true);
    const supabase = createClient();
    const [p, c] = await Promise.all([
      supabase.from("products").select("*, category:categories(*)").order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("sort_order", { ascending: true }),
    ]);
    setProducts((p.data as Product[]) ?? []);
    setCategories((c.data as Category[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inputCls =
    "w-full rounded-xl border border-gray-200 bg-gray-50 p-2.5 text-sm outline-none focus:border-primary-500 focus:bg-white";
  const labelCls = "mb-1 block text-xs font-semibold text-gray-500";

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name_ar: p.name_ar,
      name_en: p.name_en,
      description_ar: p.description_ar ?? "",
      description_en: p.description_en ?? "",
      price_usd: String(p.price_usd),
      price_lbp: String(p.price_lbp),
      unit_ar: p.unit_ar,
      unit_en: p.unit_en,
      category_id: p.category_id ?? "",
      is_available: p.is_available,
      is_featured: p.is_featured,
      is_new: p.is_new,
      is_best_seller: p.is_best_seller,
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const toggleAvailability = async (p: Product) => {
    const supabase = createClient();
    await supabase
      .from("products")
      .update({ is_available: !p.is_available })
      .eq("id", p.id);
    load();
  };

  const deleteProduct = async (p: Product) => {
    if (!confirm(L("هل أنت متأكد من حذف هذا المنتج؟", "Delete this product?")))
      return;
    const supabase = createClient();
    await supabase.from("products").delete().eq("id", p.id);
    load();
  };

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return null;
    const supabase = createClient();
    const ext = imageFile.name.split(".").pop() || "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage
      .from("product-images")
      .upload(path, imageFile, { cacheControl: "3600", upsert: false });
    if (error) throw error;
    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    return data.publicUrl;
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const supabase = createClient();
      let image_url: string | null = editingId
        ? products.find((p) => p.id === editingId)?.image_url ?? null
        : null;
      const uploaded = await uploadImage();
      if (uploaded) image_url = uploaded;

      const payload = {
        name_ar: form.name_ar,
        name_en: form.name_en,
        description_ar: form.description_ar,
        description_en: form.description_en,
        price_usd: parseFloat(form.price_usd) || 0,
        price_lbp: parseFloat(form.price_lbp) || 0,
        unit_ar: form.unit_ar,
        unit_en: form.unit_en,
        category_id: form.category_id || null,
        is_available: form.is_available,
        is_featured: form.is_featured,
        is_new: form.is_new,
        is_best_seller: form.is_best_seller,
        image_url,
        updated_at: new Date().toISOString(),
      };

      if (editingId) {
        await supabase.from("products").update(payload).eq("id", editingId);
      } else {
        await supabase.from("products").insert(payload);
      }
      setModalOpen(false);
      load();
    } catch (err) {
      console.error(err);
      setMsg(L("حدث خطأ أثناء الحفظ", "Error saving product"));
    } finally {
      setSaving(false);
    }
  };

  const flagInput = (key: keyof Pick<FormState, "is_available" | "is_featured" | "is_new" | "is_best_seller">, labelAr: string, labelEn: string) => (
    <label className="flex items-center gap-2 rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-600">
      <input
        type="checkbox"
        checked={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.checked }))}
        className="h-4 w-4 accent-primary-600"
      />
      {L(labelAr, labelEn)}
    </label>
  );

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gray-800">
          {L("المنتجات", "Products")}
        </h1>
        <button
          onClick={openNew}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700"
        >
          <Plus size={18} />
          {L("إضافة منتج", "Add Product")}
        </button>
      </div>

      {msg && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {msg}
        </div>
      )}

      {loading ? (
        <p className="text-gray-400">{L("جارٍ التحميل...", "Loading...")}</p>
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-400">
          {L("لا توجد منتجات", "No products")}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="px-4 py-3 font-semibold">{L("المنتج", "Product")}</th>
                <th className="px-4 py-3 font-semibold">{L("التصنيف", "Category")}</th>
                <th className="px-4 py-3 font-semibold">USD</th>
                <th className="px-4 py-3 font-semibold">LBP</th>
                <th className="px-4 py-3 font-semibold">{L("الحالة", "Status")}</th>
                <th className="px-4 py-3 font-semibold">{L("إجراءات", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-gray-50">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      {p.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.image_url} alt="" className="h-9 w-9 rounded-lg object-cover" />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-100 text-sm">
                          🛒
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-gray-800">{p.name_ar}</p>
                        <p className="text-xs text-gray-400">{p.name_en}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-gray-600">
                    {p.category ? (lang === "ar" ? p.category.name_ar : p.category.name_en) : "—"}
                  </td>
                  <td className="px-4 py-2.5 text-gray-700">${Number(p.price_usd).toFixed(2)}</td>
                  <td className="px-4 py-2.5 text-gray-700">{Math.round(Number(p.price_lbp)).toLocaleString()}</td>
                  <td className="px-4 py-2.5">
                    <button
                      onClick={() => toggleAvailability(p)}
                      className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                        p.is_available
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {p.is_available ? <Eye size={12} /> : <EyeOff size={12} />}
                      {p.is_available ? L("متوفر", "Available") : L("غير متوفر", "Unavailable")}
                    </button>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEdit(p)}
                        className="rounded-lg p-1.5 text-primary-600 hover:bg-primary-50"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deleteProduct(p)}
                        className="rounded-lg p-1.5 text-red-500 hover:bg-red-50"
                      >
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

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-3xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-extrabold text-gray-800">
                {editingId ? L("تعديل منتج", "Edit Product") : L("إضافة منتج", "Add Product")}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={save} className="space-y-3 overflow-y-auto p-4">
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
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>{L("الوصف (عربي)", "Description (AR)")}</label>
                  <textarea className={inputCls} rows={2} value={form.description_ar} onChange={(e) => setForm({ ...form, description_ar: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>{L("الوصف (English)", "Description (EN)")}</label>
                  <textarea className={inputCls} rows={2} value={form.description_en} onChange={(e) => setForm({ ...form, description_en: e.target.value })} />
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>{L("الوحدة (عربي)", "Unit (AR)")}</label>
                  <input className={inputCls} value={form.unit_ar} onChange={(e) => setForm({ ...form, unit_ar: e.target.value })} placeholder="1 كغ" />
                </div>
                <div>
                  <label className={labelCls}>{L("الوحدة (English)", "Unit (EN)")}</label>
                  <input className={inputCls} value={form.unit_en} onChange={(e) => setForm({ ...form, unit_en: e.target.value })} placeholder="1 KG" />
                </div>
              </div>
              <div>
                <label className={labelCls}>{L("التصنيف", "Category")}</label>
                <select className={inputCls} value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
                  <option value="">{L("بدون تصنيف", "No category")}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === "ar" ? c.name_ar : c.name_en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>{L("الصورة", "Image")}</label>
                <input
                  type="file"
                  accept="image/*"
                  className={inputCls}
                  onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                />
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" dir="ltr">
                {flagInput("is_available", "متوفر", "Available")}
                {flagInput("is_featured", "مميز", "Featured")}
                {flagInput("is_new", "جديد", "New")}
                {flagInput("is_best_seller", "الأكثر طلباً", "Best seller")}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  {L("إلغاء", "Cancel")}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700 disabled:opacity-40"
                >
                  {saving && <Loader2 size={16} className="animate-spin" />}
                  {saving ? L("جارٍ الحفظ...", "Saving...") : L("حفظ", "Save")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
