import type { Language } from "@/lib/types";

export type Dict = { ar: string; en: string };

export const translations = {
  home: { ar: "الرئيسية", en: "Home" },
  categories: { ar: "التصنيفات", en: "Categories" },
  cart: { ar: "السلة", en: "Cart" },
  orders: { ar: "الطلبات", en: "Orders" },
  account: { ar: "المتجر", en: "Store" },
  products: { ar: "المنتجات", en: "Products" },
  language: { ar: "اللغة", en: "Language" },
  searchPlaceholder: {
    ar: "ابحث عن منتج...",
    en: "Search products...",
  },
  offers: { ar: "عروض مميزة", en: "Special Offers" },
  featured: { ar: "منتجات مميزة", en: "Featured Products" },
  newProducts: { ar: "جديدنا", en: "New Arrivals" },
  bestSeller: { ar: "الأكثر طلباً", en: "Best Sellers" },
  allCategories: { ar: "كل التصنيفات", en: "All Categories" },
  unavailable: { ar: "غير متوفر", en: "Unavailable" },
  addToCart: { ar: "أضف إلى السلة", en: "Add to Cart" },
  searchResults: { ar: "نتائج البحث", en: "Search Results" },
  noProducts: { ar: "لا توجد منتجات", en: "No products found" },
  emptyCart: { ar: "سلة التسوق فارغة", en: "Your cart is empty" },
  emptyCartDesc: {
    ar: "أضف منتجاتك المفضلة وابدأ التسوق",
    en: "Add your favourite products and start shopping",
  },
  startShopping: { ar: "ابدأ التسوق", en: "Start Shopping" },
  subtotal: { ar: "المجموع الفرعي", en: "Subtotal" },
  delivery: { ar: "التوصيل", en: "Delivery" },
  total: { ar: "الإجمالي", en: "Total" },
  checkout: { ar: "إتمام الطلب عبر واتساب", en: "Checkout via WhatsApp" },
  orderNow: { ar: "إتمام الطلب", en: "Checkout" },
  name: { ar: "الاسم", en: "Name" },
  namePlaceholder: { ar: "الاسم الكامل", en: "Full name" },
  address: { ar: "العنوان", en: "Address" },
  addressPlaceholder: { ar: "العنوان وتفاصيل المنطقة", en: "Address and area details" },
  deliveryZone: { ar: "منطقة التوصيل", en: "Delivery Zone" },
  selectZone: { ar: "اختر منطقة التوصيل", en: "Select delivery zone" },
  note: { ar: "ملاحظة (اختياري)", en: "Note (optional)" },
  reviewOrder: { ar: "مراجعة الطلب", en: "Review Order" },
  customerInfo: { ar: "بيانات الزبون", en: "Customer Info" },
  items: { ar: "المنتجات", en: "Items" },
  sendWhatsApp: { ar: "إرسال الطلب عبر واتساب", en: "Send order via WhatsApp" },
  orderNumber: { ar: "رقم الطلب", en: "Order #" },
  unit: { ar: "الوحدة", en: "Unit" },
  qty: { ar: "الكمية", en: "Qty" },
  remove: { ar: "حذف", en: "Remove" },
  price: { ar: "السعر", en: "Price" },
  description: { ar: "الوصف", en: "Description" },
  loading: { ar: "جارٍ التحميل...", en: "Loading..." },
  error: { ar: "حدث خطأ ما", en: "Something went wrong" },
  retry: { ar: "إعادة المحاولة", en: "Retry" },
  required: { ar: "هذا الحقل مطلوب", en: "This field is required" },
  orderFailed: {
    ar: "فشل إنشاء الطلب، حاول مجدداً",
    en: "Failed to create order, try again",
  },
  waFailed: {
    ar: "فشل تجهيز رسالة واتساب",
    en: "Failed to prepare WhatsApp message",
  },
  qtyLabel: { ar: "الكمية:", en: "Quantity:" },
  browseProducts: { ar: "تصفح المنتجات", en: "Browse products" },
  homeTitle: {
    ar: "سوبر ماركت علي شحادة | تسوق أونلاين",
    en: "Ali Shehada Supermarket | Shop Online",
  },
  homeDescription: {
    ar: "تسوق منتجات سوبر ماركت علي شحادة أونلاين مع توصيل سريع",
    en: "Shop Ali Shehada Supermarket products online with fast delivery",
  },
  whatsapp: { ar: "واتساب", en: "WhatsApp" },
  product: { ar: "المنتج", en: "Product" },
  status: { ar: "الحالة", en: "Status" },
  date: { ar: "التاريخ", en: "Date" },
} as const;

export type TranslationKey = keyof typeof translations;

export function tr(key: TranslationKey, lang: Language): string {
  return translations[key][lang];
}

export function formatPrice(
  amount: number,
  currency: "USD" | "LBP",
  lang: Language
): string {
  if (currency === "USD") {
    return `$${amount.toFixed(2)}`;
  }
  return new Intl.NumberFormat("en-US").format(Math.round(amount)) + " ل.ل";
}
