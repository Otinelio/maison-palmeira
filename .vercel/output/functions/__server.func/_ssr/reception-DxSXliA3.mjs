import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinEntry } from "./PinEntry-D-L3EgO1.mjs";
import { u as useOrders } from "./ordersStore-BWKb1140.mjs";
import { f as formatPrice } from "./whatsapp-a8kAmBRm.mjs";
import { T as TreePalm, a as LogOut, C as CircleCheckBig, b as ChefHat, c as Truck } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
let ctx = null;
function playChime() {
  if (typeof window === "undefined") return;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = 880;
    g.gain.setValueAtTime(1e-4, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + 0.3);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.32);
  } catch {
  }
}
function timeAgo(iso) {
  const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 6e4));
  if (m < 1) return "à l'instant";
  if (m === 1) return "il y a 1 min";
  return `il y a ${m} min`;
}
const statusDot = {
  pending: "bg-[#C4913A] animate-pulse-amber",
  confirmed: "bg-[#2D5A1B]",
  preparing: "bg-orange-500",
  delivered: "bg-gray-400"
};
const statusLabel = {
  pending: "En attente",
  confirmed: "Confirmée",
  preparing: "En préparation",
  delivered: "Livrée"
};
function ReceptionPage() {
  const [auth, setAuth] = reactExports.useState(false);
  if (!auth) return /* @__PURE__ */ jsxRuntimeExports.jsx(PinEntry, { expected: "9999", title: "Réception", onSuccess: () => setAuth(true) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ReceptionDash, { onLogout: () => setAuth(false) });
}
function ReceptionDash({
  onLogout
}) {
  const orders = useOrders((s) => s.orders);
  const setStatus = useOrders((s) => s.setStatus);
  const [tick, setTick] = reactExports.useState(0);
  const [now, setNow] = reactExports.useState(/* @__PURE__ */ new Date());
  const knownIds = reactExports.useRef(new Set(orders.map((o) => o.id)));
  const [toast, setToast] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const i = setInterval(() => {
      setTick((t) => t + 1);
      setNow(/* @__PURE__ */ new Date());
    }, 3e3);
    const c = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => {
      clearInterval(i);
      clearInterval(c);
    };
  }, []);
  reactExports.useEffect(() => {
    orders.forEach((o) => {
      if (!knownIds.current.has(o.id)) {
        knownIds.current.add(o.id);
        playChime();
        setToast(`Nouvelle commande — Table ${o.table}`);
        setTimeout(() => setToast(null), 4e3);
      }
    });
  }, [orders, tick]);
  const visible = orders.filter((o) => {
    if (o.status !== "delivered") return true;
    return Date.now() - new Date(o.time).getTime() < 1e4;
  });
  const today = reactExports.useMemo(() => {
    const d = /* @__PURE__ */ new Date();
    d.setHours(0, 0, 0, 0);
    return orders.filter((o) => new Date(o.time) >= d);
  }, [orders]);
  const revenue = today.reduce((s, o) => s + o.total, 0);
  const byTable = today.reduce((m, o) => ({
    ...m,
    [o.table]: (m[o.table] ?? 0) + 1
  }), {});
  const topTable = Object.entries(byTable).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  const byDish = {};
  today.forEach((o) => o.items.forEach((i) => {
    byDish[i.name] = (byDish[i.name] ?? 0) + i.qty;
  }));
  const topDish = Object.entries(byDish).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  const byHour = Array.from({
    length: 13
  }, (_, i) => i + 10);
  const hourCounts = byHour.map((h) => today.filter((o) => new Date(o.time).getHours() === h).length);
  const maxH = Math.max(1, ...hourCounts);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#1A0E08] text-[#F5F0E8]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-[#C4913A] text-[#1A0E08]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "h-6 w-6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg", children: "Réception — La Maison Palmeira" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: now.toLocaleString("fr-FR") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onLogout, className: "flex items-center gap-1 rounded-full bg-[#1A0E08] px-3 py-1.5 text-[#F5F0E8]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
          " Quitter"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto grid max-w-7xl gap-6 p-6 lg:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "lg:col-span-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl mb-4", children: "Commandes en Cours" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { children: [
          visible.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#B8A78E]", children: "Aucune commande pour le moment." }),
          visible.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCardRow, { o, setStatus }, o.id))
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl", children: "Résumé du Jour" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Commandes", value: today.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Chiffre d'affaires", value: formatPrice(revenue) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Table active", value: `Table ${topTable}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Plat populaire", value: topDish, small: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-[#3D2418] p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-sm text-[#B8A78E]", children: "Commandes par heure" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-32 items-end gap-1", children: hourCounts.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full rounded-t bg-[#C4913A]", style: {
              height: `${c / maxH * 100}%`,
              minHeight: c ? 6 : 2,
              opacity: c ? 1 : 0.25
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-[#B8A78E]", children: [
              byHour[i],
              "h"
            ] })
          ] }, i)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: toast && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      x: 100,
      opacity: 0
    }, animate: {
      x: 0,
      opacity: 1
    }, exit: {
      opacity: 0
    }, className: "fixed right-6 top-20 z-50 rounded-2xl bg-[#C4913A] px-5 py-3 font-semibold text-[#1A0E08] shadow-2xl", children: toast }) })
  ] });
}
function Stat({
  label,
  value,
  small
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-[#3D2418] p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-[#B8A78E]", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `mt-1 font-serif text-[#D4A843] ${small ? "text-sm" : "text-2xl"}`, children: value })
  ] });
}
function OrderCardRow({
  o,
  setStatus
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, initial: {
    opacity: 0,
    y: -20
  }, animate: {
    opacity: 1,
    y: 0
  }, exit: {
    opacity: 0,
    scale: 0.95
  }, className: `rounded-2xl bg-[#3D2418] p-4 ${o.status === "pending" ? "ring-2 ring-[#C4913A] animate-pulse-amber" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-full bg-[#C4913A] px-3 py-1 text-xs font-bold text-[#1A0E08]", children: [
          "Table ",
          o.table
        ] }),
        o.customerName && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-[#B8A78E]", children: [
          "— ",
          o.customerName
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-2 w-2 rounded-full ${statusDot[o.status]}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[#B8A78E]", children: [
          statusLabel[o.status],
          " • ",
          timeAgo(o.time)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-0.5 text-sm", children: o.items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        it.qty,
        "x ",
        it.name
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#D4A843]", children: formatPrice(it.qty * it.price) })
    ] }, i)) }),
    o.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs italic text-[#B8A78E]", children: [
      "Note: ",
      o.notes
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg text-[#D4A843]", children: formatPrice(o.total) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setStatus(o.id, "confirmed"), className: "flex items-center gap-1 rounded-full bg-[#2D5A1B] px-3 py-1.5 text-xs font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3.5 w-3.5" }),
          " Confirmer"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setStatus(o.id, "preparing"), className: "flex items-center gap-1 rounded-full bg-orange-600 px-3 py-1.5 text-xs font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChefHat, { className: "h-3.5 w-3.5" }),
          " En Préparation"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setStatus(o.id, "delivered"), className: "flex items-center gap-1 rounded-full bg-gray-500 px-3 py-1.5 text-xs font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-3.5 w-3.5" }),
          " Livré"
        ] })
      ] })
    ] })
  ] });
}
export {
  ReceptionPage as component
};
