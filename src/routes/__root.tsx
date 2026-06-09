import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#2C1810] px-4">
      <div className="max-w-md text-center text-[#F5F0E8]">
        <h1 className="text-7xl font-serif text-[#D4A843]">404</h1>
        <h2 className="mt-4 text-xl font-serif">Page introuvable</h2>
        <p className="mt-2 text-sm text-[#B8A78E]">
          La page que vous cherchez n'existe pas.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[#C4913A] px-6 py-2.5 text-sm font-medium text-[#1A0E08] transition hover:bg-[#A67A2E]"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#2C1810] px-4">
      <div className="max-w-md text-center text-[#F5F0E8]">
        <h1 className="text-xl font-serif">Une erreur est survenue</h1>
        <p className="mt-2 text-sm text-[#B8A78E]">
          Veuillez réessayer dans un instant.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-[#C4913A] px-6 py-2 text-sm font-medium text-[#1A0E08]"
          >Réessayer</button>
          <a href="/" className="rounded-full border border-[#F5F0E8]/30 px-6 py-2 text-sm">Accueil</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "La Maison Palmeira — Restaurant Africain & International à Lomé, Togo" },
      { name: "description", content: "La Maison Palmeira : cuisine africaine et internationale à Lomé, Togo. Plats traditionnels, grillades, ambiance tropicale. Réservez votre table." },
      { name: "theme-color", content: "#2C1810" },
      { property: "og:title", content: "La Maison Palmeira — Lomé, Togo" },
      { property: "og:description", content: "Saveurs d'Afrique & du Monde dans une ambiance tropicale chaleureuse." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Lato:wght@300;400;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
