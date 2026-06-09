import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { P as PageTransition } from "./_ssr/router-0sM0RlNM.mjs";
import { w as whatsappUrl, c as contactMessage } from "./_ssr/whatsapp-a8kAmBRm.mjs";
import { h as MapPin, i as Phone, j as Clock, l as MessageCircle, I as Instagram, F as Facebook, q as Send } from "./_libs/lucide-react.mjs";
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
import "./_libs/framer-motion.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
function ContactPage() {
  const [form, setForm] = reactExports.useState({
    nom: "",
    email: "",
    message: ""
  });
  const send = () => {
    if (!form.nom || !form.message) return;
    window.open(whatsappUrl(contactMessage({
      nom: form.nom,
      message: form.message
    })), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative flex h-[40vh] min-h-[280px] items-center justify-center overflow-hidden bg-[#2C1810]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-[#F5F0E8]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-5xl md:text-6xl", children: "Contact & Localisation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-accent italic text-[#D4A843]", children: "Nous serons heureux de vous accueillir" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-[#FAF6EF] py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          [{
            Icon: MapPin,
            t: "Adresse",
            d: "Lomé, Togo"
          }, {
            Icon: Phone,
            t: "Téléphone",
            d: "+228 71 07 69 69"
          }, {
            Icon: Clock,
            t: "Horaires",
            d: "Lundi — Dimanche, 11h00 — 23h00"
          }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full bg-[#C4913A]/15 p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.Icon, { className: "h-5 w-5 text-[#C4913A]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-lg text-[#2C1810]", children: c.t }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#7A6355]", children: c.d })
            ] })
          ] }, c.t)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappUrl("Bonjour La Maison Palmeira,"), target: "_blank", rel: "noreferrer", className: "flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white animate-pulse-glow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
            " Écrire sur WhatsApp"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { "aria-label": "Instagram", href: "#", className: "rounded-full bg-white p-3 shadow hover:bg-[#C4913A]/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "h-5 w-5 text-[#2C1810]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { "aria-label": "Facebook", href: "#", className: "rounded-full bg-white p-3 shadow hover:bg-[#C4913A]/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { className: "h-5 w-5 text-[#2C1810]" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-white p-6 shadow-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl text-[#2C1810]", children: "Envoyez-nous un message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.nom, onChange: (e) => setForm({
              ...form,
              nom: e.target.value
            }), placeholder: "Nom complet", className: "w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.email, onChange: (e) => setForm({
              ...form,
              email: e.target.value
            }), placeholder: "Email (optionnel)", className: "w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: form.message, onChange: (e) => setForm({
              ...form,
              message: e.target.value
            }), placeholder: "Votre message", rows: 5, className: "w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: send, className: "flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
              " Envoyer via WhatsApp"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-12 max-w-6xl px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-3xl border-2 border-[#C4913A] shadow-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Lomé, Togo", src: "https://www.google.com/maps?q=Lom%C3%A9%2C+Togo&output=embed", width: "100%", height: "380", loading: "lazy", style: {
        border: 0
      } }) }) })
    ] })
  ] });
}
export {
  ContactPage as component
};
