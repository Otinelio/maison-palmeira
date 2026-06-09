import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Leaf, Users } from "lucide-react";
import PageTransition from "@/components/PageTransition";

export const Route = createFileRoute("/_public/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire | La Maison Palmeira" },
      { name: "description", content: "Née d'une passion pour les saveurs africaines et internationales — découvrez l'histoire de La Maison Palmeira à Lomé." },
    ],
  }),
  component: AboutPage,
});

const blocks = [
  {
    title: "Les Origines",
    text: "La Maison Palmeira est née d'une vision simple : offrir aux gourmets une parenthèse de chaleur et d'authenticité au coeur de Lomé. Sous l'ombre des palmiers, notre maison célèbre depuis plus de dix ans la richesse culinaire de l'Afrique de l'Ouest.",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "La Cuisine",
    text: "Notre chef marie les recettes ancestrales togolaises aux influences internationales — un dialogue subtil entre tradition et modernité. Chaque ingrédient est sélectionné chaque matin sur les marchés locaux pour garantir fraîcheur et saveur.",
    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "L'Ambiance",
    text: "Sous les palmiers de Lomé, chaque repas devient une célébration. Lumières tamisées, bois chaud, accueil chaleureux — vous êtes chez nous, et chez nous, on prend le temps.",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80",
  },
];

function AboutPage() {
  return (
    <PageTransition>
      <section className="relative flex h-[55vh] min-h-[380px] items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#2C1810]/70" />
        <div className="relative text-center text-[#F5F0E8] px-4">
          <h1 className="font-serif text-5xl md:text-7xl">Notre Histoire</h1>
          <p className="mt-3 font-accent italic text-xl text-[#D4A843]">Née d'une passion pour les saveurs africaines et internationales</p>
        </div>
      </section>

      <section className="bg-[#FAF6EF] py-20">
        <div className="mx-auto max-w-6xl space-y-20 px-4">
          {blocks.map((b, i) => (
            <motion.div key={b.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className={`grid gap-10 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>img]:order-2" : ""}`}
            >
              <img src={b.img} alt={b.title} loading="lazy" className="h-[420px] w-full rounded-3xl object-cover shadow-xl sepia-[.1]" />
              <div>
                <span className="block h-0.5 w-16 bg-[#C4913A]" />
                <h2 className="mt-4 font-serif text-4xl text-[#2C1810]">{b.title}</h2>
                <p className="mt-4 text-[#1A0E08]/85 leading-relaxed">{b.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {[
            { Icon: Heart, t: "Authenticité", d: "Des recettes fidèles aux traditions togolaises." },
            { Icon: Leaf, t: "Fraîcheur", d: "Produits du marché, sélectionnés chaque jour." },
            { Icon: Users, t: "Hospitalité", d: "Un accueil chaleureux comme à la maison." },
          ].map(v => (
            <motion.div key={v.t}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="rounded-3xl bg-[#FAF6EF] p-8 text-center"
            >
              <v.Icon className="mx-auto h-9 w-9 text-[#C4913A]" />
              <h3 className="mt-4 font-serif text-2xl text-[#2C1810]">{v.t}</h3>
              <p className="mt-2 text-sm text-[#7A6355]">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
