import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { L as Link } from "./_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./_ssr/router-0sM0RlNM.mjs";
import { M as MENU } from "./_ssr/menuData-WZXF4eTL.mjs";
import { f as formatPrice, w as whatsappUrl, r as reservationMessage } from "./_ssr/whatsapp-a8kAmBRm.mjs";
import { u as useCart } from "./_ssr/cartStore-D0y1lkAy.mjs";
import { m as motion } from "./_libs/framer-motion.mjs";
import { T as TreePalm, m as ChevronDown, L as Leaf, j as Clock, h as MapPin, n as Star, l as MessageCircle } from "./_libs/lucide-react.mjs";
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
import "./_libs/tanstack__query-core.mjs";
import "./_libs/tanstack__react-query.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
import "./_libs/zustand.mjs";
function Counter({
  to,
  suffix = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.span, { initial: {
    opacity: 0
  }, whileInView: {
    opacity: 1
  }, viewport: {
    once: true
  }, className: "font-serif text-4xl md:text-5xl text-[#D4A843]", children: [
    to,
    suffix
  ] });
}
function HomePage() {
  const featured = MENU.filter((m) => ["a1", "g4", "g1"].includes(m.id));
  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);
  const [form, setForm] = reactExports.useState({
    nom: "",
    date: "",
    heure: "19h00",
    nb: "2"
  });
  const sendReservation = () => {
    if (!form.nom || !form.date) return;
    window.open(whatsappUrl(reservationMessage(form)), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-screen items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80", alt: "Terrasse tropicale à l'heure dorée", className: "absolute inset-0 h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-[#2C1810]/40 via-[#2C1810]/55 to-[#2C1810]/90" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "relative z-10 px-6 text-center text-[#F5F0E8]", initial: {
        opacity: 0,
        y: 30
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 0.8
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "mx-auto h-14 w-14 text-[#D4A843] animate-float" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-serif text-5xl leading-tight md:text-7xl", children: "La Maison Palmeira" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-accent italic text-xl md:text-2xl text-[#D4A843]", children: "Cuisine Africaine & Internationale — Lomé, Togo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "rounded-full bg-[#C4913A] px-8 py-3 font-semibold text-white shadow-lg shadow-[#C4913A]/30 hover:bg-[#A67A2E] active:scale-95 transition", children: "Voir le Menu" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "rounded-full border-2 border-white px-8 py-3 font-semibold text-white hover:bg-white hover:text-[#2C1810] active:scale-95 transition", children: "Réserver une Table" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F5F0E8]/80", animate: {
        y: [0, 8, 0]
      }, transition: {
        duration: 1.6,
        repeat: Infinity
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-7 w-7" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF6EF] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 md:grid-cols-4", children: [{
      Icon: Leaf,
      label: "Cuisine Africaine & Internationale"
    }, {
      Icon: Clock,
      label: "Ouvert 7j/7 — 11h à 23h"
    }, {
      Icon: MapPin,
      label: "Lomé, Togo"
    }, {
      Icon: Star,
      label: "Expérience Authentique"
    }].map(({
      Icon,
      label
    }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.1
    }, className: "rounded-2xl bg-white p-6 text-center shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "mx-auto h-8 w-8 text-[#C4913A]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-serif text-sm text-[#2C1810]", children: label })
    ] }, label)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF6EF] py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent italic text-[#C4913A]", children: "Nos Incontournables" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-serif text-4xl text-[#2C1810]", children: "Nos Spécialités du Moment" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid gap-6 md:grid-cols-3", children: featured.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, whileHover: {
        scale: 1.03
      }, className: "overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-[0_15px_40px_-12px_rgba(196,145,58,0.5)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: d.image, alt: d.name, loading: "lazy", className: "aspect-video w-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl text-[#2C1810]", children: d.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[#7A6355]", children: d.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-xl font-semibold text-[#C4913A]", children: formatPrice(d.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
              add({
                id: d.id,
                name: d.name,
                price: d.price,
                image: d.image
              });
              openCart();
            }, className: "rounded-full bg-[#2C1810] px-4 py-2 text-xs font-semibold text-[#F5F0E8] hover:bg-[#C4913A] hover:text-[#1A0E08] transition", children: "Commander" })
          ] })
        ] })
      ] }, d.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "inline-block rounded-full border-2 border-[#C4913A] px-8 py-3 font-semibold text-[#C4913A] hover:bg-[#C4913A] hover:text-white transition", children: "Voir le Menu Complet" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { initial: {
        opacity: 0,
        x: -30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1100&q=80", alt: "Intérieur chaleureux du restaurant", className: "rounded-3xl object-cover shadow-xl aspect-[4/5] md:aspect-auto md:h-[500px] w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-accent italic text-[#C4913A]", children: "Notre Histoire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1 font-serif text-4xl text-[#2C1810]", children: "Une Maison, Une Passion" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-[#1A0E08]/85 leading-relaxed", children: "Depuis plus de dix ans, La Maison Palmeira accueille ses convives dans un écrin de palmiers et de saveurs. Notre chef marie les recettes ancestrales togolaises aux influences internationales, pour des plats où chaque bouchée raconte une histoire." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "mt-6 inline-block rounded-full border-2 border-[#C4913A] px-6 py-2.5 font-semibold text-[#C4913A] hover:bg-[#C4913A] hover:text-white transition", children: "Découvrir Notre Histoire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-3 gap-4 border-t border-[#E6D8BF] pt-8", children: [{
          n: 500,
          s: "+",
          label: "Plats Servis / Jour"
        }, {
          n: 10,
          s: "+",
          label: "Ans d'Expérience"
        }, {
          n: 100,
          s: "%",
          label: "Ingrédients Frais"
        }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: s.n, suffix: s.s }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-[#7A6355] uppercase tracking-wider", children: s.label })
        ] }, s.label)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-[#2C1810] py-20 text-[#F5F0E8]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "absolute -left-10 top-10 h-72 w-72 text-[#D4A843]/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "absolute -right-10 bottom-10 h-72 w-72 text-[#D4A843]/5 rotate-180" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-4xl px-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-4xl", children: "Réservez Votre Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-accent italic text-lg text-[#D4A843]", children: "Pour un dîner en amoureux, un repas d'affaires ou une célébration en famille" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid gap-3 md:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.nom, onChange: (e) => setForm({
            ...form,
            nom: e.target.value
          }), placeholder: "Votre nom", className: "rounded-full bg-white/10 px-5 py-3 placeholder-white/50 outline-none focus:bg-white/20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: form.date, onChange: (e) => setForm({
            ...form,
            date: e.target.value
          }), className: "rounded-full bg-white/10 px-5 py-3 outline-none focus:bg-white/20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.heure, onChange: (e) => setForm({
            ...form,
            heure: e.target.value
          }), className: "rounded-full bg-white/10 px-5 py-3 outline-none focus:bg-white/20", children: ["12h00", "13h00", "19h00", "20h00", "21h00", "22h00"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { className: "bg-[#2C1810]", children: h }, h)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.nb, onChange: (e) => setForm({
            ...form,
            nb: e.target.value
          }), className: "rounded-full bg-white/10 px-5 py-3 outline-none focus:bg-white/20", children: Array.from({
            length: 10
          }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { className: "bg-[#2C1810]", children: [
            n,
            " ",
            n === 1 ? "personne" : "personnes"
          ] }, n)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: sendReservation, className: "mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 font-semibold text-white shadow-lg animate-pulse-glow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
          " Envoyer via WhatsApp"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF6EF] py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-center font-serif text-4xl text-[#2C1810]", children: "Ce que Disent Nos Clients" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid gap-6 md:grid-cols-3", children: [{
        n: "Aïcha M.",
        t: "Une cuisine authentique, un service impeccable. Le poulet braisé est divin."
      }, {
        n: "Thomas B.",
        t: "L'ambiance sous les palmiers est magique. À refaire absolument."
      }, {
        n: "Sandra K.",
        t: "Mon restaurant préféré à Lomé. Tout y est délicieux."
      }].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.blockquote, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, className: "rounded-2xl bg-white p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 text-[#D4A843]", children: Array.from({
          length: 5
        }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-current" }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 italic text-[#2C1810]", children: [
          '"',
          t.t,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 font-serif text-sm text-[#7A6355]", children: [
          "— ",
          t.n
        ] })
      ] }, t.n)) })
    ] }) })
  ] });
}
export {
  HomePage as component
};
