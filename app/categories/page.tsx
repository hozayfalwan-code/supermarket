import Header from "@/components/header";
import CategoriesView from "@/components/categories-view";
import { getSettings, getCategories } from "@/lib/data";

export const revalidate = 60;

export default async function CategoriesPage() {
  const [settings, categories] = await Promise.all([
    getSettings(),
    getCategories(),
  ]);
  return (
    <>
      <Header settings={settings} />
      <CategoriesView categories={categories} />
    </>
  );
}
