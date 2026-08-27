import Header from "@/components/header";
import HomeView from "@/components/home-view";
import { getSettings, getCategories, getProducts } from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, categories, products] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts(),
  ]);

  return (
    <>
      <Header settings={settings} />
      <HomeView
        categories={categories}
        products={products}
      />
    </>
  );
}
