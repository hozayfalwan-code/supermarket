import Header from "@/components/header";
import AboutView from "@/components/about-view";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <Header settings={settings} />
      <AboutView settings={settings} />
    </>
  );
}
