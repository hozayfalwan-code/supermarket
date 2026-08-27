"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import CartDrawer from "@/components/cart-drawer";
import BottomNav from "@/components/bottom-nav";

const CartDrawerContext = createContext<{ openCart: () => void }>({
  openCart: () => {},
});

export const useCartDrawer = () => useContext(CartDrawerContext);

export function StoreProviders({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const pathname = usePathname();
  // إخفاء واجهة المتجر (السلة + الشريط السفلي) من لوحة التحكم
  const isAdmin = pathname.startsWith("/admin");

  return (
    <CartDrawerContext.Provider value={{ openCart: () => setCartOpen(true) }}>
      {children}
      {!isAdmin && (
        <>
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
          <BottomNav onOpenCart={() => setCartOpen(true)} />
        </>
      )}
    </CartDrawerContext.Provider>
  );
}
