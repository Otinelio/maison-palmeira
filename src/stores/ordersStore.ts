import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderStatus = "pending" | "confirmed" | "preparing" | "delivered";

export interface Order {
  id: string;
  table: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  customerName?: string;
  notes?: string;
  status: OrderStatus;
  time: string;
}

interface OrdersState {
  orders: Order[];
  addOrder: (o: Omit<Order, "id" | "status" | "time">) => Order;
  setStatus: (id: string, status: OrderStatus) => void;
  clear: () => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (o) => {
        const order: Order = {
          ...o,
          id: String(Date.now()),
          status: "pending",
          time: new Date().toISOString(),
        };
        set(s => ({ orders: [order, ...s.orders] }));
        return order;
      },
      setStatus: (id, status) => set(s => ({
        orders: s.orders.map(o => o.id === id ? { ...o, status } : o),
      })),
      clear: () => set({ orders: [] }),
    }),
    { name: "palmeira_orders" }
  )
);
