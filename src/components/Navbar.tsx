import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, TreePalm } from "lucide-react";
import { useCart } from "@/stores/cartStore";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "Notre Histoire" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const cartCount = useCart(s => s.count());
  const openCart = useCart(s => s.open);
  const pathname = useRouterState({ select: s => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#2C1810]/95 backdrop-blur shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-[#F5F0E8]">
            <TreePalm className="h-7 w-7 text-[#D4A843] animate-float" />
            <span className="font-serif text-lg sm:text-xl tracking-wide">
              La Maison Palmeira
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map(l => {
              const isActive = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative px-3 py-2 text-sm font-medium transition ${isActive ? "text-[#D4A843]" : "text-[#F5F0E8]/85 hover:text-[#D4A843]"}`}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#C4913A]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={openCart}
              aria-label="Panier"
              className="relative rounded-full p-2 text-[#F5F0E8] hover:bg-white/10 transition"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C4913A] px-1 text-[10px] font-bold text-[#1A0E08]">
                  {cartCount}
                </span>
              )}
            </button>
            <Link
              to="/reserve"
              className="hidden sm:inline-flex items-center rounded-full bg-[#C4913A] px-5 py-2 text-sm font-semibold text-[#1A0E08] hover:bg-[#D4A843] active:scale-[0.97] transition"
            >
              Réserver une Table
            </Link>
            <button
              onClick={() => setOpen(o => !o)}
              className="rounded-full p-2 text-[#F5F0E8] hover:bg-white/10 lg:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-[#2C1810]/98 backdrop-blur"
            >
              <nav className="flex flex-col gap-1 px-4 py-4">
                {links.map(l => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-[#F5F0E8] hover:bg-white/5"
                    activeProps={{ className: "bg-[#C4913A]/15 text-[#D4A843]" }}
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  to="/reserve"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-full bg-[#C4913A] px-5 py-3 text-center text-sm font-semibold text-[#1A0E08]"
                >
                  Réserver une Table
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className="h-0" />
    </>
  );
}
