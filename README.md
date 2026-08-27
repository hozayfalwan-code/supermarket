# سوبر ماركت علي شحادة — Next.js + Supabase + WhatsApp

موقع عرض منتجات سوبر ماركت واستقبال الطلبات عبر WhatsApp.

**رقم WhatsApp:** `+96170557556`

## التقنيات
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Supabase (PostgreSQL + Auth + Storage)
- Zustand (السلة مع حفظ في LocalStorage)
- Lucide Icons

## التشغيل محلياً

### 1. المتطلبات
- Node.js 18+
- حساب Supabase مجاني

### 2. تثبيت الاعتماديات
```bash
npm install
```

### 3. إعداد Supabase
1. أنشئ مشروعاً في [supabase.com](https://supabase.com).
2. من SQL Editor، نفّذ الملف `supabase/setup.sql` (أو نفّذ ملفات `supabase/sql/` بالترتيب 01→04).
   - ينشئ الجداول، RLS، Storage bucket، والبيانات التجريبية.
3. من **Authentication → Providers** تأكد أن Email provider مفعل.
4. أنشئ مستخدم Admin:
   - من **Authentication → Users → Add user**، أدخل بريداً وكلمة مرور.
   - هذا المستخدم سيكون المدير.

### 4. Storage
مجلد `product-images` يُنشأ تلقائياً بالملف `03_storage.sql`.
من **Storage** تأكد أن البكت موجود وعام (Public).

### 5. ملف `.env.local`
```bash
cp .env.example .env.local
```
ثم ضع القيم الحقيقية:
- `NEXT_PUBLIC_SUPABASE_URL` → من Supabase Settings → API → Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → من Settings → API → anon public key

### 6. التشغيل
```bash
npm run dev
```
- المتجر: `http://localhost:3000`
- لوحة التحكم: `http://localhost:3000/admin`

## إنشاء Admin (بديل سريع في الملخص)
بعد تنفيذ SQL، من لوحة Supabase:
- **Authentication → Users → Add user** مع البريد وكلمة المرور.
- سجّل الدخول من `/admin/login`. (لأول مرة إذا أردت إنشاء المستخدم من داخل التطبيق، استخدم نفس طريقة Users أعلاه — الأبسط).

## النشر على Vercel

1. ارفع الكود إلى GitHub ثم استورد المشروع في [vercel.com](https://vercel.com).
2. أضف متغيرات البيئة في **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy. البناء ناجح تلقائياً.

## هيكل المشروع
```
app/                    # الصفحات (المتجر + admin)
  page.tsx              # الرئيسية
  product/[id]/         # صفحة المنتج
  category/[id]/        # تصنيف
  search/ cart/ orders/ about/
  admin/login/          # تسجيل الدخول
  admin/(panel)/        # لوحة التحكم المحمية
components/             # مكونات واجهة الزبون والأدمن
lib/                    # supabase, cart, i18n, order, whatsapp
supabase/sql/           # schema + rls + storage + seed
```
