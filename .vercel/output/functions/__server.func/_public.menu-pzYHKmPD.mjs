import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { P as PageTransition } from "./_ssr/router-0sM0RlNM.mjs";
import { u as useCart } from "./_ssr/cartStore-D0y1lkAy.mjs";
import { f as formatPrice } from "./_ssr/whatsapp-a8kAmBRm.mjs";
import { C as CATEGORIES } from "./_ssr/menuData-WZXF4eTL.mjs";
import { u as useMenu } from "./_ssr/menuStore-h3Fc4-TO.mjs";
import { m as motion, A as AnimatePresence } from "./_libs/framer-motion.mjs";
import { P as Plus } from "./_libs/lucide-react.mjs";
import "./_libs/tanstack__query-core.mjs";
import "./_libs/tanstack__react-query.mjs";
import "./_libs/tanstack__react-router.mjs";
import "./_libs/tanstack__router-core.mjs";
import "./_libs/tanstack__history.mjs";
import "./_libs/cookie-es.mjs";
import "./_libs/seroval.mjs";
import "./_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "./_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "./_libs/isbot.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
import "./_libs/zustand.mjs";
function MenuCard({ item }) {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const unavailable = item.available === false;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-50px" },
      transition: { duration: 0.4 },
      whileHover: { scale: 1.03 },
      className: `group overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-[0_15px_40px_-12px_rgba(196,145,58,0.45)] ${unavailable ? "opacity-50" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/10] overflow-hidden bg-[#F0E6D6]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.image, alt: item.name, loading: "lazy", className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            item.popular && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-[#C4913A] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white", children: "Populaire" }),
            item.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-[#2D5A1B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white", children: "Nouveau" }),
            unavailable && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase text-white", children: "Épuisé" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg text-[#2C1810] leading-snug", children: item.name }),
          item.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[#7A6355] line-clamp-2", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg font-semibold text-[#C4913A]", children: formatPrice(item.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                disabled: unavailable,
                onClick: () => {
                  add({ id: item.id, name: item.name, price: item.price, image: item.image });
                  open();
                },
                className: "inline-flex items-center gap-1 rounded-full bg-[#2C1810] px-3 py-1.5 text-xs font-semibold text-[#F5F0E8] hover:bg-[#C4913A] hover:text-[#1A0E08] active:scale-95 transition disabled:opacity-40",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                  " Ajouter"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function MenuPage() {
  const items = useMenu((s) => s.items);
  const [cat, setCat] = reactExports.useState("all");
  const filtered = reactExports.useMemo(() => cat === "all" ? items : items.filter((i) => i.category === cat), [items, cat]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex h-[55vh] min-h-[400px] items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80", alt: "", className: "absolute inset-0 h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#2C1810]/70" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-[#F5F0E8]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-5xl md:text-7xl", children: "Notre Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-accent italic text-xl text-[#D4A843]", children: "Cuisine Africaine & Internationale — Fait Maison avec Passion" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-16 z-30 border-b border-[#E6D8BF] bg-[#FAF6EF]/95 backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl overflow-x-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 py-3", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setCat(c.id), className: `relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${cat === c.id ? "text-[#C4913A]" : "text-[#2C1810]/70 hover:text-[#2C1810]"}`, children: [
      cat === c.id && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { layoutId: "catpill", className: "absolute inset-0 rounded-full bg-[#C4913A]/15" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative", children: c.label })
    ] }, c.id)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF6EF] py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuCard, { item }, item.id)) }, cat) }) }) })
  ] });
}
export {
  MenuPage as component
};
