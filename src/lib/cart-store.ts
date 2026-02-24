import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/products";

export type CartItem = {
  id: string;
  product: Product;
  qty: number;
};

type CartState = {
  items: CartItem[];
  add: (p: Product) => void;
  dec: (id: string) => void;
  inc: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (p) =>
        set((state) => {
          const found = state.items.find((x) => x.id === p.id);
          if (found) {
            return {
              items: state.items.map((x) =>
                x.id === p.id ? { ...x, qty: x.qty + 1 } : x
              ),
            };
          }
          return { items: [...state.items, { id: p.id, product: p, qty: 1 }] };
        }),
      dec: (id) =>
        set((state) => ({
          items: state.items
            .map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x))
            .filter((x) => x.qty > 0),
        })),
      inc: (id) =>
        set((state) => ({
          items: state.items.map((x) =>
            x.id === id ? { ...x, qty: x.qty + 1 } : x
          ),
        })),
      remove: (id) =>
        set((state) => ({ items: state.items.filter((x) => x.id !== id) })),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((s, x) => s + x.qty, 0),
      subtotal: () =>
        get().items.reduce((s, x) => s + x.qty * x.product.price, 0),
    }),
    { name: "di-store-cart-v1" }
  )
);
