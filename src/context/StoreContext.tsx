import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  StoreData, CartItem, Order, AppSettings,
  defaultStoreData, defaultSettings, generateId,
  translations, CurrencyOption,
} from "../types";

interface StoreContextType {
  storeData: StoreData;
  cart: CartItem[];
  orders: Order[];
  settings: AppSettings;
  isAdmin: boolean;
  isCartOpen: boolean;
  toast: string;
  t: (key: string) => string;
  formatPrice: (price: number) => string;
  addToCart: (item: { id: string; name: string; price: number; image: string }) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  setIsCartOpen: (open: boolean) => void;
  authenticated: boolean;
  setIsAdmin: (admin: boolean) => void;
  login: (password: string) => boolean;
  logout: () => void;
  changePassword: (oldPass: string, newPass: string) => boolean;
  updateHero: (hero: StoreData["hero"]) => void;
  updateRestaurantInfo: (info: StoreData["restaurantInfo"]) => void;
  addCategory: (category: Omit<StoreData["categories"][0], "id">) => void;
  updateCategory: (category: StoreData["categories"][0]) => void;
  deleteCategory: (id: string) => void;
  addMenuItem: (item: Omit<StoreData["menuItems"][0], "id">) => void;
  updateMenuItem: (item: StoreData["menuItems"][0]) => void;
  deleteMenuItem: (id: string) => void;
  addOrder: (order: Omit<Order, "id" | "orderNumber" | "createdAt">) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  deleteOrder: (id: string) => void;
  setLanguage: (lang: "ar" | "en") => void;
  setCurrency: (currency: CurrencyOption) => void;
  showToast: (message: string) => void;
  resetData: () => void;
}

const StoreContext = createContext<StoreContextType | null>(null);
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};

const DEFAULT_PASSWORD = "barley2024";
const STORAGE_KEY = "barley-store-data";
const CART_KEY = "barley-cart";
const ORDERS_KEY = "barley-orders";
const SETTINGS_KEY = "barley-settings";
const PASSWORD_KEY = "barley-admin-pass";
const SESSION_KEY = "barley-admin-session";

const loadData = (): StoreData => {
  try { const s = localStorage.getItem(STORAGE_KEY); if (s) return JSON.parse(s); } catch {}
  return defaultStoreData;
};
const loadCart = (): CartItem[] => {
  try { const s = localStorage.getItem(CART_KEY); if (s) return JSON.parse(s); } catch {}
  return [];
};
const loadOrders = (): Order[] => {
  try { const s = localStorage.getItem(ORDERS_KEY); if (s) return JSON.parse(s); } catch {}
  return [];
};
const loadSettings = (): AppSettings => {
  try { const s = localStorage.getItem(SETTINGS_KEY); if (s) return JSON.parse(s); } catch {}
  return defaultSettings;
};
const getStoredPassword = (): string => {
  try { const s = localStorage.getItem(PASSWORD_KEY); if (s) return s; } catch {}
  return DEFAULT_PASSWORD;
};
const isLoggedIn = (): boolean => {
  try { const s = localStorage.getItem(SESSION_KEY); if (s === "true") return true; } catch {}
  return false;
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storeData, setStoreData] = useState<StoreData>(loadData);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [orders, setOrders] = useState<Order[]>(loadOrders);
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authenticated, setAuthenticated] = useState(isLoggedIn());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(storeData)); }, [storeData]);
  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }, [settings]);

  useEffect(() => {
    document.documentElement.lang = settings.language;
    document.documentElement.dir = settings.language === "ar" ? "rtl" : "ltr";
  }, [settings.language]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  }, []);

  // Login / Logout
  const loginFn = useCallback((password: string): boolean => {
    const stored = getStoredPassword();
    if (password === stored) {
      setAuthenticated(true);
      setIsAdmin(true);
      localStorage.setItem(SESSION_KEY, "true");
      return true;
    }
    return false;
  }, []);

  const logoutFn = useCallback(() => {
    setAuthenticated(false);
    setIsAdmin(false);
    localStorage.removeItem(SESSION_KEY);
    showToast(settings.language === "ar" ? "تم تسجيل الخروج" : "Logged out");
  }, [showToast, settings.language]);

  const changePassword = useCallback((oldPass: string, newPass: string): boolean => {
    const stored = getStoredPassword();
    if (oldPass === stored) {
      localStorage.setItem(PASSWORD_KEY, newPass);
      showToast(settings.language === "ar" ? "تم تغيير كلمة المرور بنجاح" : "Password changed successfully");
      return true;
    }
    return false;
  }, [showToast, settings.language]);

  // Override setIsAdmin to check auth
  const setIsAdminSafe = useCallback((admin: boolean) => {
    if (admin && !authenticated) {
      // Will trigger login modal
      setIsAdmin(true);
    } else if (!admin) {
      setIsAdmin(false);
    } else {
      setIsAdmin(true);
    }
  }, [authenticated]);

  const t = useCallback((key: string): string => {
    return translations[settings.language]?.[key] || key;
  }, [settings.language]);

  const formatPrice = useCallback((price: number): string => {
    const converted = Math.round(price * settings.currency.rate * 100) / 100;
    return settings.language === "en"
      ? `${settings.currency.symbol}${converted}`
      : `${converted} ${settings.currency.symbol}`;
  }, [settings.currency, settings.language]);

  // Cart
  const addToCart = useCallback((item: { id: string; name: string; price: number; image: string }) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) return prev.map((c) => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`${t("cart_added")} ${item.name} ${t("cart_to_cart")}`);
  }, [showToast, t]);

  const removeFromCart = useCallback((id: string) => { setCart((prev) => prev.filter((c) => c.id !== id)); }, []);
  const updateCartQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) setCart((prev) => prev.filter((c) => c.id !== id));
    else setCart((prev) => prev.map((c) => (c.id === id ? { ...c, quantity } : c)));
  }, []);
  const clearCart = useCallback(() => { setCart([]); showToast(t("cart_clear")); }, [showToast, t]);
  const getCartTotal = useCallback(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const getCartCount = useCallback(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  // Store
  const updateHero = useCallback((hero: StoreData["hero"]) => { setStoreData((p) => ({ ...p, hero })); showToast(t("settings_saved")); }, [showToast, t]);
  const updateRestaurantInfo = useCallback((info: StoreData["restaurantInfo"]) => { setStoreData((p) => ({ ...p, restaurantInfo: info })); showToast(t("settings_saved")); }, [showToast, t]);
  const addCategory = useCallback((category: Omit<StoreData["categories"][0], "id">) => { setStoreData((p) => ({ ...p, categories: [...p.categories, { ...category, id: generateId() }] })); showToast(t("settings_saved")); }, [showToast, t]);
  const updateCategory = useCallback((cat: StoreData["categories"][0]) => { setStoreData((p) => ({ ...p, categories: p.categories.map((c) => c.id === cat.id ? cat : c) })); showToast(t("settings_saved")); }, [showToast, t]);
  const deleteCategory = useCallback((id: string) => { setStoreData((p) => ({ ...p, categories: p.categories.filter((c) => c.id !== id), menuItems: p.menuItems.filter((m) => m.category !== id) })); showToast(t("settings_saved")); }, [showToast, t]);
  const addMenuItem = useCallback((item: Omit<StoreData["menuItems"][0], "id">) => { setStoreData((p) => ({ ...p, menuItems: [...p.menuItems, { ...item, id: generateId() }] })); showToast(t("settings_saved")); }, [showToast, t]);
  const updateMenuItem = useCallback((item: StoreData["menuItems"][0]) => { setStoreData((p) => ({ ...p, menuItems: p.menuItems.map((m) => m.id === item.id ? item : m) })); showToast(t("settings_saved")); }, [showToast, t]);
  const deleteMenuItem = useCallback((id: string) => { setStoreData((p) => ({ ...p, menuItems: p.menuItems.filter((m) => m.id !== id) })); showToast(t("settings_saved")); }, [showToast, t]);

  // Orders
  const addOrder = useCallback((orderData: Omit<Order, "id" | "orderNumber" | "createdAt">) => {
    const order: Order = { ...orderData, id: generateId(), orderNumber: "BL" + (Math.floor(Math.random() * 9000) + 1000), createdAt: new Date().toISOString() };
    setOrders((p) => [order, ...p]);
  }, []);
  const updateOrderStatus = useCallback((id: string, status: Order["status"]) => {
    setOrders((p) => p.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(t("settings_saved"));
  }, [showToast, t]);
  const deleteOrder = useCallback((id: string) => { setOrders((p) => p.filter((o) => o.id !== id)); showToast(t("settings_saved")); }, [showToast, t]);

  // Settings
  const setLanguage = useCallback((lang: "ar" | "en") => { setSettings((p) => ({ ...p, language: lang })); }, []);
  const setCurrency = useCallback((currency: CurrencyOption) => { setSettings((p) => ({ ...p, currency })); }, []);

  const resetData = useCallback(() => {
    setStoreData(defaultStoreData);
    setCart([]);
    setOrders([]);
    showToast(t("settings_saved"));
  }, [showToast, t]);

  return (
    <StoreContext.Provider value={{
      storeData, cart, orders, settings, isAdmin, isCartOpen, toast, authenticated,
      t, formatPrice,
      addToCart, removeFromCart, updateCartQuantity, clearCart, getCartTotal, getCartCount, setIsCartOpen,
      setIsAdmin: setIsAdminSafe, login: loginFn, logout: logoutFn, changePassword,
      updateHero, updateRestaurantInfo,
      addCategory, updateCategory, deleteCategory,
      addMenuItem, updateMenuItem, deleteMenuItem,
      addOrder, updateOrderStatus, deleteOrder,
      setLanguage, setCurrency,
      showToast, resetData,
    }}>
      {children}
    </StoreContext.Provider>
  );
};
