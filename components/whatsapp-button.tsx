"use client";

import { MessageCircle } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { tr } from "@/lib/i18n";

export default function WhatsAppButton({
  href,
  className = "",
}: {
  href: string;
  className?: string;
}) {
  const { lang } = useLocale();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-green-500 px-6 py-3 font-bold text-white shadow transition hover:bg-green-600 ${className}`}
    >
      <MessageCircle size={20} />
      {tr("sendWhatsApp", lang)}
    </a>
  );
}
