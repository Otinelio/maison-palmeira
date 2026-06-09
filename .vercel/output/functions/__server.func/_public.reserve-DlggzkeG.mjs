import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { P as PageTransition } from "./_ssr/router-0sM0RlNM.mjs";
import { w as whatsappUrl, r as reservationMessage } from "./_ssr/whatsapp-a8kAmBRm.mjs";
import { m as motion } from "./_libs/framer-motion.mjs";
import { C as CircleCheckBig, l as MessageCircle } from "./_libs/lucide-react.mjs";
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
const heures = ["11h00", "12h00", "13h00", "14h00", "19h00", "20h00", "21h00", "22h00"];
const occasions = ["Aucune", "Anniversaire", "Romantique", "Repas d'affaires", "Famille", "Autre"];
function ReservePage() {
  const [sent, setSent] = reactExports.useState(false);
  const [f, setF] = reactExports.useState({
    nom: "",
    tel: "",
    date: "",
    heure: "19h00",
    nb: "2",
    occasion: "Aucune",
    notes: ""
  });
  const submit = (e) => {
    e.preventDefault();
    if (!f.nom || !f.date) return;
    window.open(whatsappUrl(reservationMessage(f)), "_blank");
    setSent(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[60vh] items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80", alt: "", className: "absolute inset-0 h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#2C1810]/75" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-[#F5F0E8] py-20 px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-5xl md:text-6xl", children: "Réserver une Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-accent italic text-xl text-[#D4A843]", children: "Une soirée mémorable vous attend" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF6EF] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-3xl px-4", children: sent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      scale: 0.9
    }, animate: {
      opacity: 1,
      scale: 1
    }, className: "rounded-3xl bg-white p-10 text-center shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "mx-auto h-16 w-16 text-[#2D5A1B]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-serif text-3xl text-[#2C1810]", children: "Demande envoyée" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[#7A6355]", children: "Votre demande a été envoyée. Nous vous confirmons rapidement." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSent(false), className: "mt-6 rounded-full bg-[#C4913A] px-6 py-2.5 font-semibold text-white", children: "Nouvelle réservation" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "rounded-3xl bg-white p-6 md:p-10 shadow-xl space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Nom complet *", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: f.nom, onChange: (e) => setF({
          ...f,
          nom: e.target.value
        }), className: inp }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Téléphone", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: f.tel, onChange: (e) => setF({
          ...f,
          tel: e.target.value
        }), className: inp }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Date *", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "date", value: f.date, onChange: (e) => setF({
          ...f,
          date: e.target.value
        }), className: inp }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Heure", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: f.heure, onChange: (e) => setF({
          ...f,
          heure: e.target.value
        }), className: inp, children: heures.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: h }, h)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Nombre de personnes", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: f.nb, onChange: (e) => setF({
          ...f,
          nb: e.target.value
        }), className: inp, children: [
          Array.from({
            length: 20
          }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: n }, n)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "20+" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Occasion", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: f.occasion, onChange: (e) => setF({
          ...f,
          occasion: e.target.value
        }), className: inp, children: occasions.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: o }, o)) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Notes / Demandes spéciales", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, value: f.notes, onChange: (e) => setF({
        ...f,
        notes: e.target.value
      }), className: inp }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", className: "flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-semibold text-white shadow-lg animate-pulse-glow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
        " Confirmer via WhatsApp"
      ] })
    ] }) }) })
  ] });
}
const inp = "w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A] bg-white";
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-1 block text-sm font-medium text-[#2C1810]", children: label }),
    children
  ] });
}
export {
  ReservePage as component
};
