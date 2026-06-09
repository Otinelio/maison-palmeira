import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, CheckCircle } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { reservationMessage, whatsappUrl } from "@/utils/whatsapp";

export const Route = createFileRoute("/_public/reserve")({
  head: () => ({
    meta: [
      { title: "Réserver une Table | La Maison Palmeira Lomé" },
      { name: "description", content: "Réservez votre table à La Maison Palmeira à Lomé, Togo — confirmation rapide via WhatsApp." },
    ],
  }),
  component: ReservePage,
});

const heures = ["11h00","12h00","13h00","14h00","19h00","20h00","21h00","22h00"];
const occasions = ["Aucune","Anniversaire","Romantique","Repas d'affaires","Famille","Autre"];

function ReservePage() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({
    nom: "", tel: "", date: "", heure: "19h00", nb: "2",
    occasion: "Aucune", notes: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.nom || !f.date) return;
    window.open(whatsappUrl(reservationMessage(f)), "_blank");
    setSent(true);
  };

  return (
    <PageTransition>
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#2C1810]/75" />
        <div className="relative text-center text-[#F5F0E8] py-20 px-4">
          <h1 className="font-serif text-5xl md:text-6xl">Réserver une Table</h1>
          <p className="mt-3 font-accent italic text-xl text-[#D4A843]">Une soirée mémorable vous attend</p>
        </div>
      </section>

      <section className="bg-[#FAF6EF] py-16">
        <div className="mx-auto max-w-3xl px-4">
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl bg-white p-10 text-center shadow-xl"
            >
              <CheckCircle className="mx-auto h-16 w-16 text-[#2D5A1B]" />
              <h2 className="mt-4 font-serif text-3xl text-[#2C1810]">Demande envoyée</h2>
              <p className="mt-2 text-[#7A6355]">Votre demande a été envoyée. Nous vous confirmons rapidement.</p>
              <button onClick={() => setSent(false)} className="mt-6 rounded-full bg-[#C4913A] px-6 py-2.5 font-semibold text-white">Nouvelle réservation</button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="rounded-3xl bg-white p-6 md:p-10 shadow-xl space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Nom complet *"><input required value={f.nom} onChange={e => setF({...f, nom: e.target.value})} className={inp} /></Field>
                <Field label="Téléphone"><input value={f.tel} onChange={e => setF({...f, tel: e.target.value})} className={inp} /></Field>
                <Field label="Date *"><input required type="date" value={f.date} onChange={e => setF({...f, date: e.target.value})} className={inp} /></Field>
                <Field label="Heure"><select value={f.heure} onChange={e => setF({...f, heure: e.target.value})} className={inp}>{heures.map(h => <option key={h}>{h}</option>)}</select></Field>
                <Field label="Nombre de personnes"><select value={f.nb} onChange={e => setF({...f, nb: e.target.value})} className={inp}>{Array.from({length:20},(_,i)=>i+1).map(n => <option key={n}>{n}</option>)}<option>20+</option></select></Field>
                <Field label="Occasion"><select value={f.occasion} onChange={e => setF({...f, occasion: e.target.value})} className={inp}>{occasions.map(o => <option key={o}>{o}</option>)}</select></Field>
              </div>
              <Field label="Notes / Demandes spéciales"><textarea rows={3} value={f.notes} onChange={e => setF({...f, notes: e.target.value})} className={inp} /></Field>
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-semibold text-white shadow-lg animate-pulse-glow">
                <MessageCircle className="h-5 w-5" /> Confirmer via WhatsApp
              </button>
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
}

const inp = "w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A] bg-white";
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-[#2C1810]">{label}</span>
      {children}
    </label>
  );
}
