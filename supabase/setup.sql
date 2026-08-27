-- =====================================================
-- سوبر ماركت علي شحادة - FULL SETUP (Schema + RLS + Storage + Seed)
-- نفّذ هذا الملف مرة واحدة في Supabase SQL Editor
-- حدّث رقم الواتساب من لوحة التحكم بعد ذلك
-- =====================================================

-- =====================================================
-- >>> SOURCE: supabase\sql\01_schema.sql
-- =====================================================
-- =====================================================
-- سوبر ماركت علي شحادة - Database Schema
-- =====================================================

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- =====================================================
-- CATEGORIES
-- =====================================================
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name_ar text not null,
  name_en text not null,
  image_url text,
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table public.categories enable row level security;

-- =====================================================
-- PRODUCTS
-- =====================================================
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name_ar text not null,
  name_en text not null,
  description_ar text,
  description_en text,
  price_usd numeric(10,2) not null default 0,
  price_lbp numeric(10,0) not null default 0,
  unit_ar text default '1',
  unit_en text default '',
  image_url text,
  is_available boolean default true,
  is_featured boolean default false,
  is_new boolean default false,
  is_best_seller boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists products_category_idx on public.products (category_id);
alter table public.products enable row level security;

-- =====================================================
-- DELIVERY ZONES
-- =====================================================
create table if not exists public.delivery_zones (
  id uuid primary key default gen_random_uuid(),
  name_ar text not null,
  name_en text not null,
  price_usd numeric(10,2) not null default 0,
  price_lbp numeric(10,0) not null default 0,
  is_active boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table public.delivery_zones enable row level security;

-- =====================================================
-- ORDERS
-- =====================================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_address text not null,
  delivery_zone_id uuid references public.delivery_zones(id),
  note text,
  currency text not null default 'USD',
  subtotal numeric(10,2) not null default 0,
  delivery_fee numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0,
  status text not null default 'new',
  created_at timestamptz default now()
);

alter table public.orders enable row level security;

-- =====================================================
-- ORDER ITEMS
-- =====================================================
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  product_id uuid,
  product_name_ar text not null,
  product_name_en text not null,
  quantity numeric(10,3) not null default 1,
  unit_price numeric(10,2) not null default 0,
  total_price numeric(10,2) not null default 0,
  created_at timestamptz default now()
);

create index if not exists order_items_order_idx on public.order_items (order_id);
alter table public.order_items enable row level security;

-- =====================================================
-- SETTINGS
-- =====================================================
create table if not exists public.settings (
  id bigint primary key default 1,
  store_name_ar text default 'سوبر ماركت علي شحادة',
  store_name_en text default 'Ali Shehada Supermarket',
  whatsapp_number text default '+96170557556',
  default_currency text default 'USD',
  default_language text default 'ar',
  delivery_enabled boolean default true,
  working_hours_ar text default 'يومياً 8 صباحاً - 11 مساءً',
  working_hours_en text default 'Daily 8 AM - 11 PM',
  store_info_ar text default '',
  store_info_en text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.settings enable row level security;

-- seed default settings row
insert into public.settings (id) values (1)
on conflict (id) do nothing;


-- =====================================================
-- >>> SOURCE: supabase\sql\02_rls.sql
-- =====================================================
-- =====================================================
-- سوبر ماركت علي شحادة - ROW LEVEL SECURITY (RLS)
-- =====================================================
-- القواعد:
--   الزوار (anon): يقرؤون المنتجات/التصنيفات/المناطق الفعالة + ينشئون الطلبات
--   الـ Admin (المصادق عليه): يقرأ/يكتب كل شيء في جميع الجداول

-- =====================================================
-- CATEGORIES
-- =====================================================
create policy "public read categories" on public.categories
  for select to anon, authenticated
  using (is_active = true);

create policy "authenticated all categories" on public.categories
  for all to authenticated
  using (true);

-- =====================================================
-- PRODUCTS
-- =====================================================
create policy "public read available products" on public.products
  for select to anon, authenticated
  using (is_available = true);

create policy "authenticated all products" on public.products
  for all to authenticated
  using (true);

-- =====================================================
-- DELIVERY ZONES
-- =====================================================
create policy "public read active zones" on public.delivery_zones
  for select to anon, authenticated
  using (is_active = true);

create policy "authenticated all zones" on public.delivery_zones
  for all to authenticated
  using (true);

-- =====================================================
-- ORDERS (الزوار ينشئون فقط، لا يقرؤون)
-- =====================================================
create policy "public insert orders" on public.orders
  for insert to anon, authenticated
  with check (true);

-- منع قراءة الطلبات للزوار نهائياً؛ الـ Admin فقط
create policy "authenticated read orders" on public.orders
  for select to authenticated
  using (true);

create policy "authenticated update orders" on public.orders
  for update to authenticated
  using (true);

-- =====================================================
-- ORDER ITEMS (الزوار ينشئون فقط، لا يقرؤون)
-- =====================================================
create policy "public insert order_items" on public.order_items
  for insert to anon, authenticated
  with check (true);

create policy "authenticated read order_items" on public.order_items
  for select to authenticated
  using (true);

-- =====================================================
-- SETTINGS (القراءة العامة للاسم/الواتساب، الكتابة للـ Admin)
-- =====================================================
create policy "public read settings" on public.settings
  for select to anon, authenticated
  using (true);

create policy "authenticated update settings" on public.settings
  for update to authenticated
  using (true);


-- =====================================================
-- >>> SOURCE: supabase\sql\03_storage.sql
-- =====================================================
-- =====================================================
-- سوبر ماركت علي شحادة - STORAGE SETUP
-- =====================================================

-- إنشاء Bucket لصور المنتجات
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- السماح للزوار بقراءة الصور (لأن الـ bucket عام)
create policy "public read product-images" on storage.objects
  for select using (bucket_id = 'product-images');

-- السماح للـ Admin فقط برفع/تعديل/حذف الصور
create policy "authenticated insert product-images" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images');

create policy "authenticated update product-images" on storage.objects
  for update to authenticated using (bucket_id = 'product-images');

create policy "authenticated delete product-images" on storage.objects
  for delete to authenticated using (bucket_id = 'product-images');


-- =====================================================
-- >>> SOURCE: supabase\sql\04_seed.sql
-- =====================================================
-- =====================================================
-- سوبر ماركت علي شحادة - Seed Data
-- =====================================================

-- =====================================================
-- DELIVERY ZONES
-- =====================================================
insert into public.delivery_zones (name_ar, name_en, price_usd, price_lbp, is_active, sort_order) values
  ('المنطقة الأولى', 'Zone 1', 1.00, 90000, true, 1),
  ('المنطقة الثانية', 'Zone 2', 1.50, 135000, true, 2),
  ('المنطقة الثالثة', 'Zone 3', 2.00, 180000, true, 3)
on conflict do nothing;

-- =====================================================
-- CATEGORIES
-- =====================================================
insert into public.categories (name_ar, name_en, image_url, sort_order, is_active) values
  ('خضار وفواكه', 'Vegetables & Fruits', null, 1, true),
  ('ألبان وأجبان', 'Dairy & Cheese', null, 2, true),
  ('لحوم ودواجن', 'Meat & Poultry', null, 3, true),
  ('مشروبات', 'Beverages', null, 4, true),
  ('منظفات', 'Cleaning', null, 5, true),
  ('معلبات', 'Canned Food', null, 6, true),
  ('مخبوزات', 'Bakery', null, 7, true)
on conflict do nothing;

-- =====================================================
-- PRODUCTS - خضار وفواكه
-- =====================================================
insert into public.products (category_id, name_ar, name_en, description_ar, description_en, price_usd, price_lbp, unit_ar, unit_en, is_available, is_featured, is_new, is_best_seller) values
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'بندورة', 'Tomato', 'بندورة طازجة', 'Fresh tomatoes', 0.75, 67500, '1 كغ', '1 KG', true, true, false, true),
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'خيار', 'Cucumber', 'خيار طازج', 'Fresh cucumbers', 0.60, 54000, '1 كغ', '1 KG', true, true, false, false),
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'موز', 'Banana', 'موز ناضج', 'Ripe bananas', 1.50, 135000, '1 كغ', '1 KG', true, true, false, false),
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'تفاح', 'Apple', 'تفاح أحمر', 'Red apples', 1.25, 112500, '1 كغ', '1 KG', true, false, false, true),
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'برتقال', 'Orange', 'برتقال عصير', 'Juice oranges', 1.00, 90000, '1 كغ', '1 KG', true, false, false, false),
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'بطاطا', 'Potato', 'بطاطا طازجة', 'Fresh potatoes', 0.50, 45000, '1 كغ', '1 KG', true, false, false, true),
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'بصل', 'Onion', 'بصل أحمر', 'Red onions', 0.60, 54000, '1 كغ', '1 KG', true, false, false, false),
  ((select id from public.categories where name_en='Vegetables & Fruits'), 'ليمون', 'Lemon', 'ليمون حامض', 'Sour lemons', 0.80, 72000, '1 كغ', '1 KG', true, false, true, false)
on conflict do nothing;

-- ألبان وأجبان
insert into public.products (category_id, name_ar, name_en, description_ar, description_en, price_usd, price_lbp, unit_ar, unit_en, is_available, is_featured, is_new, is_best_seller) values
  ((select id from public.categories where name_en='Dairy & Cheese'), 'حليب كامل الدسم', 'Whole Milk', 'حليب مبستر 1 لتر', 'Pasteurized milk 1L', 1.20, 108000, '1 لتر', '1 L', true, true, false, true),
  ((select id from public.categories where name_en='Dairy & Cheese'), 'لبن', 'Yogurt', 'لبن طازج', 'Fresh yogurt', 1.00, 90000, '1 كيلو', '1 KG', true, false, false, true),
  ((select id from public.categories where name_en='Dairy & Cheese'), 'جبنة بيضاء', 'White Cheese', 'جبنة بيضاء بلدية', 'Traditional white cheese', 2.50, 225000, '1 كغ', '1 KG', true, true, false, false),
  ((select id from public.categories where name_en='Dairy & Cheese'), 'جبنة مثلثات', 'Triangle Cheese', 'جبنة مثلثات مطبوخة', 'Processed triangle cheese', 1.50, 135000, '1 علبة', '1 box', true, false, true, false)
on conflict do nothing;

-- لحوم ودواجن
insert into public.products (category_id, name_ar, name_en, description_ar, description_en, price_usd, price_lbp, unit_ar, unit_en, is_available, is_featured, is_new, is_best_seller) values
  ((select id from public.categories where name_en='Meat & Poultry'), 'لحم مفروم', 'Ground Beef', 'لحم بقري مفروم طازج', 'Fresh minced beef', 7.00, 630000, '1 كغ', '1 KG', true, true, false, true),
  ((select id from public.categories where name_en='Meat & Poultry'), 'دجاج', 'Chicken', 'صدور دجاج طازج', 'Fresh chicken breast', 4.00, 360000, '1 كغ', '1 KG', true, true, false, true),
  ((select id from public.categories where name_en='Meat & Poultry'), 'مرتديلا', 'Mortadella', 'مرتديلا دجاج', 'Chicken mortadella', 3.00, 270000, '1 كغ', '1 KG', true, false, false, false)
on conflict do nothing;

-- مشروبات
insert into public.products (category_id, name_ar, name_en, description_ar, description_en, price_usd, price_lbp, unit_ar, unit_en, is_available, is_featured, is_new, is_best_seller) values
  ((select id from public.categories where name_en='Beverages'), 'مياه معدنية', 'Mineral Water', 'مياه معدنية 1.5 لتر', 'Mineral water 1.5L', 0.50, 45000, 'قنينة', 'bottle', true, true, false, true),
  ((select id from public.categories where name_en='Beverages'), 'عصير برتقال', 'Orange Juice', 'عصير برتقال طبيعي', 'Natural orange juice', 1.00, 90000, '1 لتر', '1 L', true, false, false, false),
  ((select id from public.categories where name_en='Beverages'), 'مشروب غازي', 'Soft Drink', 'مشروب غازي 330 مل', 'Soda 330ml', 0.75, 67500, 'علبة', 'can', true, false, false, false)
on conflict do nothing;

-- منظفات
insert into public.products (category_id, name_ar, name_en, description_ar, description_en, price_usd, price_lbp, unit_ar, unit_en, is_available, is_featured, is_new, is_best_seller) values
  ((select id from public.categories where name_en='Cleaning'), 'سائل جلي', 'Dish Soap', 'سائل جلي مركز', 'Concentrated dish soap', 1.50, 135000, '1 قنينة', '1 bottle', true, true, false, true),
  ((select id from public.categories where name_en='Cleaning'), 'مسحوق غسيل', 'Washing Powder', 'مسحوق غسيل 1 كغ', 'Washing powder 1kg', 2.00, 180000, '1 علبة', '1 box', true, false, false, false),
  ((select id from public.categories where name_en='Cleaning'), 'منظف أرضيات', 'Floor Cleaner', 'منظف أرضيات 1 لتر', 'Floor cleaner 1L', 2.00, 180000, '1 قنينة', '1 bottle', true, false, false, false)
on conflict do nothing;

-- معلبات
insert into public.products (category_id, name_ar, name_en, description_ar, description_en, price_usd, price_lbp, unit_ar, unit_en, is_available, is_featured, is_new, is_best_seller) values
  ((select id from public.categories where name_en='Canned Food'), 'فول مدمس', 'Foul (Fava Beans)', 'فول مدمس جاهز', 'Ready mashed fava beans', 0.90, 81000, '1 علبة', '1 can', true, false, false, false),
  ((select id from public.categories where name_en='Canned Food'), 'حمص', 'Hummus', 'حمص مسلوق', 'Cooked chickpeas', 0.90, 81000, '1 علبة', '1 can', true, false, false, false),
  ((select id from public.categories where name_en='Canned Food'), 'تونة', 'Tuna', 'تونة معلبة', 'Canned tuna', 1.80, 162000, '1 علبة', '1 can', true, false, false, true),
  ((select id from public.categories where name_en='Canned Food'), 'معجون بندورة', 'Tomato Paste', 'معجون بندورة', 'Tomato paste', 1.20, 108000, '1 علبة', '1 can', true, false, false, false)
on conflict do nothing;

-- مخبوزات
insert into public.products (category_id, name_ar, name_en, description_ar, description_en, price_usd, price_lbp, unit_ar, unit_en, is_available, is_featured, is_new, is_best_seller) values
  ((select id from public.categories where name_en='Bakery'), 'خبز عربي', 'Arabic Bread', 'خبز عربي طازج يومي', 'Daily fresh Arabic bread', 0.50, 45000, 'كيس (6)', 'bag (6)', true, true, false, true),
  ((select id from public.categories where name_en='Bakery'), 'توست', 'Toast Bread', 'توست أبيض', 'White toast bread', 1.25, 112500, 'ربطة', 'loaf', true, false, false, false),
  ((select id from public.categories where name_en='Bakery'), 'كرواسون', 'Croissant', 'كرواسون طازج', 'Fresh croissant', 0.75, 67500, 'قطعة', 'piece', true, false, true, false)
on conflict do nothing;


