import React, { useState, useRef } from "react";
import {
  Settings, Home, FolderOpen, UtensilsCrossed, Info,
  Plus, Pencil, Trash2, Save, X,
  Star, ToggleLeft, ToggleRight, ChefHat,
  Upload, Link, ImagePlus, Eye, ClipboardList,
  Globe, Coins, User, Phone, MapPin, Clock,
  Filter, Package, CheckCircle2,
  XCircle, Truck, AlertCircle, FileText, LogOut, Lock, Shield,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { MenuItem, Category, HeroData, RestaurantInfo, Order, currencies } from "../types";

type AdminTab = "hero" | "categories" | "menu" | "info" | "orders" | "settings";

interface ModalState { type: "category" | "menuItem" | "orderDetail" | null; data?: any; }

// ==================== IMAGE UPLOADER ====================
const ImageUploader: React.FC<{
  currentImage?: string;
  onImageSet: (url: string) => void;
  label: string;
}> = ({ currentImage, onImageSet, label }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [urlInput, setUrlInput] = useState("");
  const [mode, setMode] = useState<"preview" | "url" | "upload">("preview");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert("حجم الصرة يجب أن يكون أقل من 5MB"); return; }
    const reader = new FileReader();
    reader.onloadend = () => { onImageSet(reader.result as string); setMode("preview"); };
    reader.readAsDataURL(file);
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) { onImageSet(urlInput.trim()); setUrlInput(""); setMode("preview"); }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-stone-600 mb-1">{label}</label>
      {currentImage && (
        <div className="relative rounded-xl overflow-hidden border border-stone-200 group">
          <img src={currentImage} alt="Preview" className="w-full h-40 object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button onClick={() => setMode("upload")} className="bg-white text-stone-800 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"><Upload className="w-3 h-3" /> تغيير</button>
            <button onClick={() => onImageSet("")} className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold">حذف</button>
          </div>
        </div>
      )}
      <div className="flex gap-2">
        <button type="button" onClick={() => setMode(mode === "upload" ? "preview" : "upload")}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${mode === "upload" ? "border-amber-500 bg-amber-50 text-amber-700" : "border-stone-200 text-stone-600 hover:bg-stone-50"}`}>
          <Upload className="w-4 h-4" /> رفع صورة
        </button>
        <button type="button" onClick={() => setMode(mode === "url" ? "preview" : "url")}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${mode === "url" ? "border-amber-500 bg-amber-50 text-amber-700" : "border-stone-200 text-stone-600 hover:bg-stone-50"}`}>
          <Link className="w-4 h-4" /> رابط صورة
        </button>
      </div>
      {mode === "upload" && (
        <div className="animate-fadeIn">
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          <button onClick={() => fileInputRef.current?.click()}
            className="w-full border-2 border-dashed border-stone-300 hover:border-amber-400 rounded-xl p-6 text-center transition-colors group">
            <ImagePlus className="w-8 h-8 text-stone-400 group-hover:text-amber-500 mx-auto mb-2" />
            <p className="text-sm text-stone-500 group-hover:text-amber-600 font-medium">اضغط لاختيار صورة من جهازك</p>
            <p className="text-xs text-stone-400 mt-1">PNG, JPG, WEBP - حد أقصى 5MB</p>
          </button>
        </div>
      )}
      {mode === "url" && (
        <div className="flex gap-2 animate-fadeIn">
          <input type="url" value={urlInput} onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="flex-1 px-4 py-2.5 border border-stone-200 rounded-xl focus:border-amber-500 transition-colors text-stone-800 text-sm"
            onKeyDown={(e) => e.key === "Enter" && handleUrlSubmit()} />
          <button onClick={handleUrlSubmit} className="bg-amber-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-amber-600 transition-colors">تطبيق</button>
        </div>
      )}
      {!currentImage && mode === "preview" && (
        <div className="border-2 border-dashed border-stone-200 rounded-xl p-6 text-center">
          <ImagePlus className="w-8 h-8 text-stone-300 mx-auto mb-2" />
          <p className="text-sm text-stone-400">لم يتم اختيار صورة</p>
        </div>
      )}
    </div>
  );
};

// ==================== STATUS BADGE ====================
const StatusBadge: React.FC<{ status: Order["status"] }> = ({ status }) => {
  const config: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
    pending: { label: "قيد الانتظار", color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: <Clock className="w-3.5 h-3.5" /> },
    preparing: { label: "قيد التحضير", color: "bg-blue-100 text-blue-800 border-blue-200", icon: <Package className="w-3.5 h-3.5" /> },
    delivering: { label: "قيد التوصيل", color: "bg-purple-100 text-purple-800 border-purple-200", icon: <Truck className="w-3.5 h-3.5" /> },
    delivered: { label: "تم التوصيل", color: "bg-green-100 text-green-800 border-green-200", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    cancelled: { label: "ملغي", color: "bg-red-100 text-red-800 border-red-200", icon: <XCircle className="w-3.5 h-3.5" /> },
  };
  const c = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${c.color}`}>
      {c.icon} {c.label}
    </span>
  );
};

// ==================== ADMIN PANEL ====================
const AdminPanel: React.FC = () => {
  const {
    storeData, orders, settings, formatPrice,
    updateHero, updateRestaurantInfo,
    addCategory, updateCategory, deleteCategory,
    addMenuItem, updateMenuItem, deleteMenuItem,
    updateOrderStatus, deleteOrder,
    setLanguage, setCurrency,
    resetData, setIsAdmin, logout, changePassword, t,
  } = useStore();

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passForm, setPassForm] = useState({ old: "", new_: "", confirm: "" });
  const [passError, setPassError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("orders");
  const [modal, setModal] = useState<ModalState>({ type: null });
  const [orderFilter, setOrderFilter] = useState<string>("all");

  const [heroForm, setHeroForm] = useState<HeroData>(storeData.hero);
  const [infoForm, setInfoForm] = useState<RestaurantInfo>(storeData.restaurantInfo);
  const [catForm, setCatForm] = useState({ name: "", icon: "🍽️", description: "", imageUrl: "" });
  const [itemForm, setItemForm] = useState({ name: "", description: "", price: 0, originalPrice: 0, category: "", image: "🍽️", imageUrl: "", isAvailable: true, isNew: false, isPopular: false, rating: 4.5 });

  const tabs = [
    { id: "orders" as AdminTab, label: "إدارة الطلبات", labelEn: "Orders", icon: ClipboardList, badge: orders.length },
    { id: "settings" as AdminTab, label: "الإعدادات", labelEn: "Settings", icon: Settings },
    { id: "hero" as AdminTab, label: "القسم الرئيسي", labelEn: "Hero", icon: Home },
    { id: "categories" as AdminTab, label: "الأقسام", labelEn: "Categories", icon: FolderOpen },
    { id: "menu" as AdminTab, label: "المنيو", labelEn: "Menu", icon: UtensilsCrossed },
    { id: "info" as AdminTab, label: "معلومات المطعم", labelEn: "Info", icon: Info },
  ];

  const emojiOptions = ["🔥","🥪","🍕","🥐","🥗","🥤","🍰","☕","🍔","🌯","🍗","🍖","🥩","🥧","🫓","🥟","🫘","🥬","🍆","🍊","🍋","🍵","🧁","🍯","🍮","🍽️","🍜","🥘","🌮","🍣"];

  const openEditCategory = (cat: Category) => {
    setCatForm({ name: cat.name, icon: cat.icon, description: cat.description, imageUrl: cat.imageUrl || "" });
    setModal({ type: "category", data: cat });
  };

  const openEditMenuItem = (item: MenuItem) => {
    setItemForm({ name: item.name, description: item.description, price: item.price, originalPrice: item.originalPrice || 0, category: item.category, image: item.image, imageUrl: item.imageUrl || "", isAvailable: item.isAvailable, isNew: item.isNew, isPopular: item.isPopular, rating: item.rating });
    setModal({ type: "menuItem", data: item });
  };

  const handleSaveCategory = () => {
    if (!catForm.name.trim()) return;
    const fd = { name: catForm.name, icon: catForm.icon, description: catForm.description, imageUrl: catForm.imageUrl || undefined };
    if (modal.data) updateCategory({ ...modal.data, ...fd }); else addCategory(fd);
    setModal({ type: null }); setCatForm({ name: "", icon: "🍽️", description: "", imageUrl: "" });
  };

  const handleSaveMenuItem = () => {
    if (!itemForm.name.trim() || !itemForm.category) return;
    const d = { ...itemForm, originalPrice: itemForm.originalPrice > 0 ? itemForm.originalPrice : undefined, imageUrl: itemForm.imageUrl || undefined };
    if (modal.data) updateMenuItem({ ...modal.data, ...d }); else addMenuItem(d);
    setModal({ type: null }); setItemForm({ name: "", description: "", price: 0, originalPrice: 0, category: "", image: "🍽️", imageUrl: "", isAvailable: true, isNew: false, isPopular: false, rating: 4.5 });
  };

  const filteredOrders = orderFilter === "all" ? orders : orders.filter((o) => o.status === orderFilter);

  const statusOptions: { value: Order["status"]; label: string }[] = [
    { value: "pending", label: "قيد الانتظار" },
    { value: "preparing", label: "قيد التحضير" },
    { value: "delivering", label: "قيد التوصيل" },
    { value: "delivered", label: "تم التوصيل" },
    { value: "cancelled", label: "ملغي" },
  ];

  return (
    <div className="min-h-screen bg-stone-100" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-l from-amber-700 via-amber-800 to-amber-900 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6" />
            <h1 className="text-xl font-bold">{t("admin_title")}</h1>
            <span className="bg-green-400/30 text-green-200 text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> {settings.language === "ar" ? "مؤمّن" : "Secured"}
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button onClick={() => setShowPasswordModal(true)} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg transition-colors text-sm">
              <Lock className="w-4 h-4" /> {settings.language === "ar" ? "تغيير كلمة المرور" : "Change Password"}
            </button>
            <button onClick={() => setIsAdmin(false)} className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg transition-colors text-sm">
              <Eye className="w-4 h-4" /> {t("admin_preview")}
            </button>
            <button onClick={logout} className="flex items-center gap-2 bg-red-500/40 hover:bg-red-500/60 text-white px-3 py-2 rounded-lg transition-colors text-sm">
              <LogOut className="w-4 h-4" /> {settings.language === "ar" ? "تسجيل الخروج" : "Logout"}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden sticky top-4">
              <div className="p-4 bg-gradient-to-l from-amber-50 to-orange-50 border-b border-amber-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center text-white"><ChefHat className="w-6 h-6" /></div>
                  <div>
                    <h3 className="font-bold text-amber-900">{storeData.restaurantInfo.name}</h3>
                    <p className="text-xs text-amber-600">{settings.language === "ar" ? "لوحة الإدارة" : "Dashboard"}</p>
                  </div>
                </div>
              </div>
              <nav className="p-2">
                {tabs.map((tab) => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? "bg-amber-500 text-white shadow-md shadow-amber-200" : "text-stone-600 hover:bg-stone-50"}`}>
                    <span className="flex items-center gap-3">
                      <tab.icon className="w-5 h-5" />
                      {settings.language === "ar" ? tab.label : tab.labelEn}
                    </span>
                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${activeTab === tab.id ? "bg-white/30" : "bg-amber-100 text-amber-700"}`}>{tab.badge}</span>
                    )}
                  </button>
                ))}
                <div className="border-t border-stone-100 mt-2 pt-2">
                  <button onClick={() => { if (confirm(settings.language === "ar" ? "هل أنت متأكد من إعادة تعيين جميع البيانات؟" : "Reset all data?")) resetData(); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all">
                    <Trash2 className="w-5 h-5" />
                    {settings.language === "ar" ? "إعادة تعيين البيانات" : "Reset Data"}
                  </button>
                </div>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">

            {/* ========== ORDERS TAB ========== */}
            {activeTab === "orders" && (
              <div className="animate-fadeIn space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {[
                    { label: "الكل", count: orders.length, color: "bg-stone-100 text-stone-700", filter: "all" },
                    { label: "انتظار", count: orders.filter(o => o.status === "pending").length, color: "bg-yellow-50 text-yellow-700", filter: "pending" },
                    { label: "تحضير", count: orders.filter(o => o.status === "preparing").length, color: "bg-blue-50 text-blue-700", filter: "preparing" },
                    { label: "توصيل", count: orders.filter(o => o.status === "delivering").length, color: "bg-purple-50 text-purple-700", filter: "delivering" },
                    { label: "مكتمل", count: orders.filter(o => o.status === "delivered").length, color: "bg-green-50 text-green-700", filter: "delivered" },
                  ].map((s) => (
                    <button key={s.filter} onClick={() => setOrderFilter(s.filter)}
                      className={`p-4 rounded-xl border-2 transition-all ${orderFilter === s.filter ? "border-amber-500 shadow-md" : "border-stone-200 hover:border-stone-300"}`}>
                      <div className={`text-2xl font-black ${s.color.split(" ")[1]}`}>{s.count}</div>
                      <div className="text-xs text-stone-500 mt-1">{s.label}</div>
                    </button>
                  ))}
                </div>

                {/* Orders List */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                      <ClipboardList className="w-5 h-5 text-amber-500" />
                      {settings.language === "ar" ? "إدارة الطلبات" : "Order Management"}
                      <span className="text-sm font-normal text-stone-400">({filteredOrders.length} {t("orders_count")})</span>
                    </h2>
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-stone-400" />
                      <select value={orderFilter} onChange={(e) => setOrderFilter(e.target.value)}
                        className="px-3 py-2 border border-stone-200 rounded-xl text-sm text-stone-600 focus:border-amber-500">
                        <option value="all">الكل</option>
                        {statusOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                      </select>
                    </div>
                  </div>

                  {filteredOrders.length === 0 ? (
                    <div className="text-center py-16">
                      <ClipboardList className="w-16 h-16 text-stone-200 mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-stone-500 mb-2">{t("orders_no_orders")}</h3>
                      <p className="text-stone-400 text-sm">{t("orders_no_orders_sub")}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredOrders.map((order) => (
                        <div key={order.id} className="border border-stone-200 rounded-xl overflow-hidden hover:border-amber-300 transition-colors">
                          {/* Order Header */}
                          <div className="bg-stone-50 p-4 flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-4">
                              <div className="bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg font-bold text-sm">#{order.orderNumber}</div>
                              <StatusBadge status={order.status} />
                            </div>
                            <div className="flex items-center gap-3 text-sm text-stone-500">
                              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{new Date(order.createdAt).toLocaleDateString("ar-SA", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                              <span className="font-bold text-amber-700">{formatPrice(order.total)}</span>
                            </div>
                          </div>

                          <div className="p-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {/* Customer Info */}
                              <div className="space-y-2">
                                <h4 className="font-bold text-stone-700 text-sm flex items-center gap-1"><User className="w-4 h-4 text-amber-500" /> {t("orders_customer")}</h4>
                                <div className="text-sm space-y-1.5">
                                  <p className="flex items-center gap-2 text-stone-600"><User className="w-3.5 h-3.5 text-stone-400" /> {order.customer.name}</p>
                                  <p className="flex items-center gap-2 text-stone-600"><Phone className="w-3.5 h-3.5 text-stone-400" /> {order.customer.phone}</p>
                                  <p className="flex items-center gap-2 text-stone-600"><MapPin className="w-3.5 h-3.5 text-stone-400" /> {order.customer.address}</p>
                                  {order.customer.notes && (
                                    <p className="flex items-start gap-2 text-stone-600"><FileText className="w-3.5 h-3.5 text-stone-400 mt-0.5 shrink-0" /> {order.customer.notes}</p>
                                  )}
                                </div>
                              </div>

                              {/* Items */}
                              <div>
                                <h4 className="font-bold text-stone-700 text-sm flex items-center gap-1"><UtensilsCrossed className="w-4 h-4 text-amber-500" /> {t("orders_items")}</h4>
                                <div className="text-sm space-y-1 mt-2">
                                  {order.items.map((item) => (
                                    <div key={item.id} className="flex justify-between text-stone-600">
                                      <span>{item.image} {item.name} ×{item.quantity}</span>
                                      <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Actions */}
                              <div className="space-y-3">
                                <h4 className="font-bold text-stone-700 text-sm flex items-center gap-1"><AlertCircle className="w-4 h-4 text-amber-500" /> {t("orders_update_status")}</h4>
                                <select
                                  value={order.status}
                                  onChange={(e) => updateOrderStatus(order.id, e.target.value as Order["status"])}
                                  className="w-full px-3 py-2 border border-stone-200 rounded-xl text-sm focus:border-amber-500">
                                  {statusOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                                </select>
                                <div className="text-xs text-stone-400 space-y-1">
                                  <p>{t("orders_payment")}: {order.paymentMethod === "cash" ? t("orders_cash") : t("orders_card")}</p>
                                  <p>{t("cart_subtotal")}: {formatPrice(order.subtotal)}</p>
                                  <p>{t("cart_delivery")}: {formatPrice(order.deliveryFee)}</p>
                                  <p className="font-bold text-amber-700 text-sm">{t("orders_total")}: {formatPrice(order.total)}</p>
                                </div>
                                <button onClick={() => { if (confirm("هل أنت متأكد؟")) deleteOrder(order.id); }}
                                  className="w-full flex items-center justify-center gap-1 text-red-500 hover:bg-red-50 py-2 rounded-xl text-sm font-medium transition-colors">
                                  <Trash2 className="w-4 h-4" /> {t("orders_delete")}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ========== SETTINGS TAB ========== */}
            {activeTab === "settings" && (
              <div className="animate-fadeIn space-y-6">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-stone-800 mb-6 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-amber-500" />
                    {settings.language === "ar" ? "الإعدادات العامة" : "General Settings"}
                  </h2>

                  <div className="space-y-8">
                    {/* Language */}
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-3 flex items-center gap-2">
                        <Globe className="w-5 h-5 text-amber-500" />
                        {t("settings_language")}
                      </label>
                      <div className="grid grid-cols-2 gap-4 max-w-sm">
                        <button
                          onClick={() => setLanguage("ar")}
                          className={`p-4 rounded-xl border-2 text-center transition-all ${settings.language === "ar" ? "border-amber-500 bg-amber-50 shadow-md" : "border-stone-200 hover:border-stone-300"}`}>
                          <span className="text-2xl block mb-2">🇸🇦</span>
                          <span className="font-bold text-stone-800">العربية</span>
                          <p className="text-xs text-stone-400 mt-1">RTL - من اليمين لليسار</p>
                        </button>
                        <button
                          onClick={() => setLanguage("en")}
                          className={`p-4 rounded-xl border-2 text-center transition-all ${settings.language === "en" ? "border-amber-500 bg-amber-50 shadow-md" : "border-stone-200 hover:border-stone-300"}`}>
                          <span className="text-2xl block mb-2">🇺🇸</span>
                          <span className="font-bold text-stone-800">English</span>
                          <p className="text-xs text-stone-400 mt-1">LTR - Left to Right</p>
                        </button>
                      </div>
                    </div>

                    {/* Currency */}
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-3 flex items-center gap-2">
                        <Coins className="w-5 h-5 text-amber-500" />
                        {t("settings_currency")}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {currencies.map((cur) => (
                          <button
                            key={cur.code}
                            onClick={() => setCurrency(cur)}
                            className={`p-3 rounded-xl border-2 text-center transition-all ${settings.currency.code === cur.code ? "border-amber-500 bg-amber-50 shadow-md" : "border-stone-200 hover:border-stone-300"}`}>
                            <span className="text-lg font-black text-amber-700 block">{cur.symbol}</span>
                            <span className="text-sm font-bold text-stone-700">{cur.code}</span>
                            <p className="text-xs text-stone-400 mt-0.5">{settings.language === "ar" ? cur.name : cur.nameEn}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Preview */}
                    <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                      <p className="text-sm font-bold text-amber-800 mb-2">معاينة الأسعار:</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[25, 55, 85, 120].map((price) => (
                          <div key={price} className="bg-white rounded-lg p-3 text-center">
                            <span className="text-lg font-black text-amber-700">{formatPrice(price)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========== HERO TAB ========== */}
            {activeTab === "hero" && (
              <div className="space-y-6 animate-fadeIn">
                {/* Hero Background Image */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
                    <span className="text-xl">🖼️</span>
                    {settings.language === "ar" ? "صورة خلفية الواجهة" : "Hero Background Image"}
                  </h2>
                  <p className="text-sm text-stone-500 mb-4">
                    {settings.language === "ar" ? "هذه الصورة تظهر في أعلى الموقع كخلفية رئيسية" : "This image appears at the top of the website as the main background"}
                  </p>
                  <ImageUploader
                    currentImage={heroForm.heroImageUrl}
                    onImageSet={(url) => setHeroForm({...heroForm, heroImageUrl: url})}
                    label={settings.language === "ar" ? "صورة الخلفية الرئيسية" : "Hero Background Image"}
                  />
                  {/* Preview */}
                  {heroForm.heroImageUrl && (
                    <div className="mt-4 rounded-xl overflow-hidden relative h-56 border border-stone-200">
                      <img src={heroForm.heroImageUrl} alt="Hero Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 hero-gradient flex flex-col items-center justify-center text-white text-center p-4">
                        <h3 className="text-xl font-bold mb-2">{heroForm.title}</h3>
                        <p className="text-amber-100 text-sm">{heroForm.subtitle}</p>
                        <button className="mt-3 bg-white text-amber-800 px-4 py-2 rounded-lg text-sm font-bold">{heroForm.buttonText}</button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Hero Text Content */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-stone-800 mb-6 flex items-center gap-2">
                    <Home className="w-5 h-5 text-amber-500" />
                    {settings.language === "ar" ? "محتوى القسم الرئيسي" : "Hero Section Content"}
                  </h2>
                  <div className="space-y-5">
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "العنوان الرئيسي" : "Main Title"}</label><input type="text" value={heroForm.title} onChange={(e) => setHeroForm({...heroForm, title: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "العنوان الفرعي" : "Subtitle"}</label><input type="text" value={heroForm.subtitle} onChange={(e) => setHeroForm({...heroForm, subtitle: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "الوصف" : "Description"}</label><textarea rows={4} value={heroForm.description} onChange={(e) => setHeroForm({...heroForm, description: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800 resize-none" /></div>
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "نص الزر" : "Button Text"}</label><input type="text" value={heroForm.buttonText} onChange={(e) => setHeroForm({...heroForm, buttonText: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                  </div>
                </div>

                <button onClick={() => updateHero(heroForm)} className="flex items-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-amber-200 transition-all">
                  <Save className="w-5 h-5" />
                  {settings.language === "ar" ? "حفظ التغييرات" : "Save Changes"}
                </button>
              </div>
            )}

            {/* ========== CATEGORIES TAB ========== */}
            {activeTab === "categories" && (
              <div className="animate-fadeIn">
                <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-stone-800 flex items-center gap-2"><FolderOpen className="w-5 h-5 text-amber-500" /> {t("admin_categories")}</h2>
                    <button onClick={() => { setCatForm({ name: "", icon: "🍽️", description: "", imageUrl: "" }); setModal({ type: "category", data: null }); }}
                      className="flex items-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:shadow-lg transition-all">
                      <Plus className="w-4 h-4" /> إضافة قسم
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {storeData.categories.map((cat) => (
                      <div key={cat.id} className="border border-stone-200 rounded-xl overflow-hidden hover:border-amber-300 transition-colors group">
                        {cat.imageUrl ? (
                          <div className="relative h-32"><img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-3 text-white"><h4 className="font-bold">{cat.name}</h4></div></div>
                        ) : (
                          <div className="h-32 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center"><span className="text-5xl">{cat.icon}</span></div>
                        )}
                        <div className="p-3 flex items-center justify-between bg-white">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-stone-500">{storeData.menuItems.filter((m) => m.category === cat.id).length} عنصر</span>
                            {cat.imageUrl && <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">📷</span>}
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => openEditCategory(cat)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"><Pencil className="w-4 h-4" /></button>
                            <button onClick={() => { if (confirm("حذف القسم؟")) deleteCategory(cat.id); }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ========== MENU TAB ========== */}
            {activeTab === "menu" && (
              <div className="animate-fadeIn">
                <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-stone-800 flex items-center gap-2"><UtensilsCrossed className="w-5 h-5 text-amber-500" /> {t("admin_menu")} ({storeData.menuItems.length})</h2>
                    <button onClick={() => { setItemForm({ name: "", description: "", price: 0, originalPrice: 0, category: storeData.categories[0]?.id || "", image: "🍽️", imageUrl: "", isAvailable: true, isNew: false, isPopular: false, rating: 4.5 }); setModal({ type: "menuItem", data: null }); }}
                      className="flex items-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:shadow-lg transition-all">
                      <Plus className="w-4 h-4" /> إضافة عنصر
                    </button>
                  </div>
                  <div className="space-y-3">
                    {storeData.menuItems.map((item) => {
                      const cat = storeData.categories.find((c) => c.id === item.category);
                      return (
                        <div key={item.id} className="border border-stone-200 rounded-xl overflow-hidden hover:border-amber-300 transition-colors group">
                          <div className="flex items-center gap-4 p-4">
                            {item.imageUrl ? (
                              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0"><img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" /></div>
                            ) : (<span className="text-4xl shrink-0">{item.image}</span>)}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h4 className="font-bold text-stone-800">{item.name}</h4>
                                {item.isNew && <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold">جديد</span>}
                                {item.isPopular && <span className="bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full font-bold">⭐</span>}
                                {!item.isAvailable && <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-bold">غير متاح</span>}
                              </div>
                              <p className="text-sm text-stone-500 line-clamp-1">{item.description}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-amber-700 font-bold">{formatPrice(item.price)}</span>
                                {item.originalPrice && <span className="text-stone-400 text-sm line-through">{formatPrice(item.originalPrice)}</span>}
                                <span className="text-xs text-stone-400">| {cat?.name}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                              <button onClick={() => openEditMenuItem(item)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"><Pencil className="w-4 h-4" /></button>
                              <button onClick={() => { if (confirm("حذف؟")) deleteMenuItem(item.id); }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ========== INFO TAB ========== */}
            {activeTab === "info" && (
              <div className="space-y-6 animate-fadeIn">
                {/* Logo Section */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
                    <span className="text-xl">🎨</span>
                    {settings.language === "ar" ? "شعار المطعم (اللوجو)" : "Restaurant Logo"}
                  </h2>
                  <p className="text-sm text-stone-500 mb-4">
                    {settings.language === "ar" ? "الشعار يظهر في شريط التنقل، الفوتر، وشاشة الدخول" : "Logo appears in the navbar, footer, and login screen"}
                  </p>

                  <div className="flex flex-col sm:flex-row items-start gap-6">
                    {/* Current Logo Preview */}
                    <div className="shrink-0">
                      <div className="w-32 h-32 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-dashed border-stone-200 flex items-center justify-center overflow-hidden">
                        {infoForm.logoUrl ? (
                          <img src={infoForm.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        ) : (
                          <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg">
                            {infoForm.nameEn ? infoForm.nameEn.charAt(0) : "B"}
                          </div>
                        )}
                      </div>
                      {infoForm.logoUrl && (
                        <button onClick={() => setInfoForm({...infoForm, logoUrl: ""})}
                          className="mt-2 text-red-500 text-xs font-medium hover:text-red-600 transition-colors block mx-auto">
                          {settings.language === "ar" ? "إزالة الشعار" : "Remove Logo"}
                        </button>
                      )}
                    </div>

                    {/* Upload Options */}
                    <div className="flex-1 min-w-0 space-y-3">
                      <ImageUploader
                        currentImage={infoForm.logoUrl}
                        onImageSet={(url) => setInfoForm({...infoForm, logoUrl: url})}
                        label={settings.language === "ar" ? "رفع شعار جديد" : "Upload New Logo"}
                      />
                    </div>
                  </div>

                  {/* Logo Usage Preview */}
                  <div className="mt-6 p-4 bg-stone-50 rounded-xl">
                    <p className="text-xs font-bold text-stone-500 mb-3">
                      {settings.language === "ar" ? "معاينة مظهر الشعار:" : "Logo appearance preview:"}
                    </p>
                    <div className="flex items-center gap-6">
                      {/* Navbar preview */}
                      <div className="bg-white rounded-lg px-4 py-2 border border-stone-200 flex items-center gap-2">
                        {infoForm.logoUrl ? (
                          <img src={infoForm.logoUrl} alt="" className="w-8 h-8 object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        ) : (
                          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-white font-black text-xs">
                            {infoForm.nameEn ? infoForm.nameEn.charAt(0) : "B"}
                          </div>
                        )}
                        <span className="font-black text-stone-800 text-sm">{infoForm.nameEn || "BARLEY"}</span>
                      </div>
                      {/* Dark preview */}
                      <div className="bg-stone-900 rounded-lg px-4 py-2 flex items-center gap-2">
                        {infoForm.logoUrl ? (
                          <img src={infoForm.logoUrl} alt="" className="w-8 h-8 object-contain brightness-0 invert" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        ) : (
                          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-white font-black text-xs">
                            {infoForm.nameEn ? infoForm.nameEn.charAt(0) : "B"}
                          </div>
                        )}
                        <span className="font-black text-white text-sm">{infoForm.nameEn || "BARLEY"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Restaurant Info */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-bold text-stone-800 mb-6 flex items-center gap-2"><Info className="w-5 h-5 text-amber-500" /> {t("admin_info")}</h2>
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "اسم المطعم (عربي)" : "Name (Arabic)"}</label><input type="text" value={infoForm.name} onChange={(e) => setInfoForm({...infoForm, name: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                      <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "اسم المطعم (إنجليزي)" : "Name (English)"}</label><input type="text" value={infoForm.nameEn} onChange={(e) => setInfoForm({...infoForm, nameEn: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "رقم الهاتف" : "Phone"}</label><input type="text" value={infoForm.phone} onChange={(e) => setInfoForm({...infoForm, phone: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                      <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "واتساب" : "WhatsApp"}</label><input type="text" value={infoForm.whatsapp} onChange={(e) => setInfoForm({...infoForm, whatsapp: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                    </div>
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "العنوان" : "Address"}</label><input type="text" value={infoForm.address} onChange={(e) => setInfoForm({...infoForm, address: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "البريد الإلكتروني" : "Email"}</label><input type="email" value={infoForm.email} onChange={(e) => setInfoForm({...infoForm, email: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "ساعات العمل" : "Working Hours"}</label><input type="text" value={infoForm.workingHours} onChange={(e) => setInfoForm({...infoForm, workingHours: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                      <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "رسوم التوصيل" : "Delivery Fee"}</label><input type="text" value={infoForm.deliveryFee} onChange={(e) => setInfoForm({...infoForm, deliveryFee: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                      <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "الحد الأدنى" : "Min Order"}</label><input type="text" value={infoForm.minOrder} onChange={(e) => setInfoForm({...infoForm, minOrder: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                    </div>
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "نبذة عن المطعم" : "About"}</label><textarea rows={4} value={infoForm.aboutText} onChange={(e) => setInfoForm({...infoForm, aboutText: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800 resize-none" /></div>
                    <div><label className="block text-sm font-medium text-stone-600 mb-2">{settings.language === "ar" ? "المميزات" : "Features"}</label><textarea rows={6} value={infoForm.features.join("\n")} onChange={(e) => setInfoForm({...infoForm, features: e.target.value.split("\n").filter(f => f.trim())})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800 resize-none" /></div>
                  </div>
                </div>

                <button onClick={() => updateRestaurantInfo(infoForm)} className="flex items-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                  <Save className="w-5 h-5" />
                  {settings.language === "ar" ? "حفظ جميع التغييرات" : "Save All Changes"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========== CATEGORY MODAL ========== */}
      {modal.type === "category" && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModal({ type: null })}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto animate-fadeInUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6"><h3 className="text-lg font-bold text-stone-800">{modal.data ? "تعديل قسم" : "إضافة قسم جديد"}</h3><button onClick={() => setModal({ type: null })} className="p-1 hover:bg-stone-100 rounded-lg"><X className="w-5 h-5 text-stone-500" /></button></div>
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-stone-600 mb-2">اسم القسم</label><input type="text" value={catForm.name} onChange={(e) => setCatForm({...catForm, name: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" placeholder="مثال: المشويات" /></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">أيقونة القسم</label><div className="flex flex-wrap gap-2 p-3 border border-stone-200 rounded-xl">{emojiOptions.map((e) => (<button key={e} onClick={() => setCatForm({...catForm, icon: e})} className={`text-2xl p-1 rounded-lg transition-all ${catForm.icon === e ? "bg-amber-100 ring-2 ring-amber-500" : "hover:bg-stone-100"}`}>{e}</button>))}</div></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">وصف القسم</label><input type="text" value={catForm.description} onChange={(e) => setCatForm({...catForm, description: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
              <ImageUploader currentImage={catForm.imageUrl} onImageSet={(url) => setCatForm({...catForm, imageUrl: url})} label="صورة القسم" />
              <button onClick={handleSaveCategory} className="w-full flex items-center justify-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"><Save className="w-5 h-5" />{modal.data ? "حفظ التعديلات" : "إضافة القسم"}</button>
            </div>
          </div>
        </div>
      )}

      {/* ========== MENU ITEM MODAL ========== */}
      {modal.type === "menuItem" && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModal({ type: null })}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fadeInUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6"><h3 className="text-lg font-bold text-stone-800">{modal.data ? "تعديل عنصر" : "إضافة عنصر جديد"}</h3><button onClick={() => setModal({ type: null })} className="p-1 hover:bg-stone-100 rounded-lg"><X className="w-5 h-5 text-stone-500" /></button></div>
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-stone-600 mb-2">اسم العنصر</label><input type="text" value={itemForm.name} onChange={(e) => setItemForm({...itemForm, name: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">الوصف</label><textarea rows={3} value={itemForm.description} onChange={(e) => setItemForm({...itemForm, description: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800 resize-none" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-stone-600 mb-2">السعر</label><input type="number" value={itemForm.price} onChange={(e) => setItemForm({...itemForm, price: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
                <div><label className="block text-sm font-medium text-stone-600 mb-2">قبل الخصم</label><input type="number" value={itemForm.originalPrice} onChange={(e) => setItemForm({...itemForm, originalPrice: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" /></div>
              </div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">القسم</label><select value={itemForm.category} onChange={(e) => setItemForm({...itemForm, category: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800"><option value="">اختر</option>{storeData.categories.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}</select></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">أيقونة</label><div className="flex flex-wrap gap-2 p-3 border border-stone-200 rounded-xl">{emojiOptions.map((e) => (<button key={e} onClick={() => setItemForm({...itemForm, image: e})} className={`text-2xl p-1 rounded-lg transition-all ${itemForm.image === e ? "bg-amber-100 ring-2 ring-amber-500" : "hover:bg-stone-100"}`}>{e}</button>))}</div></div>
              <ImageUploader currentImage={itemForm.imageUrl} onImageSet={(url) => setItemForm({...itemForm, imageUrl: url})} label="صورة الطبق (من جهازك)" />
              <div><label className="block text-sm font-medium text-stone-600 mb-2">التقييم ({itemForm.rating})</label><input type="range" min="1" max="5" step="0.1" value={itemForm.rating} onChange={(e) => setItemForm({...itemForm, rating: Number(e.target.value)})} className="w-full accent-amber-500" /></div>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 cursor-pointer"><button onClick={() => setItemForm({...itemForm, isAvailable: !itemForm.isAvailable})} className={`p-1 ${itemForm.isAvailable ? "text-green-600" : "text-stone-400"}`}>{itemForm.isAvailable ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}</button><span className="text-sm text-stone-600">متاح</span></label>
                <label className="flex items-center gap-2 cursor-pointer"><button onClick={() => setItemForm({...itemForm, isNew: !itemForm.isNew})} className={`p-1 ${itemForm.isNew ? "text-green-600" : "text-stone-400"}`}>{itemForm.isNew ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}</button><span className="text-sm text-stone-600">جديد</span></label>
                <label className="flex items-center gap-2 cursor-pointer"><button onClick={() => setItemForm({...itemForm, isPopular: !itemForm.isPopular})} className={`p-1 ${itemForm.isPopular ? "text-amber-600" : "text-stone-400"}`}>{itemForm.isPopular ? <Star className="w-6 h-6 fill-amber-500" /> : <Star className="w-6 h-6" />}</button><span className="text-sm text-stone-600">مميز</span></label>
              </div>
              <button onClick={handleSaveMenuItem} className="w-full flex items-center justify-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"><Save className="w-5 h-5" />{modal.data ? "حفظ" : "إضافة"}</button>
            </div>
          </div>
        </div>
      )}

      {/* ========== PASSWORD CHANGE MODAL ========== */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setShowPasswordModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md animate-fadeInUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-500" />
                {settings.language === "ar" ? "تغيير كلمة المرور" : "Change Password"}
              </h3>
              <button onClick={() => { setShowPasswordModal(false); setPassError(""); setPassForm({ old: "", new_: "", confirm: "" }); }} className="p-1 hover:bg-stone-100 rounded-lg">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">
                  {settings.language === "ar" ? "كلمة المرور الحالية" : "Current Password"}
                </label>
                <input type="password" value={passForm.old}
                  onChange={(e) => setPassForm({ ...passForm, old: e.target.value })}
                  className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">
                  {settings.language === "ar" ? "كلمة المرور الجديدة" : "New Password"}
                </label>
                <input type="password" value={passForm.new_}
                  onChange={(e) => setPassForm({ ...passForm, new_: e.target.value })}
                  className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-2">
                  {settings.language === "ar" ? "تأكيد كلمة المرور الجديدة" : "Confirm New Password"}
                </label>
                <input type="password" value={passForm.confirm}
                  onChange={(e) => setPassForm({ ...passForm, confirm: e.target.value })}
                  className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" />
              </div>

              {passError && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl animate-fadeIn">
                  {passError}
                </div>
              )}

              <button
                onClick={() => {
                  setPassError("");
                  if (!passForm.old || !passForm.new_ || !passForm.confirm) {
                    setPassError(settings.language === "ar" ? "يرجى ملء جميع الحقول" : "Please fill all fields");
                    return;
                  }
                  if (passForm.new_ !== passForm.confirm) {
                    setPassError(settings.language === "ar" ? "كلمة المرور الجديدة غير متطابقة" : "Passwords do not match");
                    return;
                  }
                  if (passForm.new_.length < 4) {
                    setPassError(settings.language === "ar" ? "كلمة المرور يجب أن تكون 4 أحرف على الأقل" : "Password must be at least 4 characters");
                    return;
                  }
                  const success = changePassword(passForm.old, passForm.new_);
                  if (success) {
                    setShowPasswordModal(false);
                    setPassForm({ old: "", new_: "", confirm: "" });
                  } else {
                    setPassError(settings.language === "ar" ? "كلمة المرور الحالية غير صحيحة" : "Current password is incorrect");
                  }
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                <Save className="w-5 h-5" />
                {settings.language === "ar" ? "تغيير كلمة المرور" : "Change Password"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
