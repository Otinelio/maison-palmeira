import { c as create, p as persist } from "../_libs/zustand.mjs";
import { M as MENU } from "./menuData-WZXF4eTL.mjs";
const seed = MENU.map((i) => ({ ...i, available: i.available ?? true }));
const useMenu = create()(
  persist(
    (set) => ({
      items: seed,
      setItems: (items) => set({ items }),
      toggleAvailable: (id) => set((s) => ({
        items: s.items.map((i) => i.id === id ? { ...i, available: !(i.available ?? true) } : i)
      })),
      updateItem: (id, patch) => set((s) => ({
        items: s.items.map((i) => i.id === id ? { ...i, ...patch } : i)
      })),
      addItem: (item) => set((s) => ({ items: [item, ...s.items] })),
      deleteItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      reset: () => set({ items: seed })
    }),
    { name: "palmeira_menu_overrides" }
  )
);
export {
  useMenu as u
};
