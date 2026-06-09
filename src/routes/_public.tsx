import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const Route = createFileRoute("/_public")({
  component: PublicLayout,
});

function PublicLayout() {
  const path = useRouterState({ select: s => s.location.pathname });
  return (
    <div className="min-h-screen bg-[#FAF6EF]">
      <Navbar />
      <AnimatePresence mode="wait">
        <main key={path}>
          <Outlet />
        </main>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
    </div>
  );
}
