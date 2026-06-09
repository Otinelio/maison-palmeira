import { r as reactExports, j as jsxRuntimeExports } from "./_libs/react.mjs";
import { P as PageTransition } from "./_ssr/router-0sM0RlNM.mjs";
import { G as GALLERY_IMAGES } from "./_ssr/menuData-WZXF4eTL.mjs";
import { m as motion, A as AnimatePresence } from "./_libs/framer-motion.mjs";
import { X, o as ChevronLeft, p as ChevronRight } from "./_libs/lucide-react.mjs";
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
function GalleryPage() {
  const [idx, setIdx] = reactExports.useState(null);
  const close = () => setIdx(null);
  const prev = () => setIdx((i) => i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  const next = () => setIdx((i) => i === null ? null : (i + 1) % GALLERY_IMAGES.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex h-[50vh] min-h-[360px] items-center justify-center overflow-hidden bg-[#2C1810]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80", alt: "", className: "absolute inset-0 h-full w-full object-cover opacity-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-[#F5F0E8]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-6xl md:text-8xl", children: "Galerie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-accent italic text-xl text-[#D4A843]", children: "Les Saveurs en Images" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF6EF] py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4", children: GALLERY_IMAGES.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.button, { onClick: () => setIdx(i), initial: {
      opacity: 0
    }, whileInView: {
      opacity: 1
    }, viewport: {
      once: true
    }, whileHover: {
      scale: 1.02
    }, className: "block w-full overflow-hidden rounded-2xl shadow-md break-inside-avoid", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: g.src, alt: "", loading: "lazy", className: "w-full" }) }, g.id)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: idx !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4", initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, onClick: close, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        close();
      }, className: "absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        prev();
      }, className: "absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { src: GALLERY_IMAGES[idx].src, alt: "", className: "max-h-[85vh] max-w-[90vw] rounded-xl object-contain", initial: {
        scale: 0.9,
        opacity: 0
      }, animate: {
        scale: 1,
        opacity: 1
      }, onClick: (e) => e.stopPropagation() }, idx),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        next();
      }, className: "absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, {}) })
    ] }) })
  ] });
}
export {
  GalleryPage as component
};
