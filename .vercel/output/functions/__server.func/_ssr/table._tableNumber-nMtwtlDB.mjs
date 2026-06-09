import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { C as CATEGORIES } from "./menuData-WZXF4eTL.mjs";
import { u as useMenu } from "./menuStore-h3Fc4-TO.mjs";
import { u as useOrders } from "./ordersStore-BWKb1140.mjs";
import { f as formatPrice } from "./whatsapp-a8kAmBRm.mjs";
import { R as Route$5 } from "./router-0sM0RlNM.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { C as CircleCheckBig, T as TreePalm, k as Minus, P as Plus, g as ShoppingCart, X } from "../_libs/lucide-react.mjs";
import "../_libs/zustand.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function TablePage() {
  const {
    tableNumber
  } = Route$5.useParams();
  const items = useMenu((s) => s.items);
  const addOrder = useOrders((s) => s.addOrder);
  const [cart, setCart] = reactExports.useState({});
  const [cat, setCat] = reactExports.useState("all");
  const [showForm, setShowForm] = reactExports.useState(false);
  const [name, setName] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const [confirmed, setConfirmed] = reactExports.useState(null);
  const filtered = reactExports.useMemo(() => cat === "all" ? items : items.filter((i) => i.category === cat), [items, cat]);
  const cartItems = items.filter((i) => cart[i.id] > 0).map((i) => ({
    ...i,
    qty: cart[i.id]
  }));
  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cartItems.reduce((s, i) => s + i.qty, 0);
  const inc = (id) => setCart((c) => ({
    ...c,
    [id]: (c[id] ?? 0) + 1
  }));
  const dec = (id) => setCart((c) => {
    const n = (c[id] ?? 0) - 1;
    const cp = {
      ...c
    };
    if (n <= 0) delete cp[id];
    else cp[id] = n;
    return cp;
  });
  const submit = () => {
    const orderItems = cartItems.map((i) => ({
      name: i.name,
      qty: i.qty,
      price: i.price
    }));
    addOrder({
      table: tableNumber,
      items: orderItems,
      total,
      customerName: name || void 0,
      notes: notes || void 0
    });
    setConfirmed({
      items: orderItems,
      total
    });
    setCart({});
    setShowForm(false);
    setName("");
    setNotes("");
  };
  if (confirmed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[#2C1810] flex items-center justify-center p-6 text-[#F5F0E8]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      scale: 0.9
    }, animate: {
      opacity: 1,
      scale: 1
    }, className: "w-full max-w-md rounded-3xl bg-[#3D2418] p-8 text-center shadow-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        scale: 0
      }, animate: {
        scale: 1
      }, transition: {
        delay: 0.2,
        type: "spring"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "mx-auto h-20 w-20 text-[#C4913A]" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-serif text-3xl", children: "Commande Reçue !" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[#B8A78E]", children: "Notre équipe vous apporte votre commande sous peu." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-1 text-left text-sm", children: confirmed.items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between border-b border-white/10 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          it.qty,
          "x ",
          it.name
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#D4A843]", children: formatPrice(it.qty * it.price) })
      ] }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 font-serif text-xl text-[#D4A843]", children: [
        "Total: ",
        formatPrice(confirmed.total)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setConfirmed(null), className: "mt-6 rounded-full bg-[#C4913A] px-6 py-2.5 font-semibold text-[#1A0E08]", children: "Ajouter d'autres plats" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#2C1810] pb-32 text-[#F5F0E8]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-30 bg-[#2C1810]/95 backdrop-blur border-b border-white/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-3xl items-center justify-between px-4 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "h-7 w-7 text-[#D4A843]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-lg leading-none", children: "La Maison Palmeira" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#B8A78E] mt-0.5", children: "Commandez depuis votre table" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-full bg-[#C4913A] px-3 py-1 text-xs font-bold text-[#1A0E08]", children: [
          "Table ",
          tableNumber
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-3xl overflow-x-auto px-4 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c.id), className: `whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition ${cat === c.id ? "bg-[#C4913A] text-[#1A0E08]" : "bg-white/5 text-[#F5F0E8]/80"}`, children: c.label }, c.id)) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "mx-auto max-w-3xl space-y-3 px-4 py-5", children: filtered.map((i) => {
      const qty = cart[i.id] ?? 0;
      const unavail = i.available === false;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex gap-3 rounded-2xl bg-[#3D2418] p-3 ${unavail ? "opacity-40" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: i.image, alt: i.name, loading: "lazy", className: "h-20 w-20 rounded-xl object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-base", children: i.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#B8A78E] line-clamp-2", children: i.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#D4A843]", children: formatPrice(i.price) }),
            qty > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(i.id), className: "rounded-full bg-white/10 p-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3 w-3" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center text-sm font-bold", children: qty }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: unavail, onClick: () => inc(i.id), className: "rounded-full bg-[#C4913A] p-1.5 text-[#1A0E08]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }) })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: unavail, onClick: () => inc(i.id), className: "rounded-full bg-[#C4913A] px-3 py-1 text-xs font-bold text-[#1A0E08]", children: "Ajouter" })
          ] })
        ] })
      ] }, i.id);
    }) }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      y: 100
    }, animate: {
      y: 0
    }, className: "fixed inset-x-0 bottom-0 z-40 bg-[#3D2418] border-t border-[#C4913A]/30 p-4 shadow-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-3xl items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-5 w-5 text-[#D4A843]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm", children: [
          count,
          " article",
          count > 1 ? "s" : "",
          " — ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-[#D4A843]", children: formatPrice(total) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowForm(true), className: "rounded-full bg-[#C4913A] px-5 py-2.5 text-sm font-bold text-[#1A0E08]", children: "Commander" })
    ] }) }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center p-4", onClick: () => setShowForm(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      y: 50,
      opacity: 0
    }, animate: {
      y: 0,
      opacity: 1
    }, onClick: (e) => e.stopPropagation(), className: "w-full max-w-md rounded-3xl bg-[#3D2418] p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl", children: "Finaliser" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setShowForm(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Votre prénom (optionnel)", className: "w-full rounded-xl bg-white/5 px-4 py-3 outline-none focus:bg-white/10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: notes, onChange: (e) => setNotes(e.target.value), placeholder: "Notes spéciales", rows: 3, className: "w-full rounded-xl bg-white/5 px-4 py-3 outline-none focus:bg-white/10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, className: "w-full rounded-full bg-[#C4913A] py-3 font-bold text-[#1A0E08]", children: "Envoyer la Commande" })
      ] })
    ] }) })
  ] });
}
export {
  TablePage as component
};
