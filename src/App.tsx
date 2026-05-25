import React, { useState, useEffect } from "react";
import {
  ShoppingCart, Menu, X, Plus, Minus, Trash2, Star,
  Clock, MapPin, Phone, Mail, Settings, Search, BadgePercent,
  Truck, Award, Heart, ArrowUp, Send, CreditCard,
  CheckCircle, Sparkles, Globe, Coins,
} from "lucide-react";
import { StoreProvider, useStore } from "./context/StoreContext";
import AdminPanel from "./components/AdminPanel";
import { currencies } from "./types";

// ==================== LOGO COMPONENT ====================
const Logo: React.FC<{ size?: "sm" | "md" | "lg"; white?: boolean; className?: string }> = ({ size = "md", white = false, className = "" }) => {
  const { storeData } = useStore();
  const { logoUrl, nameEn } = storeData.restaurantInfo;
  const letter = nameEn ? nameEn.charAt(0) : "B";

  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-20 h-20 text-3xl" };
  const containerSizes = { sm: "gap-1.5", md: "gap-2", lg: "gap-3" };
  const textSizes = { sm: "text-sm", md: "text-xl", lg: "text-3xl" };

  return (
    <div className={`flex items-center ${containerSizes[size]} ${className}`}>
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={nameEn}
          className={`${sizes[size].split(" ").slice(0, 2).join(" ")} object-contain rounded-lg ${white ? "brightness-0 invert" : ""}`}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
            (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
          }}
        />
      ) : null}
      <div
        className={`${sizes[size]} bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-amber-200/30 ${logoUrl ? "hidden" : ""}`}
      >
        {letter}
      </div>
      {size !== "sm" && (
        <span className={`${textSizes[size]} font-black tracking-tight transition-colors ${white ? "text-white" : "text-amber-800"}`}>
          {nameEn}
        </span>
      )}
    </div>
  );
};

// ==================== SAFE IMAGE ====================
const SafeImage: React.FC<{
  src?: string; alt: string; className?: string;
  fallbackIcon?: string; fallbackClassName?: string;
}> = ({ src, alt, className, fallbackIcon = "🍽️", fallbackClassName }) => {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (!src || error) return (
    <div className={fallbackClassName || "bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center"}>
      <span className="text-7xl">{fallbackIcon}</span>
    </div>
  );
  return (
    <>
      {!loaded && <div className={fallbackClassName || "bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center animate-pulse"}><span className="text-7xl opacity-50">{fallbackIcon}</span></div>}
      <img src={src} alt={alt} className={`${className} ${loaded ? "" : "hidden"}`} onLoad={() => setLoaded(true)} onError={() => setError(true)} />
    </>
  );
};

// ==================== LOGIN SCREEN ====================
const LoginScreen: React.FC = () => {
  const { login, setIsAdmin, settings, storeData } = useStore();
  const { restaurantInfo } = storeData;
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setError(false);
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-800 via-amber-900 to-stone-900 flex items-center justify-center p-4" dir={settings.language === "ar" ? "rtl" : "ltr"}>
      <div className={`bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl ${shake ? "animate-[shake_0.5s_ease-in-out]" : ""}`}>
        {/* Logo */}
        <div className="text-center mb-8">
          {restaurantInfo.logoUrl ? (
            <img src={restaurantInfo.logoUrl} alt={restaurantInfo.nameEn} className="w-20 h-20 object-contain mx-auto mb-4 rounded-2xl" />
          ) : (
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl mx-auto mb-4 shadow-xl shadow-amber-200/30">
              {restaurantInfo.nameEn ? restaurantInfo.nameEn.charAt(0) : "B"}
            </div>
          )}
          <h1 className="text-2xl font-black text-stone-800 mb-1">
            {settings.language === "ar" ? restaurantInfo.name : restaurantInfo.nameEn + " Restaurant"}
          </h1>
          <p className="text-stone-400 text-sm">
            {settings.language === "ar" ? "لوحة التحكم الإدارية" : "Admin Dashboard"}
          </p>
        </div>

        {/* Lock Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-2">
              {settings.language === "ar" ? "كلمة المرور" : "Password"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              className={`w-full px-4 py-3.5 border-2 rounded-xl text-stone-800 text-center text-lg font-medium transition-colors ${
                error ? "border-red-400 bg-red-50" : "border-stone-200 focus:border-amber-500"
              }`}
              placeholder="••••••••"
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 text-center font-medium animate-fadeIn">
                {settings.language === "ar" ? "❌ كلمة المرور غير صحيحة" : "❌ Incorrect password"}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-l from-amber-500 to-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-amber-200 transition-all hover:-translate-y-0.5"
          >
            {settings.language === "ar" ? "تسجيل الدخول" : "Login"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsAdmin(false)}
            className="text-stone-400 hover:text-stone-600 text-sm font-medium transition-colors"
          >
            ← {settings.language === "ar" ? "العودة للمتجر" : "Back to Store"}
          </button>
        </div>

        <div className="mt-4 p-3 bg-amber-50 rounded-xl text-center">
          <p className="text-xs text-amber-700 font-medium">
            {settings.language === "ar" ? "كلمة المرور الافتراضية:" : "Default password:"} <span className="font-bold">barley2024</span>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  );
};

// ==================== MAIN APP ====================
const AppContent: React.FC = () => {
  const { isAdmin, authenticated, toast } = useStore();

  // Show login if admin requested but not authenticated
  if (isAdmin && !authenticated) return <LoginScreen />;
  // Show admin panel if authenticated
  if (isAdmin && authenticated) return <AdminPanel />;

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <CategoriesSection />
      <MenuSection />
      <PopularItems />
      <AboutSection />
      <Footer />
      <CartDrawer />
      <CheckoutModal />
      <ScrollToTop />
      <SettingsModal />
      {toast && (
        <div className="fixed bottom-6 left-6 z-[100] toast">
          <div className="bg-stone-800 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-sm font-medium">
            <CheckCircle className="w-5 h-5 text-green-400" />{toast}
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => (
  <StoreProvider><AppContent /></StoreProvider>
);
export default App;

// ==================== SETTINGS MODAL ====================
const SettingsModal: React.FC = () => {
  const { settings, setLanguage, setCurrency, t } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Settings Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-gradient-to-br from-stone-700 to-stone-900 text-white rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl hover:-translate-y-1 transition-all animate-fadeIn"
        title={t("nav_settings")}
      >
        <Settings className="w-5 h-5" />
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 animate-fadeIn" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md animate-fadeInUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-stone-800 flex items-center gap-2"><Settings className="w-5 h-5 text-amber-500" /> {t("nav_settings")}</h3>
              <button onClick={() => setOpen(false)} className="p-1 hover:bg-stone-100 rounded-lg"><X className="w-5 h-5 text-stone-500" /></button>
            </div>

            <div className="space-y-6">
              {/* Language */}
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-3 flex items-center gap-2"><Globe className="w-4 h-4 text-amber-500" /> {t("settings_language")}</label>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setLanguage("ar")}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${settings.language === "ar" ? "border-amber-500 bg-amber-50" : "border-stone-200 hover:border-stone-300"}`}>
                    <span className="text-xl">🇸🇦</span>
                    <p className="font-bold text-sm mt-1">العربية</p>
                  </button>
                  <button onClick={() => setLanguage("en")}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${settings.language === "en" ? "border-amber-500 bg-amber-50" : "border-stone-200 hover:border-stone-300"}`}>
                    <span className="text-xl">🇺🇸</span>
                    <p className="font-bold text-sm mt-1">English</p>
                  </button>
                </div>
              </div>

              {/* Currency */}
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-3 flex items-center gap-2"><Coins className="w-4 h-4 text-amber-500" /> {t("settings_currency")}</label>
                <div className="grid grid-cols-3 gap-2">
                  {currencies.map((cur) => (
                    <button key={cur.code} onClick={() => setCurrency(cur)}
                      className={`p-2 rounded-xl border-2 text-center transition-all text-xs ${settings.currency.code === cur.code ? "border-amber-500 bg-amber-50" : "border-stone-200 hover:border-stone-300"}`}>
                      <span className="font-bold text-amber-700 block">{cur.symbol}</span>
                      <span className="text-stone-500">{cur.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={() => setOpen(false)} className="w-full bg-gradient-to-l from-amber-500 to-amber-600 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                {settings.language === "ar" ? "تم" : "Done"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ==================== NAVBAR ====================
const Navbar: React.FC = () => {
  const { storeData, getCartCount, setIsCartOpen, setIsAdmin, settings, t } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = getCartCount();
  const isRtl = settings.language === "ar";

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobileOpen(false); };

  const navItems = [
    { label: t("nav_home"), id: "hero" },
    { label: t("nav_categories"), id: "categories" },
    { label: t("nav_menu"), id: "menu" },
    { label: t("nav_about"), id: "about" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`} dir={isRtl ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2">
            {storeData.restaurantInfo.logoUrl ? (
              <Logo size="sm" white={!scrolled} />
            ) : (
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-amber-200">
                {storeData.restaurantInfo.nameEn ? storeData.restaurantInfo.nameEn.charAt(0) : "B"}
              </div>
            )}
            {!storeData.restaurantInfo.logoUrl && (
              <span className={`text-xl font-black tracking-tight transition-colors ${scrolled ? "text-amber-800" : "text-white"}`}>
                {storeData.restaurantInfo.nameEn}
              </span>
            )}
          </div>
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className={`text-sm font-medium transition-colors hover:text-amber-500 ${scrolled ? "text-stone-600" : "text-white/90"}`}>{item.label}</button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setIsCartOpen(true)} className={`relative p-2.5 rounded-xl transition-all ${scrolled ? "bg-amber-50 text-amber-700 hover:bg-amber-100" : "bg-white/20 text-white hover:bg-white/30"}`}>
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold badge-pulse">{cartCount}</span>}
            </button>
            <button onClick={() => setIsAdmin(true)} className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${scrolled ? "bg-stone-100 text-stone-600 hover:bg-stone-200" : "bg-white/10 text-white/80 hover:bg-white/20"}`}>
              <Settings className="w-4 h-4" />{t("nav_admin")}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className={`md:hidden p-2.5 rounded-xl transition-all ${scrolled ? "text-stone-700" : "text-white"}`}>
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 shadow-xl animate-fadeIn">
          <div className="p-4 space-y-2">
            {navItems.map((item) => (<button key={item.id} onClick={() => scrollTo(item.id)} className="w-full text-right px-4 py-3 text-stone-700 hover:bg-amber-50 rounded-xl transition-colors font-medium">{item.label}</button>))}
            <button onClick={() => { setIsAdmin(true); setMobileOpen(false); }} className="w-full flex items-center gap-2 px-4 py-3 text-amber-700 bg-amber-50 rounded-xl font-medium"><Settings className="w-5 h-5" />{t("nav_admin")}</button>
          </div>
        </div>
      )}
    </nav>
  );
};

// ==================== HERO ====================
const HeroSection: React.FC = () => {
  const { storeData, t } = useStore();
  const { hero, restaurantInfo } = storeData;
  const heroImg = hero.heroImageUrl || "/images/hero.jpg";

  return (
    <section id="hero" className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <SafeImage src={heroImg} alt={restaurantInfo.name} className="w-full h-full object-cover" fallbackClassName="w-full h-full bg-gradient-to-br from-amber-800 via-amber-900 to-stone-900" />
      </div>
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-20 left-10 text-6xl opacity-20 animate-float">🌾</div>
      <div className="absolute bottom-32 right-16 text-5xl opacity-20 animate-float delay-200">🌿</div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
            <Sparkles className="w-4 h-4" /><span>{t("hero_badge")}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight mb-6 animate-fadeInUp">{hero.title}</h1>
          <p className="text-xl sm:text-2xl text-amber-100 font-medium mb-4 animate-fadeInUp delay-100">{hero.subtitle}</p>
          <p className="text-base sm:text-lg text-amber-200/80 leading-relaxed mb-8 max-w-2xl animate-fadeInUp delay-200">{hero.description}</p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fadeInUp delay-300">
            <button onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center justify-center gap-2 bg-white text-amber-800 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
              {hero.buttonText}<Sparkles className="w-5 h-5" />
            </button>
            <a href={`https://wa.me/${restaurantInfo.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm text-white px-8 py-4 rounded-2xl font-bold text-lg border border-white/30 hover:bg-white/25 transition-all">
              <Phone className="w-5 h-5" />{t("hero_call")}
            </a>
          </div>
          <div className="flex flex-wrap gap-8 mt-12 animate-fadeInUp delay-400">
            {[{ value: "+5000", label: t("hero_stat1") }, { value: "4.9", label: t("hero_stat2"), icon: "⭐" }, { value: "30", label: t("hero_stat3") }].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-black text-white flex items-center justify-center gap-1">{s.icon && <span>{s.icon}</span>}{s.value}</div>
                <div className="text-sm text-amber-200">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0"><svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 50L48 45C96 40 192 30 288 35C384 40 480 60 576 65C672 70 768 60 864 50C960 40 1056 30 1152 35C1248 40 1344 60 1392 70L1440 80V100H0V50Z" fill="#fafaf9" /></svg></div>
    </section>
  );
};

// ==================== STATS BAR ====================
const StatsBar: React.FC = () => {
  const { t } = useStore();
  const features = [
    { icon: Truck, label: t("stat_free_delivery"), sub: t("stat_free_delivery_sub"), color: "text-blue-500", bg: "bg-blue-50" },
    { icon: Clock, label: t("stat_fast"), sub: t("stat_fast_sub"), color: "text-green-500", bg: "bg-green-50" },
    { icon: Award, label: t("stat_quality"), sub: t("stat_quality_sub"), color: "text-amber-500", bg: "bg-amber-50" },
    { icon: Heart, label: t("stat_satisfaction"), sub: t("stat_satisfaction_sub"), color: "text-red-500", bg: "bg-red-50" },
  ];
  return (
    <div className="relative -mt-8 z-20 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="bg-white rounded-2xl shadow-xl shadow-stone-200/50 p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((f, i) => (<div key={i} className="flex items-center gap-3"><div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center shrink-0`}><f.icon className={`w-6 h-6 ${f.color}`} /></div><div><h4 className="font-bold text-stone-800 text-sm">{f.label}</h4><p className="text-xs text-stone-500">{f.sub}</p></div></div>))}
      </div>
    </div>
  );
};

// ==================== CATEGORIES ====================
const CategoriesSection: React.FC = () => {
  const { storeData, t } = useStore();
  return (
    <section id="categories" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-bold mb-4">{t("cat_badge")}</span>
          <h2 className="text-3xl md:text-4xl font-black text-stone-800 mb-3">{t("cat_title")}</h2>
          <p className="text-stone-500 max-w-lg mx-auto">{t("cat_subtitle")}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {storeData.categories.map((cat, index) => (
            <button key={cat.id} onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
              className="card-hover rounded-2xl overflow-hidden text-center border border-stone-100 hover:border-amber-200 group animate-fadeInUp bg-white" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="relative h-28 overflow-hidden">
                <SafeImage src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" fallbackIcon={cat.icon} fallbackClassName="w-full h-full" />
                {cat.imageUrl && <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />}
              </div>
              <div className="p-3">
                <h3 className="font-bold text-stone-800 text-sm mb-1">{cat.name}</h3>
                <p className="text-xs text-stone-400 line-clamp-1">{cat.description}</p>
                <span className="text-xs text-amber-600 mt-1 block">{storeData.menuItems.filter((m) => m.category === cat.id).length} {t("cat_items")}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== MENU ====================
const MenuSection: React.FC = () => {
  const { storeData, addToCart, t, formatPrice } = useStore();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = storeData.menuItems.filter((item) => {
    const mc = activeCategory === "all" || item.category === activeCategory;
    const ms = item.name.includes(searchQuery) || item.description.includes(searchQuery);
    return mc && ms && item.isAvailable;
  });

  return (
    <section id="menu" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-block bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-bold mb-4">{t("menu_badge")}</span>
          <h2 className="text-3xl md:text-4xl font-black text-stone-800 mb-3">{t("menu_title")}</h2>
          <p className="text-stone-500 max-w-lg mx-auto">{t("menu_subtitle")}</p>
        </div>
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input type="text" placeholder={t("menu_search")} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 border border-stone-200 rounded-2xl focus:border-amber-500 transition-colors text-stone-800 bg-stone-50" />
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button onClick={() => setActiveCategory("all")} className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeCategory === "all" ? "category-active" : "bg-stone-100 text-stone-600 hover:bg-stone-200"}`}>{t("menu_all")}</button>
          {storeData.categories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeCategory === cat.id ? "category-active" : "bg-stone-100 text-stone-600 hover:bg-stone-200"}`}>
              <span>{cat.icon}</span>{cat.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map((item, index) => (
            <div key={item.id} className="card-hover bg-white border border-stone-100 rounded-2xl overflow-hidden group animate-fadeInUp" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="relative overflow-hidden">
                <div className={item.imageUrl ? "h-48" : ""}>
                  <SafeImage src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" fallbackIcon={item.image} fallbackClassName={item.imageUrl ? "h-48" : "h-40"} />
                </div>
                {item.imageUrl && <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />}
                <div className="absolute top-3 right-3 flex flex-col gap-1">
                  {item.isNew && <span className="bg-green-500 text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg"><Sparkles className="w-3 h-3" />{t("menu_new")}</span>}
                  {item.isPopular && <span className="bg-amber-500 text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg"><Star className="w-3 h-3 fill-white" />{t("menu_featured")}</span>}
                  {item.originalPrice && <span className="bg-red-500 text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg"><BadgePercent className="w-3 h-3" />{t("menu_discount")}</span>}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1 mb-2"><Star className="w-4 h-4 text-amber-400 fill-amber-400" /><span className="text-sm font-bold text-stone-700">{item.rating}</span></div>
                <h3 className="font-bold text-stone-800 text-lg mb-1">{item.name}</h3>
                <p className="text-sm text-stone-500 mb-4 line-clamp-2 leading-relaxed">{item.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-amber-700">{formatPrice(item.price)}</span>
                    {item.originalPrice && <span className="text-sm text-stone-400 line-through">{formatPrice(item.originalPrice)}</span>}
                  </div>
                  <button onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
                    className="w-11 h-11 bg-gradient-to-br from-amber-400 to-amber-600 text-white rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-amber-200 transition-all hover:scale-105">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredItems.length === 0 && (
          <div className="text-center py-16"><span className="text-6xl block mb-4">🔍</span><h3 className="text-xl font-bold text-stone-600 mb-2">{t("menu_empty")}</h3><p className="text-stone-400">{t("menu_empty_sub")}</p></div>
        )}
      </div>
    </section>
  );
};

// ==================== POPULAR ====================
const PopularItems: React.FC = () => {
  const { storeData, addToCart, t, formatPrice } = useStore();
  const popular = storeData.menuItems.filter((m) => m.isPopular && m.isAvailable).slice(0, 4);
  if (popular.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-amber-800 via-amber-900 to-stone-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block bg-white/10 text-amber-200 px-4 py-1 rounded-full text-sm font-bold mb-4 border border-white/10">{t("popular_badge")}</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">{t("popular_title")}</h2>
          <p className="text-amber-200/70 max-w-lg mx-auto">{t("popular_subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popular.map((item, index) => (
            <div key={item.id} className="glass rounded-2xl overflow-hidden card-hover animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="h-44 relative overflow-hidden">
                <SafeImage src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" fallbackIcon={item.image} fallbackClassName="h-full" />
                {item.imageUrl && (<><div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" /><div className="absolute bottom-3 right-3 left-3"><h3 className="font-bold text-white text-lg">{item.name}</h3></div></>)}
              </div>
              <div className="p-4">
                {!item.imageUrl && <h3 className="font-bold text-white text-lg mb-2">{item.name}</h3>}
                {!item.imageUrl && <p className="text-amber-200/70 text-sm mb-4 line-clamp-2">{item.description}</p>}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black text-amber-400">{formatPrice(item.price)}</span>
                  <button onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
                    className="flex items-center gap-1 bg-amber-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-amber-400 transition-colors">
                    <Plus className="w-4 h-4" />{t("popular_add")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== ABOUT ====================
const AboutSection: React.FC = () => {
  const { storeData, t } = useStore();
  const { restaurantInfo } = storeData;
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-bold mb-4">{t("about_badge")}</span>
            <h2 className="text-3xl md:text-4xl font-black text-stone-800 mb-6">{t("about_title")}</h2>
            <p className="text-stone-600 leading-relaxed text-lg mb-8">{restaurantInfo.aboutText}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {restaurantInfo.features.map((f, i) => (<div key={i} className="flex items-center gap-3"><div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center shrink-0"><CheckCircle className="w-4 h-4 text-amber-600" /></div><span className="text-stone-700 text-sm font-medium">{f}</span></div>))}
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${restaurantInfo.phone}`} className="inline-flex items-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"><Phone className="w-5 h-5" />{t("about_call")}</a>
              <a href={`https://wa.me/${restaurantInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-all"><Send className="w-5 h-5" />{t("about_whatsapp")}</a>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { icon: MapPin, title: t("about_address"), text: restaurantInfo.address, bg: "bg-amber-100", ic: "text-amber-600" },
              { icon: Clock, title: t("about_hours"), text: restaurantInfo.workingHours, bg: "bg-blue-100", ic: "text-blue-600" },
              { icon: Phone, title: t("about_phone"), text: restaurantInfo.phone, bg: "bg-green-100", ic: "text-green-600" },
              { icon: Truck, title: t("about_delivery"), text: `${t("delivery_fee_label")} ${restaurantInfo.deliveryFee} | ${t("min_order_label")} ${restaurantInfo.minOrder}`, bg: "bg-purple-100", ic: "text-purple-600" },
            ].map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-stone-100 card-hover">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 ${c.bg} rounded-2xl flex items-center justify-center shrink-0`}><c.icon className={`w-7 h-7 ${c.ic}`} /></div>
                  <div><h4 className="font-bold text-stone-800 mb-1">{c.title}</h4><p className="text-stone-500 text-sm">{c.text}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==================== FOOTER ====================
const Footer: React.FC = () => {
  const { storeData, t } = useStore();
  const { restaurantInfo } = storeData;
  return (
    <footer className="bg-stone-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              {restaurantInfo.logoUrl ? (
                <img src={restaurantInfo.logoUrl} alt={restaurantInfo.nameEn} className="w-12 h-12 object-contain rounded-xl" />
              ) : (
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg">
                  {restaurantInfo.nameEn ? restaurantInfo.nameEn.charAt(0) : "B"}
                </div>
              )}
              <div>
                <h3 className="text-xl font-black">{restaurantInfo.nameEn}</h3>
                <p className="text-stone-400 text-sm">{restaurantInfo.name}</p>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">{t("footer_made")}</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-amber-400">{t("footer_links")}</h4>
            <ul className="space-y-2">{[t("nav_home"), t("nav_menu"), t("nav_categories"), t("nav_about")].map((link) => (<li key={link}><button className="text-stone-400 hover:text-amber-400 transition-colors text-sm">{link}</button></li>))}</ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-amber-400">{t("footer_contact")}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-stone-400 text-sm"><MapPin className="w-4 h-4 text-amber-500 shrink-0" />{restaurantInfo.address}</li>
              <li className="flex items-center gap-2 text-stone-400 text-sm"><Phone className="w-4 h-4 text-amber-500 shrink-0" />{restaurantInfo.phone}</li>
              <li className="flex items-center gap-2 text-stone-400 text-sm"><Mail className="w-4 h-4 text-amber-500 shrink-0" />{restaurantInfo.email}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-amber-400">{t("footer_hours")}</h4>
            <div className="flex items-start gap-2 text-stone-400 text-sm"><Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /><p>{restaurantInfo.workingHours}</p></div>
            <div className="mt-4 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <p className="text-amber-400 text-sm font-bold">🚚 {t("footer_delivery")}</p>
              <p className="text-stone-400 text-xs mt-1">{t("delivery_fee_label")} {restaurantInfo.deliveryFee}</p>
              <p className="text-stone-400 text-xs">{t("min_order_label")} {restaurantInfo.minOrder}</p>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm">© {new Date().getFullYear()} {restaurantInfo.name}. {t("footer_rights")}</p>
          <span className="text-stone-500 text-xs">{t("footer_made")}</span>
        </div>
      </div>
    </footer>
  );
};

// ==================== CART DRAWER ====================
const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, updateCartQuantity, clearCart, getCartTotal, t, formatPrice, settings } = useStore();
  const [showCheckout, setShowCheckout] = useState(false);
  const total = getCartTotal();
  const deliveryFee = total >= 100 ? 0 : 15;

  if (!isCartOpen) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 animate-fadeIn" onClick={() => setIsCartOpen(false)} />
      <div className={`fixed top-0 bottom-0 w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col ${settings.language === "ar" ? "left-0 animate-slideInLeft" : "right-0 animate-slideInLeft"}`}>
        <div className="p-5 border-b border-stone-100 flex items-center justify-between bg-gradient-to-l from-amber-50 to-orange-50">
          <div className="flex items-center gap-3"><div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-white"><ShoppingCart className="w-5 h-5" /></div><div><h3 className="font-bold text-stone-800">{t("cart_title")}</h3><p className="text-xs text-stone-500">{cart.length} {t("cart_item")}</p></div></div>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white rounded-lg transition-colors"><X className="w-5 h-5 text-stone-500" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="text-center py-16"><span className="text-6xl block mb-4">🛒</span><h4 className="text-lg font-bold text-stone-600 mb-2">{t("cart_empty")}</h4><p className="text-stone-400 text-sm">{t("cart_empty_sub")}</p></div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="bg-stone-50 rounded-xl p-4 flex items-center gap-3">
                  <span className="text-3xl">{item.image}</span>
                  <div className="flex-1 min-w-0"><h4 className="font-bold text-stone-800 text-sm truncate">{item.name}</h4><p className="text-amber-700 font-bold text-sm">{formatPrice(item.price)}</p></div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="w-8 h-8 bg-white border border-stone-200 rounded-lg flex items-center justify-center hover:bg-red-50 hover:border-red-200 transition-colors">
                      {item.quantity === 1 ? <Trash2 className="w-3.5 h-3.5 text-red-500" /> : <Minus className="w-3.5 h-3.5 text-stone-500" />}
                    </button>
                    <span className="w-8 text-center font-bold text-stone-800 text-sm">{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="w-8 h-8 bg-amber-500 text-white rounded-lg flex items-center justify-center hover:bg-amber-600 transition-colors"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-stone-100 p-5 bg-white">
            <div className="flex items-center justify-between mb-2"><span className="text-stone-500">{t("cart_subtotal")}</span><span className="font-bold text-stone-800">{formatPrice(total)}</span></div>
            <div className="flex items-center justify-between mb-4"><span className="text-stone-500 text-sm">{t("cart_delivery")}</span><span className="text-sm text-stone-600">{deliveryFee === 0 ? <span className="text-green-600 font-bold">{t("cart_free")} ✨</span> : formatPrice(15)}</span></div>
            <div className="flex items-center justify-between mb-5 p-3 bg-amber-50 rounded-xl"><span className="font-bold text-amber-800">{t("cart_total")}</span><span className="text-xl font-black text-amber-700">{formatPrice(total + deliveryFee)}</span></div>
            <button onClick={() => { setShowCheckout(true); setIsCartOpen(false); }} className="w-full flex items-center justify-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-amber-200 transition-all"><CreditCard className="w-5 h-5" />{t("cart_checkout")}</button>
            <button onClick={clearCart} className="w-full mt-3 text-red-500 text-sm font-medium hover:text-red-600 transition-colors">{t("cart_clear")}</button>
          </div>
        )}
      </div>
      <CheckoutModal isOpen={showCheckout} onClose={() => setShowCheckout(false)} />
    </>
  );
};

// ==================== CHECKOUT ====================
interface CheckoutModalProps { isOpen?: boolean; onClose?: () => void; }
const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen: propIsOpen, onClose: propOnClose }) => {
  const { cart, getCartTotal, setIsCartOpen, showToast, clearCart, addOrder, t, formatPrice } = useStore();
  const [internalOpen, setInternalOpen] = useState(false);
  const [step, setStep] = useState<"form" | "success">("form");
  const [formData, setFormData] = useState({ name: "", phone: "", address: "", notes: "", payment: "cash" });
  const [orderNumber, setOrderNumber] = useState("");

  const isOpen = propIsOpen !== undefined ? propIsOpen : internalOpen;
  const close = propOnClose || (() => setInternalOpen(false));
  const total = getCartTotal();
  const deliveryFee = total >= 100 ? 0 : 15;

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!formData.name || !formData.phone || !formData.address) { showToast(t("checkout_required")); return; }
    const num = "BL" + (Math.floor(Math.random() * 9000) + 1000);
    setOrderNumber(num);
    addOrder({
      items: [...cart],
      customer: { name: formData.name, phone: formData.phone, address: formData.address, notes: formData.notes },
      paymentMethod: formData.payment,
      subtotal: total,
      deliveryFee,
      total: total + deliveryFee,
      status: "pending",
    });
    setStep("success");
    clearCart();
  };

  const handleClose = () => { close(); setIsCartOpen(false); setStep("form"); };

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 animate-fadeIn" onClick={handleClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fadeInUp" onClick={(e) => e.stopPropagation()}>
        {step === "form" ? (
          <>
            <div className="p-6 border-b border-stone-100"><div className="flex items-center justify-between"><h3 className="text-xl font-black text-stone-800 flex items-center gap-2"><CreditCard className="w-6 h-6 text-amber-500" />{t("checkout_title")}</h3><button onClick={handleClose} className="p-1 hover:bg-stone-100 rounded-lg"><X className="w-5 h-5 text-stone-500" /></button></div></div>
            <div className="p-6 space-y-5">
              <div className="bg-amber-50 rounded-xl p-4">
                <h4 className="font-bold text-stone-800 mb-3 text-sm">{t("checkout_summary")}</h4>
                {cart.map((item) => (<div key={item.id} className="flex items-center justify-between py-1 text-sm"><span className="text-stone-600">{item.image} {item.name} ×{item.quantity}</span><span className="font-bold text-stone-800">{formatPrice(item.price * item.quantity)}</span></div>))}
                <div className="border-t border-amber-200 mt-3 pt-3 flex items-center justify-between"><span className="font-bold text-amber-800">{t("checkout_total")}</span><span className="text-lg font-black text-amber-700">{formatPrice(total + deliveryFee)}</span></div>
              </div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">{t("checkout_name")} *</label><input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" placeholder={t("checkout_name_ph")} /></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">{t("checkout_phone")} *</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" placeholder={t("checkout_phone_ph")} /></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">{t("checkout_address")} *</label><input type="text" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800" placeholder={t("checkout_address_ph")} /></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-2">{t("checkout_notes")}</label><textarea rows={2} value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} className="w-full px-4 py-3 border border-stone-200 rounded-xl focus:border-amber-500 text-stone-800 resize-none" placeholder={t("checkout_notes_ph")} /></div>
              <div><label className="block text-sm font-medium text-stone-600 mb-3">{t("checkout_payment")}</label>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setFormData({...formData, payment: "cash"})} className={`p-3 rounded-xl border-2 text-sm font-bold flex items-center justify-center gap-2 transition-all ${formData.payment === "cash" ? "border-amber-500 bg-amber-50 text-amber-700" : "border-stone-200 text-stone-600"}`}>💵 {t("checkout_cash")}</button>
                  <button onClick={() => setFormData({...formData, payment: "card"})} className={`p-3 rounded-xl border-2 text-sm font-bold flex items-center justify-center gap-2 transition-all ${formData.payment === "card" ? "border-amber-500 bg-amber-50 text-amber-700" : "border-stone-200 text-stone-600"}`}>💳 {t("checkout_card")}</button>
                </div>
              </div>
              <button onClick={handleSubmit} className="w-full flex items-center justify-center gap-2 bg-gradient-to-l from-amber-500 to-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all"><Send className="w-5 h-5" />{t("checkout_confirm")} ({formatPrice(total + deliveryFee)})</button>
            </div>
          </>
        ) : (
          <div className="p-10 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-10 h-10 text-green-500" /></div>
            <h3 className="text-2xl font-black text-stone-800 mb-3">{t("success_title")}</h3>
            <p className="text-stone-500 mb-2">{t("success_thanks")} {formData.name}!</p>
            <p className="text-stone-500 mb-6">{t("success_msg")}<br />{t("success_contact")} {formData.phone}</p>
            <div className="bg-amber-50 rounded-xl p-4 mb-6 inline-block"><span className="text-4xl">🎉</span><p className="text-amber-700 font-bold text-sm mt-2">{t("success_order")} #{orderNumber}</p></div>
            <br /><button onClick={handleClose} className="bg-gradient-to-l from-amber-500 to-amber-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all">{t("success_back")}</button>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== SCROLL TO TOP ====================
const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const h = () => setVisible(window.scrollY > 500); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  if (!visible) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 z-30 w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-full shadow-xl shadow-amber-200/50 flex items-center justify-center hover:shadow-2xl hover:-translate-y-1 transition-all animate-fadeIn">
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
