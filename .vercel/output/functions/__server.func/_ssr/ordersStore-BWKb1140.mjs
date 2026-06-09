import { c as create, p as persist } from "../_libs/zustand.mjs";
const useOrders = create()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (o) => {
        const order = {
          ...o,
          id: String(Date.now()),
          status: "pending",
          time: (/* @__PURE__ */ new Date()).toISOString()
        };
        set((s) => ({ orders: [order, ...s.orders] }));
        return order;
      },
      setStatus: (id, status) => set((s) => ({
        orders: s.orders.map((o) => o.id === id ? { ...o, status } : o)
      })),
      clear: () => set({ orders: [] })
    }),
    { name: "palmeira_orders" }
  )
);
export {
  useOrders as u
};
