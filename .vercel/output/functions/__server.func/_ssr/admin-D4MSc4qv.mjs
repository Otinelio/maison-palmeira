import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { P as PinEntry } from "./PinEntry-D-L3EgO1.mjs";
import { u as useMenu } from "./menuStore-h3Fc4-TO.mjs";
import { u as useOrders } from "./ordersStore-BWKb1140.mjs";
import { C as CATEGORIES } from "./menuData-WZXF4eTL.mjs";
import { f as formatPrice } from "./whatsapp-a8kAmBRm.mjs";
import { T as TreePalm, a as LogOut, P as Plus, S as SquarePen, d as Trash2, X, e as Copy, D as Download } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/zustand.mjs";
function AdminPage() {
  const [auth, setAuth] = reactExports.useState(false);
  if (!auth) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinEntry, { expected: "9999", title: "Administration", onSuccess: () => setAuth(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDash, { onLogout: () => setAuth(false) });
}
const TABS = ["Menu", "Tables", "Commandes", "Paramètres"];
function AdminDash({
  onLogout
}) {
  const [tab, setTab] = reactExports.useState("Menu");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#FAF6EF]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-[#2C1810] text-[#F5F0E8]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "h-6 w-6 text-[#D4A843]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg", children: "Administration — La Maison Palmeira" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onLogout, className: "flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
          " Quitter"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4", children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t), className: `whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium ${tab === t ? "border-[#C4913A] text-[#D4A843]" : "border-transparent text-[#F5F0E8]/70 hover:text-[#F5F0E8]"}`, children: t }, t)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-7xl p-6", children: [
      tab === "Menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuAdmin, {}),
      tab === "Tables" && /* @__PURE__ */ jsxRuntimeExports.jsx(TablesAdmin, {}),
      tab === "Commandes" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersAdmin, {}),
      tab === "Paramètres" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsAdmin, {})
    ] })
  ] });
}
function MenuAdmin() {
  const items = useMenu((s) => s.items);
  const toggle = useMenu((s) => s.toggleAvailable);
  const update = useMenu((s) => s.updateItem);
  const add = useMenu((s) => s.addItem);
  const del = useMenu((s) => s.deleteItem);
  const [editing, setEditing] = reactExports.useState(null);
  const [show, setShow] = reactExports.useState(false);
  const newItem = () => ({
    id: "m" + Date.now(),
    name: "",
    description: "",
    price: 0,
    category: "africains",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=70",
    available: true
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl text-[#2C1810]", children: "Gestion des Plats" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setEditing(newItem());
        setShow(true);
      }, className: "flex items-center gap-1 rounded-full bg-[#C4913A] px-4 py-2 text-sm font-semibold text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Ajouter un Plat"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-2xl bg-white shadow", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-[#F0E6D6] text-left text-xs uppercase tracking-wider text-[#7A6355]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Plat" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Catégorie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Prix" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Dispo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[#F0E6D6]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: i.image, alt: "", className: "h-10 w-10 rounded-lg object-cover" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif", children: i.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 capitalize", children: i.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 font-semibold text-[#C4913A]", children: formatPrice(i.price) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => toggle(i.id), className: `relative h-6 w-11 rounded-full transition ${i.available !== false ? "bg-[#2D5A1B]" : "bg-gray-300"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${i.available !== false ? "left-5" : "left-0.5"}` }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setEditing(i);
            setShow(true);
          }, className: "rounded-full p-1.5 hover:bg-[#C4913A]/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => del(i.id), className: "rounded-full p-1.5 hover:bg-red-100 text-red-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
        ] }) })
      ] }, i.id)) })
    ] }) }),
    show && editing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex justify-end bg-black/50", onClick: () => setShow(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: (e) => e.stopPropagation(), className: "h-full w-full max-w-md overflow-y-auto bg-white p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl", children: "Plat" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShow(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Nom", value: editing.name, onChange: (v) => setEditing({
          ...editing,
          name: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Catégorie" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: editing.category, onChange: (e) => setEditing({
            ...editing,
            category: e.target.value
          }), className: "mt-1 w-full rounded-xl border border-[#E6D8BF] px-3 py-2", children: CATEGORIES.filter((c) => c.id !== "all").map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: c.label }, c.id)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Description", value: editing.description, onChange: (v) => setEditing({
          ...editing,
          description: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Prix (FCFA)", type: "number", value: String(editing.price), onChange: (v) => setEditing({
          ...editing,
          price: Number(v) || 0
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Image URL", value: editing.image, onChange: (v) => setEditing({
          ...editing,
          image: v
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          if (items.find((i) => i.id === editing.id)) update(editing.id, editing);
          else add(editing);
          setShow(false);
        }, className: "w-full rounded-full bg-[#C4913A] py-3 font-semibold text-white", children: "Enregistrer" })
      ] })
    ] }) })
  ] });
}
function Input({
  label,
  value,
  onChange,
  type = "text"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, onChange: (e) => onChange(e.target.value), className: "mt-1 w-full rounded-xl border border-[#E6D8BF] px-3 py-2 outline-none focus:border-[#C4913A]" })
  ] });
}
function TablesAdmin() {
  const [count, setCount] = reactExports.useState(20);
  const tables = reactExports.useMemo(() => Array.from({
    length: count
  }, (_, i) => i + 1), [count]);
  const base = typeof window !== "undefined" ? window.location.origin : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl text-[#2C1810]", children: "QR Codes des Tables" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm", children: "Nombre de tables:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 100, value: count, onChange: (e) => setCount(Math.max(1, Number(e.target.value) || 1)), className: "w-20 rounded-xl border border-[#E6D8BF] px-3 py-1.5" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: tables.map((n) => {
      const url = `${base}/table/${n}`;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-white p-4 text-center shadow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-serif text-lg", children: [
          "Table ",
          n
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: url, size: 128, fgColor: "#2C1810" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 truncate text-xs text-[#7A6355]", children: [
          "/table/",
          n
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => navigator.clipboard?.writeText(url), className: "mt-2 inline-flex items-center gap-1 rounded-full bg-[#F0E6D6] px-3 py-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3 w-3" }),
          " Copier le lien"
        ] })
      ] }, n);
    }) })
  ] });
}
function OrdersAdmin() {
  const orders = useOrders((s) => s.orders);
  const exportCsv = () => {
    const head = "Date,Table,Client,Plats,Total,Statut\n";
    const rows = orders.map((o) => [new Date(o.time).toLocaleString("fr-FR"), o.table, o.customerName ?? "", o.items.map((i) => `${i.qty}x ${i.name}`).join(" | "), o.total, o.status].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([head + rows], {
      type: "text/csv;charset=utf-8"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `commandes-${Date.now()}.csv`;
    a.click();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl text-[#2C1810]", children: "Historique des Commandes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportCsv, className: "flex items-center gap-1 rounded-full bg-[#2C1810] px-4 py-2 text-sm font-semibold text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
        " Exporter CSV"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-2xl bg-white shadow", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-[#F0E6D6] text-left text-xs uppercase text-[#7A6355]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Heure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Client" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Plats" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3", children: "Statut" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        orders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "p-6 text-center text-[#7A6355]", children: "Aucune commande." }) }),
        orders.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[#F0E6D6] align-top", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 whitespace-nowrap", children: new Date(o.time).toLocaleString("fr-FR") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: o.table }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: o.customerName ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: o.items.map((i, k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            i.qty,
            "x ",
            i.name
          ] }, k)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 font-semibold text-[#C4913A]", children: formatPrice(o.total) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 capitalize", children: o.status })
        ] }, o.id))
      ] })
    ] }) })
  ] });
}
function SettingsAdmin() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl text-[#2C1810]", children: "Paramètres" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 rounded-2xl bg-white p-6 shadow", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Nom du restaurant", value: "La Maison Palmeira", onChange: () => {
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Numéro WhatsApp", value: "+22871076969", onChange: () => {
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Horaires", value: "11h00 — 23h00, 7j/7", onChange: () => {
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "PIN Administration", type: "password", value: "0000", onChange: () => {
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "PIN Réception", type: "password", value: "1234", onChange: () => {
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#7A6355]", children: "Démo — modifications non persistées dans cette version." })
    ] })
  ] });
}
export {
  AdminPage as component
};
