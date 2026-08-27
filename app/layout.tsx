import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Cairo } from "next/font/google";
import { LocaleProvider } from "@/lib/locale";
import { StoreProviders } from "@/components/providers/store-providers";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "سوبر ماركت علي شحادة | تسوق أونلاين",
  description:
    "تسوق منتجات سوبر ماركت علي شحادة أونلاين مع توصيل سريع وخدمة طلبات عبر الواتساب",
  openGraph: {
    title: "سوبر ماركت علي شحادة | تسوق أونلاين",
    description:
      "تسوق منتجات سوبر ماركت علي شحادة أونلاين مع توصيل سريع وخدمة طلبات عبر الواتساب",
    type: "website",
    locale: "ar_SY",
  },
};

export const viewport: Viewport = {
  themeColor: "#16a34a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${cairo.className}`}
    >
      <body className="antialiased">
        <LocaleProvider>
          <StoreProviders>{children}</StoreProviders>
        </LocaleProvider>
      </body>
    </html>
  );
}
