"use client";

// Cart and trip details, kept in the browser. No account needed.
import { useSyncExternalStore } from "react";
import { type CartItem, cleanCart } from "./pricing";

function createStore<T>(key: string, empty: T, read: (raw: unknown) => T) {
  let value = empty;
  let loaded = false;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());

  const load = () => {
    try {
      value = read(JSON.parse(localStorage.getItem(key) ?? "null"));
    } catch {
      value = empty;
    }
    loaded = true;
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return;
      load();
      emit();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };

  const get = () => {
    if (!loaded) load();
    return value;
  };

  const set = (next: T) => {
    value = next;
    loaded = true;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
    emit();
  };

  return { get, set, use: () => useSyncExternalStore(subscribe, get, () => empty) };
}

const NO_ITEMS: CartItem[] = [];
const cart = createStore<CartItem[]>("alr-cart", NO_ITEMS, cleanCart);

export const useCart = cart.use;

type NewItem = CartItem extends infer T ? (T extends CartItem ? Omit<T, "id"> : never) : never;

export const addItem = (item: NewItem) => {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  cart.set([...cart.get(), { ...item, id } as CartItem]);
};
export const updateItem = (id: string, patch: Partial<CartItem>) =>
  cart.set(cart.get().map((i) => (i.id === id ? ({ ...i, ...patch } as CartItem) : i)));
export const removeItem = (id: string) => cart.set(cart.get().filter((i) => i.id !== id));
export const clearCart = () => cart.set([]);

/** What the visitor chose in the booking bar, used to pre-fill cards and panels. */
export interface Trip {
  date: string;
  checkOut: string;
  guests: number;
}
const NO_TRIP: Trip = { date: "", checkOut: "", guests: 0 };
const trip = createStore<Trip>("alr-trip", NO_TRIP, (raw) => {
  const t = (raw ?? {}) as Partial<Trip>;
  return {
    date: typeof t.date === "string" ? t.date : "",
    checkOut: typeof t.checkOut === "string" ? t.checkOut : "",
    guests: Number(t.guests) || 0,
  };
});
export const useTrip = trip.use;
export const saveTrip = (next: Trip) => trip.set(next);

/** Whether the cart drawer is open. */
let drawer = false;
const drawerListeners = new Set<() => void>();
export const setDrawer = (open: boolean) => {
  drawer = open;
  drawerListeners.forEach((l) => l());
};
export const useDrawer = () =>
  useSyncExternalStore(
    (l) => {
      drawerListeners.add(l);
      return () => drawerListeners.delete(l);
    },
    () => drawer,
    () => false,
  );

const noop = () => () => {};
/** Today's date in the visitor's time zone; empty while rendering on the server. */
export const useToday = () =>
  useSyncExternalStore(
    noop,
    () => {
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },
    () => "",
  );
