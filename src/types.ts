export interface MenuItem {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  imageUrl?: string;
  isAvailable: boolean;
  isNew: boolean;
  isPopular: boolean;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  nameEn?: string;
  icon: string;
  description: string;
  descriptionEn?: string;
  imageUrl?: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  heroImageUrl?: string;
}

export interface RestaurantInfo {
  name: string;
  nameEn: string;
  logoUrl?: string;
  phone: string;
  whatsapp: string;
  address: string;
  email: string;
  workingHours: string;
  deliveryFee: string;
  minOrder: string;
  aboutText: string;
  features: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  customer: {
    name: string;
    phone: string;
    address: string;
    notes: string;
  };
  paymentMethod: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: "pending" | "preparing" | "delivering" | "delivered" | "cancelled";
  createdAt: string;
}

export interface AppSettings {
  language: "ar" | "en";
  currency: CurrencyOption;
}

export interface CurrencyOption {
  code: string;
  symbol: string;
  name: string;
  nameEn: string;
  rate: number;
}

export interface StoreData {
  hero: HeroData;
  categories: Category[];
  menuItems: MenuItem[];
  restaurantInfo: RestaurantInfo;
}

export const currencies: CurrencyOption[] = [
  { code: "SAR", symbol: "ر.س", name: "ريال سعودي", nameEn: "Saudi Riyal", rate: 1 },
  { code: "AED", symbol: "د.إ", name: "درهم إماراتي", nameEn: "UAE Dirham", rate: 0.98 },
  { code: "USD", symbol: "$", name: "دولار أمريكي", nameEn: "US Dollar", rate: 0.27 },
  { code: "EUR", symbol: "€", name: "يورو", nameEn: "Euro", rate: 0.25 },
  { code: "KWD", symbol: "د.ك", name: "دينار كويتي", nameEn: "Kuwaiti Dinar", rate: 0.083 },
  { code: "QAR", symbol: "ر.ق", name: "ريال قطري", nameEn: "Qatari Riyal", rate: 0.98 },
  { code: "BHD", symbol: "د.ب", name: "دينار بحريني", nameEn: "Bahraini Dinar", rate: 0.10 },
  { code: "OMR", symbol: "ر.ع", name: "ريال عماني", nameEn: "Omani Rial", rate: 0.10 },
  { code: "EGP", symbol: "ج.م", name: "جنيه مصري", nameEn: "Egyptian Pound", rate: 8.50 },
  { code: "JOD", symbol: "د.أ", name: "دينار أردني", nameEn: "Jordanian Dinar", rate: 0.19 },
  { code: "GBP", symbol: "£", name: "جنيه إسترليني", nameEn: "British Pound", rate: 0.21 },
  { code: "IQD", symbol: "د.ع", name: "دينار عراقي", nameEn: "Iraqi Dinar", rate: 355 },
];

export const defaultSettings: AppSettings = {
  language: "ar",
  currency: currencies[0],
};

// ==================== TRANSLATIONS ====================
export type TranslationKey = string;

export const translations: Record<string, Record<TranslationKey, string>> = {
  ar: {
    // Navbar
    nav_home: "الرئيسية",
    nav_categories: "الأقسام",
    nav_menu: "المنيو",
    nav_about: "من نحن",
    nav_cart: "السلة",
    nav_settings: "الإعدادات",
    nav_admin: "لوحة التحكم",
    nav_lang: "العربية",
    // Hero
    hero_badge: "أفضل مطعم في المنطقة",
    hero_call: "تواصل معنا",
    hero_stat1: "طلب يومي",
    hero_stat2: "تقييم العملاء",
    hero_stat3: "دقيقة توصيل",
    // Stats
    stat_free_delivery: "توصيل مجاني",
    stat_free_delivery_sub: "للطلبات فوق 100 ر.س",
    stat_fast: "توصيل سريع",
    stat_fast_sub: "خلال 30 دقيقة",
    stat_quality: "جودة عالية",
    stat_quality_sub: "مكونات طازجة يومياً",
    stat_satisfaction: "رضا العملاء",
    stat_satisfaction_sub: "+10,000 عميل سعيد",
    // Categories
    cat_title: "اكتشف أشهى الأقسام",
    cat_subtitle: "نقدم لكم تشكيلة واسعة من الأطباق الشهية المحضرة بعناية فائقة",
    cat_badge: "أقسام المنيو",
    cat_items: "عنصر",
    // Menu
    menu_badge: "قائمة الطعام",
    menu_title: "اشهى الأطباق",
    menu_subtitle: "اختر من تشكيلتنا الواسعة من الأطباق الشهية",
    menu_search: "ابحث عن طبق...",
    menu_all: "الكل",
    menu_new: "جديد",
    menu_featured: "مميز",
    menu_discount: "خصم",
    menu_empty: "لا توجد نتائج",
    menu_empty_sub: "حاول البحث بكلمات أخرى أو اختر قسماً مختلفاً",
    // Popular
    popular_badge: "الأكثر طلباً",
    popular_title: "أطباقنا المميزة",
    popular_subtitle: "أكثر الأطباق طلباً من عملائنا المميزين",
    popular_add: "إضافة",
    // About
    about_badge: "من نحن",
    about_title: "قصة مطعم بارلي",
    about_call: "اتصل بنا",
    about_whatsapp: "واتساب",
    about_address: "العنوان",
    about_hours: "ساعات العمل",
    about_phone: "الهاتف وواتساب",
    about_delivery: "التوصيل",
    about_delivery_fee: "رسوم التوصيل:",
    about_min_order: "الحد الأدنى:",
    // Footer
    footer_links: "روابط سريعة",
    footer_contact: "تواصل معنا",
    footer_hours: "ساعات العمل",
    footer_delivery: "توصيل سريع",
    footer_rights: "جميع الحقوق محفوظة",
    footer_made: "صنع بـ ❤️ في المملكة العربية السعودية",
    // Cart
    cart_title: "سلة المشتريات",
    cart_item: "عنصر",
    cart_empty: "السلة فارغة",
    cart_empty_sub: "أضف بعض الأطباق الشهية!",
    cart_subtotal: "المجموع الفرعي",
    cart_delivery: "التوصيل",
    cart_free: "مجاني",
    cart_total: "الإجمالي",
    cart_checkout: "إتمام الطلب",
    cart_clear: "مسح السلة",
    cart_added: "تم إضافة",
    cart_to_cart: "إلى السلة",
    // Checkout
    checkout_title: "إتمام الطلب",
    checkout_summary: "ملخص الطلب",
    checkout_total: "الإجمالي",
    checkout_name: "الاسم",
    checkout_name_ph: "اسمك الكامل",
    checkout_phone: "رقم الجوال",
    checkout_phone_ph: "05XXXXXXXX",
    checkout_address: "العنوان",
    checkout_address_ph: "عنوان التوصيل بالتفصيل",
    checkout_notes: "ملاحظات (اختياري)",
    checkout_notes_ph: "ملاحظات إضافية...",
    checkout_payment: "طريقة الدفع",
    checkout_cash: "كاش",
    checkout_card: "بطاقة",
    checkout_confirm: "تأكيد الطلب",
    checkout_required: "يرجى ملء جميع الحقول المطلوبة",
    // Success
    success_title: "تم تأكيد طلبك!",
    success_msg: "سيتم توصيل طلبك خلال 30-45 دقيقة",
    success_contact: "سنتواصل معك على الرقم",
    success_thanks: "شكراً لك",
    success_order: "رقم الطلب:",
    success_back: "العودة للمتجر",
    // Admin
    admin_title: "لوحة التحكم",
    admin_reset: "إعادة تعيين",
    admin_preview: "عرض المتجر",
    admin_hero: "القسم الرئيسي",
    admin_categories: "الأقسام",
    admin_menu: "المنيو",
    admin_info: "معلومات المطعم",
    admin_orders: "إدارة الطلبات",
    admin_settings: "الإعدادات",
    // Settings
    settings_language: "اللغة",
    settings_arabic: "العربية",
    settings_english: "English",
    settings_currency: "العملة",
    settings_saved: "تم حفظ الإعدادات",
    // Orders
    orders_count: "طلب",
    orders_new: "جديد",
    orders_pending: "قيد الانتظار",
    orders_preparing: "قيد التحضير",
    orders_delivering: "قيد التوصيل",
    orders_delivered: "تم التوصيل",
    orders_cancelled: "ملغي",
    orders_no_orders: "لا توجد طلبات بعد",
    orders_no_orders_sub: "ستظهر الطلبات هنا عندما يقوم العملاء بالطلب",
    orders_customer: "معلومات العميل",
    orders_items: "العناصر",
    orders_total: "الإجمالي",
    orders_date: "التاريخ",
    orders_payment: "طريقة الدفع",
    orders_cash: "نقدي",
    orders_card: "بطاقة",
    orders_status: "الحالة",
    orders_update_status: "تحديث الحالة",
    orders_delete: "حذف الطلب",
    orders_notes: "ملاحظات",
    orders_no_notes: "لا توجد ملاحظات",
    orders_address: "العنوان",
    orders_phone: "الهاتف",
    orders_order_number: "رقم الطلب",
    // Misc
    free: "مجاني",
    "delivery_fee_label": "رسوم التوصيل:",
    "min_order_label": "الحد الأدنى للطلب:",
  },
  en: {
    nav_home: "Home",
    nav_categories: "Categories",
    nav_menu: "Menu",
    nav_about: "About Us",
    nav_cart: "Cart",
    nav_settings: "Settings",
    nav_admin: "Dashboard",
    nav_lang: "English",
    hero_badge: "Best Restaurant in the Area",
    hero_call: "Contact Us",
    hero_stat1: "daily orders",
    hero_stat2: "customer rating",
    hero_stat3: "min delivery",
    stat_free_delivery: "Free Delivery",
    stat_free_delivery_sub: "For orders over 100 SAR",
    stat_fast: "Fast Delivery",
    stat_fast_sub: "Within 30 minutes",
    stat_quality: "High Quality",
    stat_quality_sub: "Fresh ingredients daily",
    stat_satisfaction: "Satisfaction",
    stat_satisfaction_sub: "+10,000 happy customers",
    cat_title: "Discover Our Categories",
    cat_subtitle: "We offer a wide variety of delicious dishes prepared with care",
    cat_badge: "Menu Categories",
    cat_items: "items",
    menu_badge: "Food Menu",
    menu_title: "Delicious Dishes",
    menu_subtitle: "Choose from our wide selection of delicious dishes",
    menu_search: "Search for a dish...",
    menu_all: "All",
    menu_new: "New",
    menu_featured: "Featured",
    menu_discount: "Sale",
    menu_empty: "No results found",
    menu_empty_sub: "Try different keywords or select another category",
    popular_badge: "Most Popular",
    popular_title: "Our Featured Dishes",
    popular_subtitle: "The most ordered dishes by our valued customers",
    popular_add: "Add",
    about_badge: "About Us",
    about_title: "Barley Restaurant Story",
    about_call: "Call Us",
    about_whatsapp: "WhatsApp",
    about_address: "Address",
    about_hours: "Working Hours",
    about_phone: "Phone & WhatsApp",
    about_delivery: "Delivery",
    about_delivery_fee: "Delivery Fee:",
    about_min_order: "Minimum Order:",
    footer_links: "Quick Links",
    footer_contact: "Contact Us",
    footer_hours: "Working Hours",
    footer_delivery: "Fast Delivery",
    footer_rights: "All rights reserved",
    footer_made: "Made with ❤️ in Saudi Arabia",
    cart_title: "Shopping Cart",
    cart_item: "item(s)",
    cart_empty: "Cart is Empty",
    cart_empty_sub: "Add some delicious dishes!",
    cart_subtotal: "Subtotal",
    cart_delivery: "Delivery",
    cart_free: "Free",
    cart_total: "Total",
    cart_checkout: "Checkout",
    cart_clear: "Clear Cart",
    cart_added: "Added",
    cart_to_cart: "to cart",
    checkout_title: "Complete Order",
    checkout_summary: "Order Summary",
    checkout_total: "Total",
    checkout_name: "Full Name",
    checkout_name_ph: "Your full name",
    checkout_phone: "Phone Number",
    checkout_phone_ph: "05XXXXXXXX",
    checkout_address: "Address",
    checkout_address_ph: "Detailed delivery address",
    checkout_notes: "Notes (optional)",
    checkout_notes_ph: "Additional notes...",
    checkout_payment: "Payment Method",
    checkout_cash: "Cash",
    checkout_card: "Card",
    checkout_confirm: "Confirm Order",
    checkout_required: "Please fill all required fields",
    success_title: "Order Confirmed!",
    success_msg: "Your order will be delivered within 30-45 minutes",
    success_contact: "We will contact you at",
    success_thanks: "Thank you",
    success_order: "Order #:",
    success_back: "Back to Store",
    admin_title: "Dashboard",
    admin_reset: "Reset",
    admin_preview: "View Store",
    admin_hero: "Hero Section",
    admin_categories: "Categories",
    admin_menu: "Menu",
    admin_info: "Restaurant Info",
    admin_orders: "Order Management",
    admin_settings: "Settings",
    settings_language: "Language",
    settings_arabic: "العربية",
    settings_english: "English",
    settings_currency: "Currency",
    settings_saved: "Settings saved",
    orders_count: "orders",
    orders_new: "New",
    orders_pending: "Pending",
    orders_preparing: "Preparing",
    orders_delivering: "Delivering",
    orders_delivered: "Delivered",
    orders_cancelled: "Cancelled",
    orders_no_orders: "No orders yet",
    orders_no_orders_sub: "Orders will appear here when customers place orders",
    orders_customer: "Customer Info",
    orders_items: "Items",
    orders_total: "Total",
    orders_date: "Date",
    orders_payment: "Payment",
    orders_cash: "Cash",
    orders_card: "Card",
    orders_status: "Status",
    orders_update_status: "Update Status",
    orders_delete: "Delete Order",
    orders_notes: "Notes",
    orders_no_notes: "No notes",
    orders_address: "Address",
    orders_phone: "Phone",
    orders_order_number: "Order #",
    free: "Free",
    delivery_fee_label: "Delivery Fee:",
    min_order_label: "Minimum Order:",
  },
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const defaultStoreData: StoreData = {
  hero: {
    title: "مرحباً بكم في بارلي",
    subtitle: "نقدم لكم أشهى المأكولات الشرقية والغربية",
    description:
      "مطعم بارلي يقدم تجربة طعام فريدة تجمع بين النكهات الأصيلة والإبداع في التحضير، مع مكونات طازجة يومياً وخدمة توصيل سريعة",
    buttonText: "اطلب الآن",
    heroImageUrl: "/images/hero.jpg",
  },
  categories: [
    { id: "cat-1", name: "المشويات", icon: "🔥", description: "أجود أنواع اللحوم المشوية على الفحم", imageUrl: "/images/grills.jpg" },
    { id: "cat-2", name: "ساندويشات", icon: "🥪", description: "ساندويشات طازجة بمكونات مميزة", imageUrl: "/images/sandwiches.jpg" },
    { id: "cat-3", name: "بيتزا", icon: "🍕", description: "بيتزا إيطالية أصلية بالعجينة الطازجة", imageUrl: "/images/pizza.jpg" },
    { id: "cat-4", name: "معجنات", icon: "🥐", description: "معجنات طازجة يومياً", imageUrl: "/images/pastries.jpg" },
    { id: "cat-5", name: "سلطات ومقبلات", icon: "🥗", description: "سلطات طازجة ومقبلات متنوعة", imageUrl: "/images/salads.jpg" },
    { id: "cat-6", name: "مشروبات", icon: "🥤", description: "مشروبات باردة وساخنة", imageUrl: "/images/drinks.jpg" },
    { id: "cat-7", name: "حلويات", icon: "🍰", description: "أشهى الحلويات الشرقية والغربية", imageUrl: "/images/desserts.jpg" },
  ],
  menuItems: [
    { id: "item-1", name: "مشاوي مشكلة", description: "تشكيلة فاخرة من اللحوم والدجاج المشوي على الفحم مع الأرز والمقبلات", price: 85, originalPrice: 110, category: "cat-1", image: "🥩", imageUrl: "/images/grills.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.9 },
    { id: "item-2", name: "كباب مشوي", description: "كباب لحم مفروم مشوي على الفحم مع الخبز العربي والسلطة", price: 55, category: "cat-1", image: "🍖", imageUrl: "/images/grills.jpg", isAvailable: true, isNew: true, isPopular: false, rating: 4.7 },
    { id: "item-3", name: "دجاج مشوي كامل", description: "دجاج كامل مشوي على الفحم مع الأرز والثوم والمقبلات", price: 65, category: "cat-1", image: "🍗", imageUrl: "/images/grills.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.8 },
    { id: "item-4", name: "ريش غنم مشوية", description: "ريش غنم طازجة متبلة ومشوية على الفحم مع الخضار", price: 120, category: "cat-1", image: "🥩", imageUrl: "/images/grills.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.6 },
    { id: "item-5", name: "شاورما دجاج", description: "شاورما دجاج طازجة مع الطحينة والمخللات في خبز عربي", price: 25, category: "cat-2", image: "🌯", imageUrl: "/images/sandwiches.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.8 },
    { id: "item-6", name: "برجر كلاسيك", description: "برجر لحم أنقس مع الجبن والخس والطماطم والصلصة الخاصة", price: 35, category: "cat-2", image: "🍔", imageUrl: "/images/sandwiches.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.9 },
    { id: "item-7", name: "ساندويش كبدة", description: "كبدة مشوية مع البصل والفلفل والطحينة في خبز صاج", price: 22, category: "cat-2", image: "🥪", imageUrl: "/images/sandwiches.jpg", isAvailable: true, isNew: true, isPopular: false, rating: 4.5 },
    { id: "item-8", name: "فيليه ستيك ساندويش", description: "فيليه لحم مشوي مع الفطر والجبن والبصل المكرمل", price: 45, category: "cat-2", image: "🥖", imageUrl: "/images/sandwiches.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.7 },
    { id: "item-9", name: "بيتزا مارغريتا", description: "بيتزا كلاسيكية بصلصة الطماطم والموزاريلا والريحان الطازج", price: 40, category: "cat-3", image: "🍕", imageUrl: "/images/pizza.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.6 },
    { id: "item-10", name: "بيتزا خضار", description: "بيتزا محملة بالخضار الطازجة مع الصلصة الإيطالية", price: 45, category: "cat-3", image: "🥧", imageUrl: "/images/pizza.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.5 },
    { id: "item-11", name: "بيتزا لحم", description: "بيتزا بلحم البقر المتبل مع البصل والفلفل والجبن", price: 50, category: "cat-3", image: "🍕", imageUrl: "/images/pizza.jpg", isAvailable: true, isNew: true, isPopular: true, rating: 4.8 },
    { id: "item-12", name: "فطيرة جبنة", description: "فطيرة طازجة محشوة بجبنة العكاوي والجبنة البيضاء", price: 15, category: "cat-4", image: "🥐", imageUrl: "/images/pastries.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.7 },
    { id: "item-13", name: "مناقيش زعتر", description: "مناقيش طازجة بالزعتر وزيت الزيتون الفلسطيني", price: 12, category: "cat-4", image: "🫓", imageUrl: "/images/pastries.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.6 },
    { id: "item-14", name: "فطيرة لحمة", description: "فطيرة باللحم المفروم المتبل مع البصل والطحينة", price: 18, category: "cat-4", image: "🥟", imageUrl: "/images/pastries.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.5 },
    { id: "item-15", name: "سلطة سيزر", description: "خس روماني مع الدجاج المشوي والبارميزان وصلصة السيزر", price: 30, category: "cat-5", image: "🥗", imageUrl: "/images/salads.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.7 },
    { id: "item-16", name: "حمص", description: "حمص كريمي بطحينة الليمون مع زيت الزيتون", price: 18, category: "cat-5", image: "🫘", imageUrl: "/images/salads.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.8 },
    { id: "item-17", name: "تبولة", description: "تبولة طازجة بالبقدونس والبرغل والليمون", price: 20, category: "cat-5", image: "🥬", imageUrl: "/images/salads.jpg", isAvailable: true, isNew: true, isPopular: false, rating: 4.6 },
    { id: "item-18", name: "متبل باذنجان", description: "متبل باذنجان مشوي بالطحينة والليمون", price: 18, category: "cat-5", image: "🍆", imageUrl: "/images/salads.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.5 },
    { id: "item-19", name: "عصير برتقال طازج", description: "عصير برتقال طبيعي 100% مع الثلج", price: 15, category: "cat-6", image: "🍊", imageUrl: "/images/drinks.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.8 },
    { id: "item-20", name: "ليمون بالنعناع", description: "عصير ليمون طازج بالنعناع والسكر", price: 12, category: "cat-6", image: "🍋", imageUrl: "/images/drinks.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.7 },
    { id: "item-21", name: "قهوة عربية", description: "قهوة عربية أصيلة بالهيل", price: 10, category: "cat-6", image: "☕", imageUrl: "/images/drinks.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.9 },
    { id: "item-22", name: "شاي أحمر", description: "شاي أحمر بالنعناع الطازج", price: 8, category: "cat-6", image: "🍵", imageUrl: "/images/drinks.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.6 },
    { id: "item-23", name: "كنافة نابلسية", description: "كنافة ناعمة بالجبنة المحلاة مع القطر", price: 30, category: "cat-7", image: "🧁", imageUrl: "/images/desserts.jpg", isAvailable: true, isNew: false, isPopular: true, rating: 4.9 },
    { id: "item-24", name: "بقلاوة فستق", description: "بقلاوة هشة بالفستق الحلبي مع القطر", price: 35, category: "cat-7", image: "🍯", imageUrl: "/images/desserts.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.7 },
    { id: "item-25", name: "تشيز كيك توت", description: "تشيز كيك كريمي بصوص التوت البري الطازج", price: 28, category: "cat-7", image: "🍰", imageUrl: "/images/desserts.jpg", isAvailable: true, isNew: true, isPopular: false, rating: 4.8 },
    { id: "item-26", name: "كريم كراميل", description: "كريم كراميل فرنسي بالفانيليا والكراميل", price: 22, category: "cat-7", image: "🍮", imageUrl: "/images/desserts.jpg", isAvailable: true, isNew: false, isPopular: false, rating: 4.6 },
  ],
  restaurantInfo: {
    name: "بارلي",
    nameEn: "BARLEY",
    logoUrl: "",
    phone: "+966 50 123 4567",
    whatsapp: "+966501234567",
    address: "الرياض، حي الملقا، شارع الأمير محمد بن عبدالعزيز",
    email: "info@barley-restaurant.com",
    workingHours: "يومياً من 11:00 صباحاً إلى 2:00 بعد منتصف الليل",
    deliveryFee: "15 ريال",
    minOrder: "30 ريال",
    aboutText: "مطعم بارلي هو وجهتكم المثالية لتجربة طعام استثنائية. نقدم لكم أشهى الأطباق الشرقية والغربية المحضرة بعناية فائقة من أجود المكونات الطازجة يومياً.",
    features: [
      "مكونات طازجة يومياً",
      "توصيل سريع خلال 30 دقيقة",
      "طهاة محترفون بخبرة +15 سنة",
      "أسعار مناسبة للجميع",
      "خدمة عملاء متميزة",
      "نظام طلب إلكتروني سهل",
    ],
  },
};
