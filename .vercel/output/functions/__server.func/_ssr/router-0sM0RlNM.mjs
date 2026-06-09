import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { H as Heart, L as Leaf, U as Users } from "../_libs/lucide-react.mjs";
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
const appCss = "/assets/styles-RRK8bzhS.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[#2C1810] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center text-[#F5F0E8]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-serif text-[#D4A843]", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-serif", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[#B8A78E]", children: "La page que vous cherchez n'existe pas." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-full bg-[#C4913A] px-6 py-2.5 text-sm font-medium text-[#1A0E08] transition hover:bg-[#A67A2E]",
        children: "Retour à l'accueil"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[#2C1810] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center text-[#F5F0E8]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-serif", children: "Une erreur est survenue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[#B8A78E]", children: "Veuillez réessayer dans un instant." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "rounded-full bg-[#C4913A] px-6 py-2 text-sm font-medium text-[#1A0E08]",
          children: "Réessayer"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "rounded-full border border-[#F5F0E8]/30 px-6 py-2 text-sm", children: "Accueil" })
    ] })
  ] }) });
}
const Route$a = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "La Maison Palmeira — Restaurant Africain & International à Lomé, Togo" },
      { name: "description", content: "La Maison Palmeira : cuisine africaine et internationale à Lomé, Togo. Plats traditionnels, grillades, ambiance tropicale. Réservez votre table." },
      { name: "theme-color", content: "#2C1810" },
      { property: "og:title", content: "La Maison Palmeira — Lomé, Togo" },
      { property: "og:description", content: "Saveurs d'Afrique & du Monde dans une ambiance tropicale chaleureuse." },
      { property: "og:type", content: "website" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Lato:wght@300;400;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$a.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$8 = () => import("./reception-DxSXliA3.mjs");
const Route$9 = createFileRoute("/reception")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./admin-D4MSc4qv.mjs");
const Route$8 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("../_public-CEdZb8sD.mjs");
const Route$7 = createFileRoute("/_public")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("../_public.index-CYAaoJIN.mjs");
const Route$6 = createFileRoute("/_public/")({
  head: () => ({
    meta: [{
      title: "La Maison Palmeira — Restaurant Africain & International à Lomé, Togo"
    }, {
      name: "description",
      content: "Saveurs d'Afrique et du monde dans une ambiance tropicale chaleureuse au coeur de Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./table._tableNumber-nMtwtlDB.mjs");
const Route$5 = createFileRoute("/table/$tableNumber")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("../_public.reserve-DlggzkeG.mjs");
const Route$4 = createFileRoute("/_public/reserve")({
  head: () => ({
    meta: [{
      title: "Réserver une Table | La Maison Palmeira Lomé"
    }, {
      name: "description",
      content: "Réservez votre table à La Maison Palmeira à Lomé, Togo — confirmation rapide via WhatsApp."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("../_public.menu-pzYHKmPD.mjs");
const Route$3 = createFileRoute("/_public/menu")({
  head: () => ({
    meta: [{
      title: "Notre Menu — Plats Africains & Internationaux | La Maison Palmeira"
    }, {
      name: "description",
      content: "Découvrez nos spécialités africaines et internationales : grillades, poissons, plats traditionnels togolais."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("../_public.gallery-Bys8TFPJ.mjs");
const Route$2 = createFileRoute("/_public/gallery")({
  head: () => ({
    meta: [{
      title: "Galerie | La Maison Palmeira"
    }, {
      name: "description",
      content: "Plats, ambiance et terrasse en images — La Maison Palmeira, Lomé."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("../_public.contact-DgUrgh8g.mjs");
const Route$1 = createFileRoute("/_public/contact")({
  head: () => ({
    meta: [{
      title: "Contact & Localisation | La Maison Palmeira"
    }, {
      name: "description",
      content: "Adresse, téléphone et horaires de La Maison Palmeira à Lomé, Togo."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
function PageTransition({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -10 },
      transition: { duration: 0.4, ease: "easeOut" },
      children
    }
  );
}
const Route = createFileRoute("/_public/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire | La Maison Palmeira" },
      { name: "description", content: "Née d'une passion pour les saveurs africaines et internationales — découvrez l'histoire de La Maison Palmeira à Lomé." }
    ]
  }),
  component: AboutPage
});
const blocks = [
  {
    title: "Les Origines",
    text: "La Maison Palmeira est née d'une vision simple : offrir aux gourmets une parenthèse de chaleur et d'authenticité au coeur de Lomé. Sous l'ombre des palmiers, notre maison célèbre depuis plus de dix ans la richesse culinaire de l'Afrique de l'Ouest.",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80"
  },
  {
    title: "La Cuisine",
    text: "Notre chef marie les recettes ancestrales togolaises aux influences internationales — un dialogue subtil entre tradition et modernité. Chaque ingrédient est sélectionné chaque matin sur les marchés locaux pour garantir fraîcheur et saveur.",
    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1100&q=80"
  },
  {
    title: "L'Ambiance",
    text: "Sous les palmiers de Lomé, chaque repas devient une célébration. Lumières tamisées, bois chaud, accueil chaleureux — vous êtes chez nous, et chez nous, on prend le temps.",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80"
  }
];
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex h-[55vh] min-h-[380px] items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80", alt: "", className: "absolute inset-0 h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#2C1810]/70" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center text-[#F5F0E8] px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-5xl md:text-7xl", children: "Notre Histoire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-accent italic text-xl text-[#D4A843]", children: "Née d'une passion pour les saveurs africaines et internationales" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF6EF] py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl space-y-20 px-4", children: blocks.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: `grid gap-10 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>img]:order-2" : ""}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: b.img, alt: b.title, loading: "lazy", className: "h-[420px] w-full rounded-3xl object-cover shadow-xl sepia-[.1]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block h-0.5 w-16 bg-[#C4913A]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-serif text-4xl text-[#2C1810]", children: b.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[#1A0E08]/85 leading-relaxed", children: b.text })
          ] })
        ]
      },
      b.title
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3", children: [
      { Icon: Heart, t: "Authenticité", d: "Des recettes fidèles aux traditions togolaises." },
      { Icon: Leaf, t: "Fraîcheur", d: "Produits du marché, sélectionnés chaque jour." },
      { Icon: Users, t: "Hospitalité", d: "Un accueil chaleureux comme à la maison." }
    ].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: "rounded-3xl bg-[#FAF6EF] p-8 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(v.Icon, { className: "mx-auto h-9 w-9 text-[#C4913A]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-serif text-2xl text-[#2C1810]", children: v.t }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[#7A6355]", children: v.d })
        ]
      },
      v.t
    )) }) })
  ] });
}
const ReceptionRoute = Route$9.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$a
});
const AdminRoute = Route$8.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$a
});
const PublicRoute = Route$7.update({
  id: "/_public",
  getParentRoute: () => Route$a
});
const PublicIndexRoute = Route$6.update({
  id: "/",
  path: "/",
  getParentRoute: () => PublicRoute
});
const TableTableNumberRoute = Route$5.update({
  id: "/table/$tableNumber",
  path: "/table/$tableNumber",
  getParentRoute: () => Route$a
});
const PublicReserveRoute = Route$4.update({
  id: "/reserve",
  path: "/reserve",
  getParentRoute: () => PublicRoute
});
const PublicMenuRoute = Route$3.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => PublicRoute
});
const PublicGalleryRoute = Route$2.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => PublicRoute
});
const PublicContactRoute = Route$1.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => PublicRoute
});
const PublicAboutRoute = Route.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => PublicRoute
});
const PublicRouteChildren = {
  PublicAboutRoute,
  PublicContactRoute,
  PublicGalleryRoute,
  PublicMenuRoute,
  PublicReserveRoute,
  PublicIndexRoute
};
const PublicRouteWithChildren = PublicRoute._addFileChildren(PublicRouteChildren);
const rootRouteChildren = {
  PublicRoute: PublicRouteWithChildren,
  AdminRoute,
  ReceptionRoute,
  TableTableNumberRoute
};
const routeTree = Route$a._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  PageTransition as P,
  Route$5 as R,
  router as r
};
