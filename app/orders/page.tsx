import Header from "@/components/header";
import OrdersView from "@/components/orders-view";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function OrdersPage() {
  const settings = await getSettings();
  return (
    <>
      <Header settings={settings} />
      <OrdersView settings={settings} />
    </>
  );
}
