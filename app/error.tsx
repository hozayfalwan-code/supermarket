"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <div className="text-7xl">⚠️</div>
      <h1 className="text-2xl font-extrabold text-gray-800">
        حدث خطأ ما / Something went wrong
      </h1>
      <button
        onClick={reset}
        className="rounded-xl bg-primary-600 px-6 py-3 font-bold text-white shadow hover:bg-primary-700"
      >
        إعادة المحاولة / Try again
      </button>
    </div>
  );
}
