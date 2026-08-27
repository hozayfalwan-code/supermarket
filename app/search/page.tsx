import { Suspense } from "react";
import Header from "@/components/header";
import SearchView from "@/components/search-view";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function SearchPage() {
  const settings = await getSettings();
  return (
    <>
      <Header settings={settings} />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 text-gray-400 md:pb-10">
            جارٍ البحث...
          </div>
        }
      >
        <SearchView />
      </Suspense>
    </>
  );
}
