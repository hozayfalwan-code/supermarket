"use client";

import { Sparkles } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";

export default function Banner() {
  const { lang, dir } = useLocale();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-primary-600 to-primary-700 p-8 text-white shadow-lg">
      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-white/10" />
      <div className="relative flex flex-col items-start gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={22} />
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-100">
            {lang === "ar" ? "توصيل سريع" : "Fast Delivery"}
          </span>
        </div>
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          {lang === "ar"
            ? "كل متطلبات بيتك بضغطة زر"
            : "Everything your home needs, in one tap"}
        </h2>
        <p className="max-w-md text-sm text-primary-100">
          {lang === "ar"
            ? "اطلب أونلاين ونوصل حتى باب بيتك"
            : "Order online and we deliver to your door"}
        </p>
        <a
          href="#categories"
          className="mt-3 rounded-xl bg-white px-6 py-2.5 font-bold text-primary-700 shadow transition hover:bg-primary-50"
        >
          {tr("startShopping", lang)}
        </a>
      </div>
    </section>
  );
}
