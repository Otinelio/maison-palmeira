import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (item: Omit<CartItem, "qty">) => void;
  remove: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set(s => ({ isOpen: !s.isOpen })),
      add: (item) => set(s => {
        const ex = s.items.find(i => i.id === item.id);
        if (ex) return { items: s.items.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) };
        return { items: [...s.items, { ...item, qty: 1 }] };
      }),
      remove: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
      inc: (id) => set(s => ({ items: s.items.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i) })),
      dec: (id) => set(s => ({
        items: s.items.flatMap(i => i.id === id
          ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : [])
          : [i]),
      })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
      count: () => get().items.reduce((s, i) => s + i.qty, 0),
    }),
    { name: "palmeira_cart" }
  )
);
