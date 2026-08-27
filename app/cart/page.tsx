import Header from "@/components/header";
import CartView from "@/components/cart-view";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function CartPage() {
  const settings = await getSettings();
  return (
    <>
      <Header settings={settings} />
      <CartView />
    </>
  );
}
