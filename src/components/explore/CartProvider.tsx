"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export interface DemoCartItem {
  id: string;
  restaurantSlug: string;
  restaurantName: string;
  name: string;
  priceInr: number;
  dietary: "Veg" | "Non-Veg";
  imageSrc: string;
  quantity: number;
}

interface CartContextValue {
  items: DemoCartItem[];
  totalCount: number;
  subtotalInr: number;
  isHydrated: boolean;
  addItem: (item: Omit<DemoCartItem, "quantity">) => void;
  updateQuantity: (id: string, delta: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getItemQuantity: (id: string) => number;
}

const STORAGE_KEY = "reefill_demo_cart_v1";
const CART_EVENT = "reefill-demo-cart-change";
const EMPTY_SERIALIZED = "[]";

const CartContext = createContext<CartContextValue | null>(null);

function parseCartItems(raw: string): DemoCartItem[] {
  if (!raw || raw === EMPTY_SERIALIZED) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is DemoCartItem =>
        Boolean(entry) &&
        typeof entry.id === "string" &&
        typeof entry.restaurantSlug === "string" &&
        typeof entry.restaurantName === "string" &&
        typeof entry.name === "string" &&
        typeof entry.priceInr === "number" &&
        entry.priceInr > 0 &&
        typeof entry.quantity === "number" &&
        entry.quantity > 0,
    );
  } catch {
    return [];
  }
}

function readSerializedCart(): string {
  if (typeof window === "undefined") return EMPTY_SERIALIZED;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SERIALIZED;
  } catch {
    return EMPTY_SERIALIZED;
  }
}

function writeSerializedCart(nextItems: DemoCartItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeCartStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (!event.key || event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function subscribeHydration(): () => void {
  return () => {};
}

export function CartProvider({ children }: { children: ReactNode }) {
  const serialized = useSyncExternalStore(
    subscribeCartStore,
    readSerializedCart,
    () => EMPTY_SERIALIZED,
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );

  const items = useMemo(() => parseCartItems(serialized), [serialized]);

  const addItem = useCallback((incoming: Omit<DemoCartItem, "quantity">) => {
    const current = parseCartItems(readSerializedCart());
    const existing = current.find((item) => item.id === incoming.id);
    const next = existing
      ? current.map((item) =>
          item.id === incoming.id
            ? { ...item, quantity: Math.min(20, item.quantity + 1) }
            : item,
        )
      : [...current, { ...incoming, quantity: 1 }];
    writeSerializedCart(next);
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    const current = parseCartItems(readSerializedCart());
    const next = current
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(20, item.quantity + delta) }
          : item,
      )
      .filter((item) => item.quantity > 0);
    writeSerializedCart(next);
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    const current = parseCartItems(readSerializedCart());
    const next =
      quantity <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.min(20, quantity) }
              : item,
          );
    writeSerializedCart(next);
  }, []);

  const removeItem = useCallback((id: string) => {
    const current = parseCartItems(readSerializedCart());
    writeSerializedCart(current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    writeSerializedCart([]);
  }, []);

  const getItemQuantity = useCallback(
    (id: string) => items.find((item) => item.id === id)?.quantity ?? 0,
    [items],
  );

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotalInr,
      isHydrated,
      addItem,
      updateQuantity,
      setQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
    }),
    [
      items,
      totalCount,
      subtotalInr,
      isHydrated,
      addItem,
      updateQuantity,
      setQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useDemoCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useDemoCart must be used within CartProvider");
  }
  return ctx;
}

export function useOptionalDemoCart(): CartContextValue | null {
  return useContext(CartContext);
}
