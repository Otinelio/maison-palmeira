import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingCart, CheckCircle, TreePalm, X } from "lucide-react";
import { CATEGORIES, type MenuCategory } from "@/data/menuData";
import { useMenu } from "@/stores/menuStore";
import { useOrders } from "@/stores/ordersStore";
import { formatPrice } from "@/utils/whatsapp";

export const Route = createFileRoute("/table/$tableNumber")({
  component: TablePage,
});

function TablePage() {
  const { tableNumber } = Route.useParams();
  const items = useMenu(s => s.items);
  const addOrder = useOrders(s => s.addOrder);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cat, setCat] = useState<MenuCategory | "all">("all");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState<null | { items: { name: string; qty: number; price: number }[]; total: number }>(null);

  const filtered = useMemo(() => cat === "all" ? items : items.filter(i => i.category === cat), [items, cat]);
  const cartItems = items.filter(i => cart[i.id] > 0).map(i => ({ ...i, qty: cart[i.id] }));
  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cartItems.reduce((s, i) => s + i.qty, 0);

  const inc = (id: string) => setCart(c => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const dec = (id: string) => setCart(c => {
    const n = (c[id] ?? 0) - 1;
    const cp = { ...c };
    if (n <= 0) delete cp[id]; else cp[id] = n;
    return cp;
  });

  const submit = () => {
    const orderItems = cartItems.map(i => ({ name: i.name, qty: i.qty, price: i.price }));
    addOrder({ table: tableNumber, items: orderItems, total, customerName: name || undefined, notes: notes || undefined });
    setConfirmed({ items: orderItems, total });
    setCart({}); setShowForm(false); setName(""); setNotes("");
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-[#2C1810] flex items-center justify-center p-6 text-[#F5F0E8]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-3xl bg-[#3D2418] p-8 text-center shadow-2xl"
        >
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}>
            <CheckCircle className="mx-auto h-20 w-20 text-[#C4913A]" />
          </motion.div>
          <h1 className="mt-4 font-serif text-3xl">Commande Reçue !</h1>
          <p className="mt-2 text-[#B8A78E]">Notre équipe vous apporte votre commande sous peu.</p>
          <ul className="mt-6 space-y-1 text-left text-sm">
            {confirmed.items.map((it, i) => (
              <li key={i} className="flex justify-between border-b border-white/10 py-1.5">
                <span>{it.qty}x {it.name}</span>
                <span className="text-[#D4A843]">{formatPrice(it.qty * it.price)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-serif text-xl text-[#D4A843]">Total: {formatPrice(confirmed.total)}</p>
          <button onClick={() => setConfirmed(null)} className="mt-6 rounded-full bg-[#C4913A] px-6 py-2.5 font-semibold text-[#1A0E08]">
            Ajouter d'autres plats
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#2C1810] pb-32 text-[#F5F0E8]">
      <header className="sticky top-0 z-30 bg-[#2C1810]/95 backdrop-blur border-b border-white/10">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <TreePalm className="h-7 w-7 text-[#D4A843]" />
            <div>
              <p className="font-serif text-lg leading-none">La Maison Palmeira</p>
              <p className="text-xs text-[#B8A78E] mt-0.5">Commandez depuis votre table</p>
            </div>
          </div>
          <span className="rounded-full bg-[#C4913A] px-3 py-1 text-xs font-bold text-[#1A0E08]">Table {tableNumber}</span>
        </div>
        <div className="mx-auto max-w-3xl overflow-x-auto px-4 pb-3">
          <div className="flex gap-2">
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setCat(c.id as any)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition ${cat === c.id ? "bg-[#C4913A] text-[#1A0E08]" : "bg-white/5 text-[#F5F0E8]/80"}`}
              >{c.label}</button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-3 px-4 py-5">
        {filtered.map(i => {
          const qty = cart[i.id] ?? 0;
          const unavail = i.available === false;
          return (
            <div key={i.id} className={`flex gap-3 rounded-2xl bg-[#3D2418] p-3 ${unavail ? "opacity-40" : ""}`}>
              <img src={i.image} alt={i.name} loading="lazy" className="h-20 w-20 rounded-xl object-cover" />
              <div className="flex-1">
                <h3 className="font-serif text-base">{i.name}</h3>
                <p className="text-xs text-[#B8A78E] line-clamp-2">{i.description}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#D4A843]">{formatPrice(i.price)}</span>
                  {qty > 0 ? (
                    <div className="flex items-center gap-2">
                      <button onClick={() => dec(i.id)} className="rounded-full bg-white/10 p-1.5"><Minus className="h-3 w-3" /></button>
                      <span className="w-5 text-center text-sm font-bold">{qty}</span>
                      <button disabled={unavail} onClick={() => inc(i.id)} className="rounded-full bg-[#C4913A] p-1.5 text-[#1A0E08]"><Plus className="h-3 w-3" /></button>
                    </div>
                  ) : (
                    <button disabled={unavail} onClick={() => inc(i.id)} className="rounded-full bg-[#C4913A] px-3 py-1 text-xs font-bold text-[#1A0E08]">Ajouter</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {count > 0 && (
        <motion.div initial={{ y: 100 }} animate={{ y: 0 }}
          className="fixed inset-x-0 bottom-0 z-40 bg-[#3D2418] border-t border-[#C4913A]/30 p-4 shadow-2xl"
        >
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-[#D4A843]" />
              <span className="text-sm">{count} article{count>1?"s":""} — <span className="font-bold text-[#D4A843]">{formatPrice(total)}</span></span>
            </div>
            <button onClick={() => setShowForm(true)} className="rounded-full bg-[#C4913A] px-5 py-2.5 text-sm font-bold text-[#1A0E08]">
              Commander
            </button>
          </div>
        </motion.div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center p-4" onClick={() => setShowForm(false)}>
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#3D2418] p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl">Finaliser</h3>
              <button onClick={() => setShowForm(false)}><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-4 space-y-3">
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Votre prénom (optionnel)" className="w-full rounded-xl bg-white/5 px-4 py-3 outline-none focus:bg-white/10" />
              <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Notes spéciales" rows={3} className="w-full rounded-xl bg-white/5 px-4 py-3 outline-none focus:bg-white/10" />
              <button onClick={submit} className="w-full rounded-full bg-[#C4913A] py-3 font-bold text-[#1A0E08]">Envoyer la Commande</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
