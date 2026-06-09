import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Copy, Download, Plus, Edit, Trash2, LogOut, TreePalm, X } from "lucide-react";
import PinEntry from "@/components/PinEntry";
import { useMenu } from "@/stores/menuStore";
import { useOrders } from "@/stores/ordersStore";
import { CATEGORIES, type MenuCategory, type MenuItem } from "@/data/menuData";
import { formatPrice } from "@/utils/whatsapp";

export const Route = createFileRoute("/admin")({ component: AdminPage });

function AdminPage() {
  const [auth, setAuth] = useState(false);
  if (!auth) return <PinEntry expected="9999" title="Administration" onSuccess={() => setAuth(true)} />;
  return <AdminDash onLogout={() => setAuth(false)} />;
}

const TABS = ["Menu", "Tables", "Commandes", "Paramètres"] as const;

function AdminDash({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Menu");
  return (
    <div className="min-h-screen bg-[#FAF6EF]">
      <header className="bg-[#2C1810] text-[#F5F0E8]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <TreePalm className="h-6 w-6 text-[#D4A843]" />
            <span className="font-serif text-lg">Administration — La Maison Palmeira</span>
          </div>
          <button onClick={onLogout} className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm"><LogOut className="h-4 w-4" /> Quitter</button>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium ${tab === t ? "border-[#C4913A] text-[#D4A843]" : "border-transparent text-[#F5F0E8]/70 hover:text-[#F5F0E8]"}`}
            >{t}</button>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-7xl p-6">
        {tab === "Menu" && <MenuAdmin />}
        {tab === "Tables" && <TablesAdmin />}
        {tab === "Commandes" && <OrdersAdmin />}
        {tab === "Paramètres" && <SettingsAdmin />}
      </main>
    </div>
  );
}

function MenuAdmin() {
  const items = useMenu(s => s.items);
  const toggle = useMenu(s => s.toggleAvailable);
  const update = useMenu(s => s.updateItem);
  const add = useMenu(s => s.addItem);
  const del = useMenu(s => s.deleteItem);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [show, setShow] = useState(false);

  const newItem = (): MenuItem => ({
    id: "m" + Date.now(), name: "", description: "", price: 0, category: "africains",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=70", available: true,
  });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-[#2C1810]">Gestion des Plats</h2>
        <button onClick={() => { setEditing(newItem()); setShow(true); }} className="flex items-center gap-1 rounded-full bg-[#C4913A] px-4 py-2 text-sm font-semibold text-white"><Plus className="h-4 w-4" /> Ajouter un Plat</button>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white shadow">
        <table className="w-full text-sm">
          <thead className="bg-[#F0E6D6] text-left text-xs uppercase tracking-wider text-[#7A6355]">
            <tr><th className="p-3">Plat</th><th className="p-3">Catégorie</th><th className="p-3">Prix</th><th className="p-3">Dispo</th><th className="p-3">Actions</th></tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id} className="border-t border-[#F0E6D6]">
                <td className="p-3 flex items-center gap-2">
                  <img src={i.image} alt="" className="h-10 w-10 rounded-lg object-cover" /> <span className="font-serif">{i.name}</span>
                </td>
                <td className="p-3 capitalize">{i.category}</td>
                <td className="p-3 font-semibold text-[#C4913A]">{formatPrice(i.price)}</td>
                <td className="p-3">
                  <button onClick={() => toggle(i.id)}
                    className={`relative h-6 w-11 rounded-full transition ${i.available !== false ? "bg-[#2D5A1B]" : "bg-gray-300"}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${i.available !== false ? "left-5" : "left-0.5"}`} />
                  </button>
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button onClick={() => { setEditing(i); setShow(true); }} className="rounded-full p-1.5 hover:bg-[#C4913A]/15"><Edit className="h-4 w-4" /></button>
                    <button onClick={() => del(i.id)} className="rounded-full p-1.5 hover:bg-red-100 text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {show && editing && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setShow(false)}>
          <div onClick={e => e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto bg-white p-6">
            <div className="flex justify-between"><h3 className="font-serif text-xl">Plat</h3><button onClick={() => setShow(false)}><X /></button></div>
            <div className="mt-4 space-y-3">
              <Input label="Nom" value={editing.name} onChange={v => setEditing({ ...editing, name: v })} />
              <label className="block"><span className="text-sm font-medium">Catégorie</span>
                <select value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value as MenuCategory })}
                  className="mt-1 w-full rounded-xl border border-[#E6D8BF] px-3 py-2"
                >{CATEGORIES.filter(c => c.id !== "all").map(c => <option key={c.id} value={c.id}>{c.label}</option>)}</select>
              </label>
              <Input label="Description" value={editing.description} onChange={v => setEditing({ ...editing, description: v })} />
              <Input label="Prix (FCFA)" type="number" value={String(editing.price)} onChange={v => setEditing({ ...editing, price: Number(v) || 0 })} />
              <Input label="Image URL" value={editing.image} onChange={v => setEditing({ ...editing, image: v })} />
              <button onClick={() => {
                if (items.find(i => i.id === editing.id)) update(editing.id, editing); else add(editing);
                setShow(false);
              }} className="w-full rounded-full bg-[#C4913A] py-3 font-semibold text-white">Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} className="mt-1 w-full rounded-xl border border-[#E6D8BF] px-3 py-2 outline-none focus:border-[#C4913A]" />
    </label>
  );
}

function TablesAdmin() {
  const [count, setCount] = useState(20);
  const tables = useMemo(() => Array.from({ length: count }, (_, i) => i + 1), [count]);
  const base = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-[#2C1810]">QR Codes des Tables</h2>
        <div className="flex items-center gap-2">
          <label className="text-sm">Nombre de tables:</label>
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(Math.max(1, Number(e.target.value) || 1))} className="w-20 rounded-xl border border-[#E6D8BF] px-3 py-1.5" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tables.map(n => {
          const url = `${base}/table/${n}`;
          return (
            <div key={n} className="rounded-2xl bg-white p-4 text-center shadow">
              <p className="font-serif text-lg">Table {n}</p>
              <div className="mt-2 flex justify-center"><QRCodeSVG value={url} size={128} fgColor="#2C1810" /></div>
              <p className="mt-2 truncate text-xs text-[#7A6355]">/table/{n}</p>
              <button onClick={() => navigator.clipboard?.writeText(url)} className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#F0E6D6] px-3 py-1 text-xs"><Copy className="h-3 w-3" /> Copier le lien</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OrdersAdmin() {
  const orders = useOrders(s => s.orders);

  const exportCsv = () => {
    const head = "Date,Table,Client,Plats,Total,Statut\n";
    const rows = orders.map(o =>
      [new Date(o.time).toLocaleString("fr-FR"), o.table, o.customerName ?? "", o.items.map(i => `${i.qty}x ${i.name}`).join(" | "), o.total, o.status].map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")
    ).join("\n");
    const blob = new Blob([head + rows], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `commandes-${Date.now()}.csv`; a.click();
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-[#2C1810]">Historique des Commandes</h2>
        <button onClick={exportCsv} className="flex items-center gap-1 rounded-full bg-[#2C1810] px-4 py-2 text-sm font-semibold text-white"><Download className="h-4 w-4" /> Exporter CSV</button>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white shadow">
        <table className="w-full text-sm">
          <thead className="bg-[#F0E6D6] text-left text-xs uppercase text-[#7A6355]">
            <tr><th className="p-3">Heure</th><th className="p-3">Table</th><th className="p-3">Client</th><th className="p-3">Plats</th><th className="p-3">Total</th><th className="p-3">Statut</th></tr>
          </thead>
          <tbody>
            {orders.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-[#7A6355]">Aucune commande.</td></tr>}
            {orders.map(o => (
              <tr key={o.id} className="border-t border-[#F0E6D6] align-top">
                <td className="p-3 whitespace-nowrap">{new Date(o.time).toLocaleString("fr-FR")}</td>
                <td className="p-3">{o.table}</td>
                <td className="p-3">{o.customerName ?? "—"}</td>
                <td className="p-3">{o.items.map((i, k) => <div key={k}>{i.qty}x {i.name}</div>)}</td>
                <td className="p-3 font-semibold text-[#C4913A]">{formatPrice(o.total)}</td>
                <td className="p-3 capitalize">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SettingsAdmin() {
  return (
    <div className="max-w-xl space-y-4">
      <h2 className="font-serif text-2xl text-[#2C1810]">Paramètres</h2>
      <div className="space-y-3 rounded-2xl bg-white p-6 shadow">
        <Input label="Nom du restaurant" value="La Maison Palmeira" onChange={() => { }} />
        <Input label="Numéro WhatsApp" value="+22871076969" onChange={() => { }} />
        <Input label="Horaires" value="11h00 — 23h00, 7j/7" onChange={() => { }} />
        <Input label="PIN Administration" type="password" value="0000" onChange={() => { }} />
        <Input label="PIN Réception" type="password" value="1234" onChange={() => { }} />
        <p className="text-xs text-[#7A6355]">Démo — modifications non persistées dans cette version.</p>
      </div>
    </div>
  );
}
