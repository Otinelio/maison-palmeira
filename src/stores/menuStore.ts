import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MENU, type MenuItem } from "@/data/menuData";

interface MenuState {
  items: MenuItem[];
  setItems: (items: MenuItem[]) => void;
  toggleAvailable: (id: string) => void;
  updateItem: (id: string, patch: Partial<MenuItem>) => void;
  addItem: (item: MenuItem) => void;
  deleteItem: (id: string) => void;
  reset: () => void;
}

const seed = MENU.map(i => ({ ...i, available: i.available ?? true }));

export const useMenu = create<MenuState>()(
  persist(
    (set) => ({
      items: seed,
      setItems: (items) => set({ items }),
      toggleAvailable: (id) => set(s => ({
        items: s.items.map(i => i.id === id ? { ...i, available: !(i.available ?? true) } : i),
      })),
      updateItem: (id, patch) => set(s => ({
        items: s.items.map(i => i.id === id ? { ...i, ...patch } : i),
      })),
      addItem: (item) => set(s => ({ items: [item, ...s.items] })),
      deleteItem: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
      reset: () => set({ items: seed }),
    }),
    { name: "palmeira_menu_overrides" }
  )
);
