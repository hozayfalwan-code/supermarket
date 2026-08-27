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
