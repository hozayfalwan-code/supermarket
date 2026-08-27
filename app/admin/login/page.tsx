"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale";

export default function AdminLogin() {
  const router = useRouter();
  const { lang } = useLocale();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError(
        lang === "ar"
          ? "بيانات الدخول غير صحيحة"
          : "Invalid sign-in credentials"
      );
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 text-2xl text-white">
            🛒
          </div>
          <h1 className="text-xl font-extrabold text-gray-800">
            {lang === "ar" ? "لوحة التحكم" : "Admin Panel"}
          </h1>
          <p className="text-sm text-gray-500">
            {lang === "ar" ? "تسجيل دخول المدير" : "Admin sign in"}
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={lang === "ar" ? "البريد الإلكتروني" : "Email"}
            required
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none focus:border-primary-500 focus:bg-white"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={lang === "ar" ? "كلمة المرور" : "Password"}
            required
            className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none focus:border-primary-500 focus:bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-primary-600 py-3 font-bold text-white shadow-lg transition hover:bg-primary-700 disabled:opacity-40"
          >
            {loading
              ? lang === "ar"
                ? "جارٍ الدخول..."
                : "Signing in..."
              : lang === "ar"
              ? "دخول"
              : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
