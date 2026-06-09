import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import MenuCard from "@/components/MenuCard";
import { CATEGORIES, type MenuCategory } from "@/data/menuData";
import { useMenu } from "@/stores/menuStore";

export const Route = createFileRoute("/_public/menu")({
  head: () => ({
    meta: [
      { title: "Notre Menu — Plats Africains & Internationaux | La Maison Palmeira" },
      { name: "description", content: "Découvrez nos spécialités africaines et internationales : grillades, poissons, plats traditionnels togolais." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const items = useMenu(s => s.items);
  const [cat, setCat] = useState<MenuCategory | "all">("all");
  const filtered = useMemo(() => cat === "all" ? items : items.filter(i => i.category === cat), [items, cat]);

  return (
    <PageTransition>
      <section className="relative flex h-[55vh] min-h-[400px] items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#2C1810]/70" />
        <div className="relative text-center text-[#F5F0E8]">
          <h1 className="font-serif text-5xl md:text-7xl">Notre Menu</h1>
          <p className="mt-3 font-accent italic text-xl text-[#D4A843]">Cuisine Africaine &amp; Internationale — Fait Maison avec Passion</p>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-b border-[#E6D8BF] bg-[#FAF6EF]/95 backdrop-blur">
        <div className="mx-auto max-w-6xl overflow-x-auto px-4">
          <div className="flex gap-1 py-3">
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setCat(c.id as any)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${cat === c.id ? "text-[#C4913A]" : "text-[#2C1810]/70 hover:text-[#2C1810]"}`}
              >
                {cat === c.id && <motion.span layoutId="catpill" className="absolute inset-0 rounded-full bg-[#C4913A]/15" />}
                <span className="relative">{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-[#FAF6EF] py-12">
        <div className="mx-auto max-w-6xl px-4">
          <AnimatePresence mode="wait">
            <motion.div key={cat}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map(item => <MenuCard key={item.id} item={item} />)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  );
}
