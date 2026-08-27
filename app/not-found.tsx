import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <div className="text-7xl">🧺</div>
      <h1 className="text-3xl font-extrabold text-gray-800">404</h1>
      <p className="text-gray-500">الصفحة غير موجودة / Page not found</p>
      <Link
        href="/"
        className="rounded-xl bg-primary-600 px-6 py-3 font-bold text-white shadow hover:bg-primary-700"
      >
        العودة للرئيسية / Back to home
      </Link>
    </div>
  );
}
