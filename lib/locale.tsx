"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Language } from "@/lib/types";

interface LocaleContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  toggleLang: () => void;
  dir: "rtl" | "ltr";
  t: (dict: { ar: string; en: string }) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export function LocaleProvider({
  children,
  defaultLang = "ar",
}: {
  children: ReactNode;
  defaultLang?: Language;
}) {
  const [lang, setLang] = useState<Language>(defaultLang);
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const saved = window.localStorage.getItem("ali-sh-lang") as Language | null;
    if (saved === "ar" || saved === "en") {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    window.localStorage.setItem("ali-sh-lang", lang);
  }, [lang, dir]);

  const t = (dict: { ar: string; en: string }) =>
    lang === "ar" ? dict.ar : dict.en;

  return (
    <LocaleContext.Provider
      value={{
        lang,
        setLang,
        toggleLang: () => setLang(lang === "ar" ? "en" : "ar"),
        dir,
        t,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}
