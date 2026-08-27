"use client";

import { createClient } from "@/lib/supabase/client";
import type { CartItem, Currency } from "@/lib/types";

export interface CreateOrderInput {
  customerName: string;
  customerAddress: string;
  deliveryZoneId: string | null;
  note: string;
  currency: Currency;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: { item: CartItem; unitPrice: number; lineTotal: number }[];
}

export interface CreatedOrder {
  id: string;
  orderNumber: string;
}

/**
 * ينشئ الطلب وبنوده في Supabase ويعيد بياناته.
 */
export async function createOrder(
  input: CreateOrderInput
): Promise<CreatedOrder> {
  const supabase = createClient();

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      customer_name: input.customerName,
      customer_address: input.customerAddress,
      delivery_zone_id: input.deliveryZoneId,
      note: input.note || null,
      currency: input.currency,
      subtotal: input.subtotal,
      delivery_fee: input.deliveryFee,
      total: input.total,
      status: "new",
    })
    .select("id")
    .single();

  if (error || !order) {
    throw new Error("ORDER_CREATE_FAILED");
  }

  const orderItems = input.items.map((it) => ({
    order_id: order.id,
    product_id: it.item.product.id,
    product_name_ar: it.item.product.name_ar,
    product_name_en: it.item.product.name_en,
    quantity: it.item.quantity,
    unit_price: it.unitPrice,
    total_price: it.lineTotal,
  }));

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItems);

  if (itemsError) {
    throw new Error("ORDER_ITEMS_FAILED");
  }

  return {
    id: order.id,
    orderNumber: order.id.slice(-4).toUpperCase(),
  };
}
