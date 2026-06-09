import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, ChefHat, Truck, LogOut, TreePalm } from "lucide-react";
import PinEntry from "@/components/PinEntry";
import { useOrders, type Order, type OrderStatus } from "@/stores/ordersStore";
import { formatPrice } from "@/utils/whatsapp";
import { playChime } from "@/utils/audio";

export const Route = createFileRoute("/reception")({
  component: ReceptionPage,
});

function timeAgo(iso: string) {
  const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 1) return "à l'instant";
  if (m === 1) return "il y a 1 min";
  return `il y a ${m} min`;
}

const statusDot: Record<OrderStatus, string> = {
  pending: "bg-[#C4913A] animate-pulse-amber",
  confirmed: "bg-[#2D5A1B]",
  preparing: "bg-orange-500",
  delivered: "bg-gray-400",
};
const statusLabel: Record<OrderStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  preparing: "En préparation",
  delivered: "Livrée",
};

function ReceptionPage() {
  const [auth, setAuth] = useState(false);
  if (!auth) return <PinEntry expected="9999" title="Réception" onSuccess={() => setAuth(true)} />;
  return <ReceptionDash onLogout={() => setAuth(false)} />;
}

function ReceptionDash({ onLogout }: { onLogout: () => void }) {
  const orders = useOrders(s => s.orders);
  const setStatus = useOrders(s => s.setStatus);
  const [tick, setTick] = useState(0);
  const [now, setNow] = useState(new Date());
  const knownIds = useRef<Set<string>>(new Set(orders.map(o => o.id)));
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const i = setInterval(() => { setTick(t => t + 1); setNow(new Date()); }, 3000);
    const c = setInterval(() => setNow(new Date()), 1000);
    return () => { clearInterval(i); clearInterval(c); };
  }, []);

  useEffect(() => {
    // detect new
    orders.forEach(o => {
      if (!knownIds.current.has(o.id)) {
        knownIds.current.add(o.id);
        playChime();
        setToast(`Nouvelle commande — Table ${o.table}`);
        setTimeout(() => setToast(null), 4000);
      }
    });
  }, [orders, tick]);

  const visible = orders.filter(o => {
    if (o.status !== "delivered") return true;
    return (Date.now() - new Date(o.time).getTime()) < 10000;
  });

  const today = useMemo(() => {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    return orders.filter(o => new Date(o.time) >= d);
  }, [orders]);

  const revenue = today.reduce((s, o) => s + o.total, 0);
  const byTable = today.reduce<Record<string, number>>((m, o) => ({ ...m, [o.table]: (m[o.table] ?? 0) + 1 }), {});
  const topTable = Object.entries(byTable).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  const byDish: Record<string, number> = {};
  today.forEach(o => o.items.forEach(i => { byDish[i.name] = (byDish[i.name] ?? 0) + i.qty; }));
  const topDish = Object.entries(byDish).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

  const byHour = Array.from({ length: 13 }, (_, i) => i + 10); // 10..22
  const hourCounts = byHour.map(h => today.filter(o => new Date(o.time).getHours() === h).length);
  const maxH = Math.max(1, ...hourCounts);

  return (
    <div className="min-h-screen bg-[#1A0E08] text-[#F5F0E8]">
      <header className="bg-[#C4913A] text-[#1A0E08]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <TreePalm className="h-6 w-6" />
            <span className="font-serif text-lg">Réception — La Maison Palmeira</span>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium">
            <span>{now.toLocaleString("fr-FR")}</span>
            <button onClick={onLogout} className="flex items-center gap-1 rounded-full bg-[#1A0E08] px-3 py-1.5 text-[#F5F0E8]">
              <LogOut className="h-4 w-4" /> Quitter
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 p-6 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <h2 className="font-serif text-2xl mb-4">Commandes en Cours</h2>
          <div className="space-y-3">
            <AnimatePresence>
              {visible.length === 0 && (
                <p className="text-sm text-[#B8A78E]">Aucune commande pour le moment.</p>
              )}
              {visible.map(o => (
                <OrderCardRow key={o.id} o={o} setStatus={setStatus} />
              ))}
            </AnimatePresence>
          </div>
        </section>

        <aside className="lg:col-span-2 space-y-4">
          <h2 className="font-serif text-2xl">Résumé du Jour</h2>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Commandes" value={today.length} />
            <Stat label="Chiffre d'affaires" value={formatPrice(revenue)} />
            <Stat label="Table active" value={`Table ${topTable}`} />
            <Stat label="Plat populaire" value={topDish} small />
          </div>
          <div className="rounded-2xl bg-[#3D2418] p-4">
            <p className="mb-3 text-sm text-[#B8A78E]">Commandes par heure</p>
            <div className="flex h-32 items-end gap-1">
              {hourCounts.map((c, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t bg-[#C4913A]" style={{ height: `${(c / maxH) * 100}%`, minHeight: c ? 6 : 2, opacity: c ? 1 : 0.25 }} />
                  <span className="text-[10px] text-[#B8A78E]">{byHour[i]}h</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed right-6 top-20 z-50 rounded-2xl bg-[#C4913A] px-5 py-3 font-semibold text-[#1A0E08] shadow-2xl"
          >{toast}</motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Stat({ label, value, small }: { label: string; value: any; small?: boolean }) {
  return (
    <div className="rounded-2xl bg-[#3D2418] p-4">
      <p className="text-xs uppercase tracking-wider text-[#B8A78E]">{label}</p>
      <p className={`mt-1 font-serif text-[#D4A843] ${small ? "text-sm" : "text-2xl"}`}>{value}</p>
    </div>
  );
}

function OrderCardRow({ o, setStatus }: { o: Order; setStatus: (id: string, s: OrderStatus) => void }) {
  return (
    <motion.div layout
      initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
      className={`rounded-2xl bg-[#3D2418] p-4 ${o.status === "pending" ? "ring-2 ring-[#C4913A] animate-pulse-amber" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#C4913A] px-3 py-1 text-xs font-bold text-[#1A0E08]">Table {o.table}</span>
          {o.customerName && <span className="text-sm text-[#B8A78E]">— {o.customerName}</span>}
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className={`h-2 w-2 rounded-full ${statusDot[o.status]}`} />
          <span className="text-[#B8A78E]">{statusLabel[o.status]} • {timeAgo(o.time)}</span>
        </div>
      </div>
      <ul className="mt-3 space-y-0.5 text-sm">
        {o.items.map((it, i) => (
          <li key={i} className="flex justify-between"><span>{it.qty}x {it.name}</span><span className="text-[#D4A843]">{formatPrice(it.qty * it.price)}</span></li>
        ))}
      </ul>
      {o.notes && <p className="mt-2 text-xs italic text-[#B8A78E]">Note: {o.notes}</p>}
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="font-serif text-lg text-[#D4A843]">{formatPrice(o.total)}</span>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setStatus(o.id, "confirmed")} className="flex items-center gap-1 rounded-full bg-[#2D5A1B] px-3 py-1.5 text-xs font-semibold"><CheckCircle className="h-3.5 w-3.5" /> Confirmer</button>
          <button onClick={() => setStatus(o.id, "preparing")} className="flex items-center gap-1 rounded-full bg-orange-600 px-3 py-1.5 text-xs font-semibold"><ChefHat className="h-3.5 w-3.5" /> En Préparation</button>
          <button onClick={() => setStatus(o.id, "delivered")} className="flex items-center gap-1 rounded-full bg-gray-500 px-3 py-1.5 text-xs font-semibold"><Truck className="h-3.5 w-3.5" /> Livré</button>
        </div>
      </div>
    </motion.div>
  );
}
