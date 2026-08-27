import { createClient } from "@/lib/supabase/server";
import type {
  Category,
  DeliveryZone,
  Product,
  Settings,
} from "@/lib/types";

function mapCategory(row: any): Category {
  return { ...row };
}
function mapProduct(row: any): Product {
  return { ...row };
}
function mapZone(row: any): DeliveryZone {
  return { ...row };
}
function mapSettings(row: any): Settings {
  return { ...row };
}

export async function getSettings(): Promise<Settings | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .eq("id", 1)
    .single();
  if (error || !data) return null;
  return mapSettings(data);
}

export async function getCategories(): Promise<Category[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data.map(mapCategory);
}

export async function getProducts(): Promise<Product[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("is_available", true)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map(mapProduct);
}

export async function getCategoryById(
  categoryId: string
): Promise<Category | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("id", categoryId)
    .maybeSingle();
  if (error || !data) return null;
  return mapCategory(data);
}

export async function getProductsByCategory(
  categoryId: string
): Promise<Product[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("category_id", categoryId)
    .eq("is_available", true);
  if (error || !data) return [];
  return data.map(mapProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return null;
  return mapProduct(data);
}

export async function getSearchProducts(q: string): Promise<Product[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("is_available", true)
    .ilike("name_ar", `%${q}%`)
    .limit(50);
  if (error || !data) return [];
  return data.map(mapProduct);
}

export async function getDeliveryZones(): Promise<DeliveryZone[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("delivery_zones")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data.map(mapZone);
}
