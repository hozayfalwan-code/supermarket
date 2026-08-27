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
