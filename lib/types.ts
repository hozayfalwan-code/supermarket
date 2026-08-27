export type Currency = "USD" | "LBP";
export type Language = "ar" | "en";

export interface Category {
  id: string;
  name_ar: string;
  name_en: string;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface Product {
  id: string;
  category_id: string | null;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  price_usd: number;
  price_lbp: number;
  unit_ar: string;
  unit_en: string;
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
  is_new: boolean;
  is_best_seller: boolean;
  category?: Category | null;
}

export interface DeliveryZone {
  id: string;
  name_ar: string;
  name_en: string;
  price_usd: number;
  price_lbp: number;
  is_active: boolean;
  sort_order: number;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name_ar: string;
  product_name_en: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_address: string;
  delivery_zone_id: string | null;
  note: string | null;
  currency: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  status: string;
  created_at: string;
}

export interface OrderWithItems extends Order {
  delivery_zone?: DeliveryZone | null;
  items: OrderItem[];
}

export interface Settings {
  store_name_ar: string;
  store_name_en: string;
  whatsapp_number: string;
  default_currency: Currency;
  default_language: Language;
  delivery_enabled: boolean;
  working_hours_ar: string;
  working_hours_en: string;
  store_info_ar: string;
  store_info_en: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
