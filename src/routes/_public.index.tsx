import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ChevronDown, Leaf, Clock, MapPin, Star, MessageCircle, TreePalm,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { MENU } from "@/data/menuData";
import { formatPrice, reservationMessage, whatsappUrl } from "@/utils/whatsapp";
import { useCart } from "@/stores/cartStore";

export const Route = createFileRoute("/_public/")({
  head: () => ({
    meta: [
      { title: "La Maison Palmeira — Restaurant Africain & International à Lomé, Togo" },
      { name: "description", content: "Saveurs d'Afrique et du monde dans une ambiance tropicale chaleureuse au coeur de Lomé." },
    ],
  }),
  component: HomePage,
});

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="font-serif text-4xl md:text-5xl text-[#D4A843]"
    >
      {to}{suffix}
    </motion.span>
  );
}

function HomePage() {
  const featured = MENU.filter(m => ["a1","g4","g1"].includes(m.id));
  const add = useCart(s => s.add);
  const openCart = useCart(s => s.open);
  const [form, setForm] = useState({ nom: "", date: "", heure: "19h00", nb: "2" });

  const sendReservation = () => {
    if (!form.nom || !form.date) return;
    window.open(whatsappUrl(reservationMessage(form)), "_blank");
  };

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80"
          alt="Terrasse tropicale à l'heure dorée"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810]/40 via-[#2C1810]/55 to-[#2C1810]/90" />
        <motion.div
          className="relative z-10 px-6 text-center text-[#F5F0E8]"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        >
          <TreePalm className="mx-auto h-14 w-14 text-[#D4A843] animate-float" />
          <h1 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">La Maison Palmeira</h1>
          <p className="mt-3 font-accent italic text-xl md:text-2xl text-[#D4A843]">
            Cuisine Africaine &amp; Internationale — Lomé, Togo
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/menu" className="rounded-full bg-[#C4913A] px-8 py-3 font-semibold text-white shadow-lg shadow-[#C4913A]/30 hover:bg-[#A67A2E] active:scale-95 transition">
              Voir le Menu
            </Link>
            <Link to="/reserve" className="rounded-full border-2 border-white px-8 py-3 font-semibold text-white hover:bg-white hover:text-[#2C1810] active:scale-95 transition">
              Réserver une Table
            </Link>
          </div>
        </motion.div>
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F5F0E8]/80"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown className="h-7 w-7" />
        </motion.div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-[#FAF6EF] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 md:grid-cols-4">
          {[
            { Icon: Leaf, label: "Cuisine Africaine & Internationale" },
            { Icon: Clock, label: "Ouvert 7j/7 — 11h à 23h" },
            { Icon: MapPin, label: "Lomé, Togo" },
            { Icon: Star, label: "Expérience Authentique" },
          ].map(({ Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-white p-6 text-center shadow-sm"
            >
              <Icon className="mx-auto h-8 w-8 text-[#C4913A]" />
              <p className="mt-3 font-serif text-sm text-[#2C1810]">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-[#FAF6EF] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <p className="font-accent italic text-[#C4913A]">Nos Incontournables</p>
            <h2 className="mt-1 font-serif text-4xl text-[#2C1810]">Nos Spécialités du Moment</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map(d => (
              <motion.div key={d.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-[0_15px_40px_-12px_rgba(196,145,58,0.5)]"
              >
                <img src={d.image} alt={d.name} loading="lazy" className="aspect-video w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-serif text-xl text-[#2C1810]">{d.name}</h3>
                  <p className="mt-1 text-sm text-[#7A6355]">{d.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-serif text-xl font-semibold text-[#C4913A]">{formatPrice(d.price)}</span>
                    <button
                      onClick={() => { add({ id: d.id, name: d.name, price: d.price, image: d.image }); openCart(); }}
                      className="rounded-full bg-[#2C1810] px-4 py-2 text-xs font-semibold text-[#F5F0E8] hover:bg-[#C4913A] hover:text-[#1A0E08] transition"
                    >Commander</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/menu" className="inline-block rounded-full border-2 border-[#C4913A] px-8 py-3 font-semibold text-[#C4913A] hover:bg-[#C4913A] hover:text-white transition">
              Voir le Menu Complet
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center">
          <motion.img
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1100&q=80"
            alt="Intérieur chaleureux du restaurant"
            className="rounded-3xl object-cover shadow-xl aspect-[4/5] md:aspect-auto md:h-[500px] w-full"
          />
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="font-accent italic text-[#C4913A]">Notre Histoire</p>
            <h2 className="mt-1 font-serif text-4xl text-[#2C1810]">Une Maison, Une Passion</h2>
            <p className="mt-5 text-[#1A0E08]/85 leading-relaxed">
              Depuis plus de dix ans, La Maison Palmeira accueille ses convives dans un écrin de
              palmiers et de saveurs. Notre chef marie les recettes ancestrales togolaises aux
              influences internationales, pour des plats où chaque bouchée raconte une histoire.
            </p>
            <Link to="/about" className="mt-6 inline-block rounded-full border-2 border-[#C4913A] px-6 py-2.5 font-semibold text-[#C4913A] hover:bg-[#C4913A] hover:text-white transition">
              Découvrir Notre Histoire
            </Link>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E6D8BF] pt-8">
              {[
                { n: 500, s: "+", label: "Plats Servis / Jour" },
                { n: 10, s: "+", label: "Ans d'Expérience" },
                { n: 100, s: "%", label: "Ingrédients Frais" },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <Counter to={s.n} suffix={s.s} />
                  <p className="mt-1 text-xs text-[#7A6355] uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="relative overflow-hidden bg-[#2C1810] py-20 text-[#F5F0E8]">
        <TreePalm className="absolute -left-10 top-10 h-72 w-72 text-[#D4A843]/5" />
        <TreePalm className="absolute -right-10 bottom-10 h-72 w-72 text-[#D4A843]/5 rotate-180" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-serif text-4xl">Réservez Votre Table</h2>
          <p className="mt-2 font-accent italic text-lg text-[#D4A843]">
            Pour un dîner en amoureux, un repas d'affaires ou une célébration en famille
          </p>
          <div className="mt-8 grid gap-3 md:grid-cols-4">
            <input value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Votre nom" className="rounded-full bg-white/10 px-5 py-3 placeholder-white/50 outline-none focus:bg-white/20" />
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="rounded-full bg-white/10 px-5 py-3 outline-none focus:bg-white/20" />
            <select value={form.heure} onChange={e => setForm({ ...form, heure: e.target.value })} className="rounded-full bg-white/10 px-5 py-3 outline-none focus:bg-white/20">
              {["12h00","13h00","19h00","20h00","21h00","22h00"].map(h => <option key={h} className="bg-[#2C1810]">{h}</option>)}
            </select>
            <select value={form.nb} onChange={e => setForm({ ...form, nb: e.target.value })} className="rounded-full bg-white/10 px-5 py-3 outline-none focus:bg-white/20">
              {Array.from({length:10},(_,i)=>i+1).map(n => <option key={n} className="bg-[#2C1810]">{n} {n===1?"personne":"personnes"}</option>)}
            </select>
          </div>
          <button onClick={sendReservation}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 font-semibold text-white shadow-lg animate-pulse-glow"
          >
            <MessageCircle className="h-5 w-5" /> Envoyer via WhatsApp
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#FAF6EF] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-serif text-4xl text-[#2C1810]">Ce que Disent Nos Clients</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { n: "Aïcha M.", t: "Une cuisine authentique, un service impeccable. Le poulet braisé est divin." },
              { n: "Thomas B.", t: "L'ambiance sous les palmiers est magique. À refaire absolument." },
              { n: "Sandra K.", t: "Mon restaurant préféré à Lomé. Tout y est délicieux." },
            ].map(t => (
              <motion.blockquote key={t.n}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex gap-1 text-[#D4A843]">
                  {Array.from({length:5}).map((_,i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-3 italic text-[#2C1810]">"{t.t}"</p>
                <p className="mt-3 font-serif text-sm text-[#7A6355]">— {t.n}</p>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
