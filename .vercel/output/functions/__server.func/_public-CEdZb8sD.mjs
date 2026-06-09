import { j as jsxRuntimeExports, r as reactExports } from "./_libs/react.mjs";
import { d as useRouterState, O as Outlet, L as Link } from "./_libs/tanstack__react-router.mjs";
import { u as useCart } from "./_ssr/cartStore-D0y1lkAy.mjs";
import { f as formatPrice, o as orderMessage, w as whatsappUrl } from "./_ssr/whatsapp-a8kAmBRm.mjs";
import { A as AnimatePresence, m as motion } from "./_libs/framer-motion.mjs";
import { T as TreePalm, g as ShoppingCart, X, M as Menu, h as MapPin, i as Phone, j as Clock, I as Instagram, F as Facebook, d as Trash2, k as Minus, P as Plus, l as MessageCircle } from "./_libs/lucide-react.mjs";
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
import "./_libs/zustand.mjs";
import "./_libs/motion-dom.mjs";
import "./_libs/motion-utils.mjs";
const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "Notre Histoire" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const cartCount = useCart((s) => s.count());
  const openCart = useCart((s) => s.open);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "header",
      {
        className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#2C1810]/95 backdrop-blur shadow-lg shadow-black/20" : "bg-transparent"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 text-[#F5F0E8]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "h-7 w-7 text-[#D4A843] animate-float" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg sm:text-xl tracking-wide", children: "La Maison Palmeira" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => {
              const isActive = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: l.to,
                  className: `relative px-3 py-2 text-sm font-medium transition ${isActive ? "text-[#D4A843]" : "text-[#F5F0E8]/85 hover:text-[#D4A843]"}`,
                  children: [
                    l.label,
                    isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        layoutId: "nav-underline",
                        className: "absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#C4913A]"
                      }
                    )
                  ]
                },
                l.to
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: openCart,
                  "aria-label": "Panier",
                  className: "relative rounded-full p-2 text-[#F5F0E8] hover:bg-white/10 transition",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-5 w-5" }),
                    cartCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C4913A] px-1 text-[10px] font-bold text-[#1A0E08]", children: cartCount })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/reserve",
                  className: "hidden sm:inline-flex items-center rounded-full bg-[#C4913A] px-5 py-2 text-sm font-semibold text-[#1A0E08] hover:bg-[#D4A843] active:scale-[0.97] transition",
                  children: "Réserver une Table"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => setOpen((o) => !o),
                  className: "rounded-full p-2 text-[#F5F0E8] hover:bg-white/10 lg:hidden",
                  "aria-label": "Menu",
                  children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: 0.25 },
              className: "lg:hidden overflow-hidden bg-[#2C1810]/98 backdrop-blur",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-col gap-1 px-4 py-4", children: [
                links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: l.to,
                    onClick: () => setOpen(false),
                    className: "rounded-lg px-3 py-3 text-[#F5F0E8] hover:bg-white/5",
                    activeProps: { className: "bg-[#C4913A]/15 text-[#D4A843]" },
                    children: l.label
                  },
                  l.to
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/reserve",
                    onClick: () => setOpen(false),
                    className: "mt-2 rounded-full bg-[#C4913A] px-5 py-3 text-center text-sm font-semibold text-[#1A0E08]",
                    children: "Réserver une Table"
                  }
                )
              ] })
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0" })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-[#2C1810] text-[#F5F0E8]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "h-7 w-7 text-[#D4A843]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-xl", children: "La Maison Palmeira" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-accent italic text-[#D4A843]", children: "Saveurs d'Afrique & du Monde — Lomé, Togo" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-serif text-lg text-[#D4A843]", children: "Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-2 text-sm text-[#F5F0E8]/85", children: [
          { to: "/", label: "Accueil" },
          { to: "/menu", label: "Menu" },
          { to: "/gallery", label: "Galerie" },
          { to: "/reserve", label: "Réserver" },
          { to: "/contact", label: "Contact" }
        ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: l.to, className: "hover:text-[#D4A843] transition", children: l.label }) }, l.to)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-serif text-lg text-[#D4A843]", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-4 space-y-3 text-sm text-[#F5F0E8]/85", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "mt-0.5 h-4 w-4 text-[#C4913A]" }),
            " Lomé, Togo"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "mt-0.5 h-4 w-4 text-[#C4913A]" }),
            " +228 71 07 69 69"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "mt-0.5 h-4 w-4 text-[#C4913A]" }),
            " Lun — Dim, 11h00 — 23h00"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { "aria-label": "Instagram", href: "#", className: "rounded-full border border-white/15 p-2 hover:bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { "aria-label": "Facebook", href: "#", className: "rounded-full border border-white/15 p-2 hover:bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { className: "h-4 w-4" }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10 py-5 text-center text-xs text-[#F5F0E8]/60", children: "© 2025 La Maison Palmeira. Tous droits réservés." })
  ] });
}
function CartDrawer({ table }) {
  const { isOpen, close, items, inc, dec, remove, total, clear } = useCart();
  const grand = total();
  const sendWhatsApp = () => {
    const msg = orderMessage({
      items: items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total: grand,
      table
    });
    window.open(whatsappUrl(msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "fixed inset-0 z-[60] bg-black/60",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: close
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "tween", duration: 0.3 },
        className: "fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-[#FAF6EF] shadow-2xl",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-[#E6D8BF] px-5 py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl text-[#2C1810]", children: "Votre Panier" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: close, className: "rounded-full p-2 hover:bg-black/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-5 py-4", children: items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-10 text-center text-sm text-[#7A6355]", children: "Votre panier est vide." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3 rounded-xl bg-white p-3 shadow-sm", children: [
            i.image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: i.image, alt: i.name, loading: "lazy", className: "h-16 w-16 rounded-lg object-cover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-[#2C1810] leading-tight", children: i.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(i.id), className: "text-[#7A6355] hover:text-red-600", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-[#C4913A]", children: formatPrice(i.price) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(i.id), className: "rounded-full bg-[#F0E6D6] p-1 hover:bg-[#E6D8BF]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3 w-3" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center text-sm font-semibold", children: i.qty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => inc(i.id), className: "rounded-full bg-[#C4913A] p-1 text-white hover:bg-[#A67A2E]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }) })
              ] })
            ] })
          ] }, i.id)) }) }),
          items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[#E6D8BF] p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg text-[#2C1810]", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-xl font-semibold text-[#C4913A]", children: formatPrice(grand) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: sendWhatsApp,
                className: "flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white shadow-md transition active:scale-[0.98] animate-pulse-glow",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
                  " Commander via WhatsApp"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: clear, className: "mt-2 w-full text-xs text-[#7A6355] hover:underline", children: "Vider le panier" })
          ] })
        ]
      }
    )
  ] }) });
}
function PublicLayout() {
  const path = useRouterState({
    select: (s) => s.location.pathname
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#FAF6EF]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx("main", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }, path) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {})
  ] });
}
export {
  PublicLayout as component
};
