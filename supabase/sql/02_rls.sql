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
