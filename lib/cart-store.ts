"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Currency, Product, DeliveryZone } from "@/lib/types";

interface CartState {
  items: CartItem[];
  currency: Currency;
  deliveryZoneId: string | null;
  addItem: (product: Product) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  setCurrency: (c: Currency) => void;
  setDeliveryZone: (zoneId: string | null) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      currency: "USD",
      deliveryZoneId: null,
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.product.id === product.id
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity: 1 }] };
        }),
      increment: (productId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        })),
      decrement: (productId) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.product.id === productId
                ? { ...i, quantity: i.quantity - 1 }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),
      clear: () => set({ items: [] }),
      setCurrency: (currency) => set({ currency }),
      setDeliveryZone: (deliveryZoneId) => set({ deliveryZoneId }),
    }),
    { name: "ali-sh-market-cart" }
  )
);

export function getProductPrice(
  product: Product,
  currency: Currency
): number {
  return currency === "USD" ? product.price_usd : product.price_lbp;
}

export function getZonePrice(
  zone: DeliveryZone,
  currency: Currency
): number {
  return currency === "USD" ? zone.price_usd : zone.price_lbp;
}

export function getCartTotals(
  items: CartItem[],
  currency: Currency,
  zones: DeliveryZone[],
  zoneId: string | null
) {
  const subtotal = items.reduce(
    (sum, i) => sum + getProductPrice(i.product, currency) * i.quantity,
    0
  );
  const zone = zones.find((z) => z.id === zoneId);
  const deliveryFee = zone ? getZonePrice(zone, currency) : 0;
  const total = subtotal + deliveryFee;
  return { subtotal, deliveryFee, total };
}
