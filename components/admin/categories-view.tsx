"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, X, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";
import type { Category } from "@/lib/types";

interface FormState {
  name_ar: string;
  name_en: string;
  sort_order: string;
  is_active: boolean;
}

const emptyForm: FormState = { name_ar: "", name_en: "", sort_order: "0", is_active: true };

export default function CategoriesView() {
  const { lang } = useLocale();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const load = async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });
    setCategories((data as Category[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inputCls =
    "w-full rounded-xl border border-gray-200 bg-gray-50 p-2.5 text-sm outline-none focus:border-primary-500 focus:bg-white";
  const labelCls = "mb-1 block text-xs font-semibold text-gray-500";

  const toggleActive = async (c: Category) => {
    const supabase = createClient();
    await supabase.from("categories").update({ is_active: !c.is_active }).eq("id", c.id);
    load();
  };

  const deleteCategory = async (c: Category) => {
    if (!confirm(L("حذف هذا التصنيف؟", "Delete this category?"))) return;
    const supabase = createClient();
    await supabase.from("categories").delete().eq("id", c.id);
    load();
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    let image_url: string | null = editingId
      ? categories.find((c) => c.id === editingId)?.image_url ?? null
      : null;
    if (imageFile) {
      const ext = imageFile.name.split(".").pop() || "jpg";
      const path = `cat-${Date.now()}.${ext}`;
      const { error } = await supabase.storage
        .from("product-images")
        .upload(path, imageFile, { cacheControl: "3600" });
      if (!error) {
        const { data } = supabase.storage.from("product-images").getPublicUrl(path);
        image_url = data.publicUrl;
      }
    }
    const payload = {
      name_ar: form.name_ar,
      name_en: form.name_en,
      sort_order: parseInt(form.sort_order) || 0,
      is_active: form.is_active,
      image_url,
    };
    if (editingId) {
      await supabase.from("categories").update(payload).eq("id", editingId);
    } else {
      await supabase.from("categories").insert(payload);
    }
    setModalOpen(false);
    setSaving(false);
    load();
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gray-800">{L("التصنيفات", "Categories")}</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setForm(emptyForm);
            setImageFile(null);
            setModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-primary-700"
        >
          <Plus size={18} />
          {L("إضافة تصنيف", "Add Category")}
        </button>
      </div>

      {loading ? (
        <p className="text-gray-400">{L("جارٍ التحميل...", "Loading...")}</p>
      ) : categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-400">
          {L("لا توجد تصنيفات", "No categories")}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="px-4 py-3 font-semibold">{L("التصنيف", "Category")}</th>
                <th className="px-4 py-3 font-semibold">{L("الترتيب", "Order")}</th>
                <th className="px-4 py-3 font-semibold">{L("الحالة", "Status")}</th>
                <th className="px-4 py-3 font-semibold">{L("إجراءات", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} className="border-b border-gray-50">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      {c.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.image_url} alt="" className="h-9 w-9 rounded-lg object-cover" />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-100 text-sm">🛒</div>
                      )}
                      <div>
                        <p className="font-bold text-gray-800">{c.name_ar}</p>
                        <p className="text-xs text-gray-400">{c.name_en}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-gray-600">{c.sort_order}</td>
                  <td className="px-4 py-2.5">
                    <button
                      onClick={() => toggleActive(c)}
                      className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                        c.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {c.is_active ? <Eye size={12} /> : <EyeOff size={12} />}
                      {c.is_active ? L("مفعل", "Active") : L("معطل", "Inactive")}
                    </button>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingId(c.id);
                          setForm({
                            name_ar: c.name_ar,
                            name_en: c.name_en,
                            sort_order: String(c.sort_order),
                            is_active: c.is_active,
                          });
                          setImageFile(null);
                          setModalOpen(true);
                        }}
                        className="rounded-lg p-1.5 text-primary-600 hover:bg-primary-50"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deleteCategory(c)}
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-gray-800">
                {editingId ? L("تعديل تصنيف", "Edit Category") : L("إضافة تصنيف", "Add Category")}
              </h2>
              <button onClick={() => setModalOpen(false)} className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={save} className="space-y-3">
              <div>
                <label className={labelCls}>{L("الاسم (عربي)", "Name (AR)")}</label>
                <input className={inputCls} value={form.name_ar} onChange={(e) => setForm({ ...form, name_ar: e.target.value })} required />
              </div>
              <div>
                <label className={labelCls}>{L("الاسم (English)", "Name (EN)")}</label>
                <input className={inputCls} value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} required />
              </div>
              <div>
                <label className={labelCls}>{L("الترتيب", "Sort Order")}</label>
                <input type="number" className={inputCls} value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>{L("الصورة", "Image")}</label>
                <input type="file" accept="image/*" className={inputCls} onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />
              </div>
              <label className="flex items-center gap-2 rounded-xl border border-gray-200 p-2.5 text-xs font-semibold text-gray-600">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="h-4 w-4 accent-primary-600" />
                {L("مفعل", "Active")}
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
