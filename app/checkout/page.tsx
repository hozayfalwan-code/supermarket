import Header from "@/components/header";
import CheckoutView from "@/components/checkout-view";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function CheckoutPage() {
  const settings = await getSettings();
  return (
    <>
      <Header settings={settings} />
      <CheckoutView settings={settings} />
    </>
  );
}
