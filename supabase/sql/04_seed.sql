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
