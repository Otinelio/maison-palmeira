import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, MessageCircle, Clock, Instagram, Facebook, Send } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { contactMessage, whatsappUrl } from "@/utils/whatsapp";

export const Route = createFileRoute("/_public/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Localisation | La Maison Palmeira" },
      { name: "description", content: "Adresse, téléphone et horaires de La Maison Palmeira à Lomé, Togo." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });

  const send = () => {
    if (!form.nom || !form.message) return;
    window.open(whatsappUrl(contactMessage({ nom: form.nom, message: form.message })), "_blank");
  };

  return (
    <PageTransition>
      <section className="relative flex h-[40vh] min-h-[280px] items-center justify-center overflow-hidden bg-[#2C1810]">
        <div className="text-center text-[#F5F0E8]">
          <h1 className="font-serif text-5xl md:text-6xl">Contact &amp; Localisation</h1>
          <p className="mt-2 font-accent italic text-[#D4A843]">Nous serons heureux de vous accueillir</p>
        </div>
      </section>

      <section className="bg-[#FAF6EF] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
          <div className="space-y-4">
            {[
              { Icon: MapPin, t: "Adresse", d: "Lomé, Togo" },
              { Icon: Phone, t: "Téléphone", d: "+228 71 07 69 69" },
              { Icon: Clock, t: "Horaires", d: "Lundi — Dimanche, 11h00 — 23h00" },
            ].map(c => (
              <div key={c.t} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <div className="rounded-full bg-[#C4913A]/15 p-3"><c.Icon className="h-5 w-5 text-[#C4913A]" /></div>
                <div>
                  <p className="font-serif text-lg text-[#2C1810]">{c.t}</p>
                  <p className="text-sm text-[#7A6355]">{c.d}</p>
                </div>
              </div>
            ))}
            <a href={whatsappUrl("Bonjour La Maison Palmeira,")} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white animate-pulse-glow"
            >
              <MessageCircle className="h-5 w-5" /> Écrire sur WhatsApp
            </a>
            <div className="flex items-center gap-3 pt-2">
              <a aria-label="Instagram" href="#" className="rounded-full bg-white p-3 shadow hover:bg-[#C4913A]/15"><Instagram className="h-5 w-5 text-[#2C1810]" /></a>
              <a aria-label="Facebook" href="#" className="rounded-full bg-white p-3 shadow hover:bg-[#C4913A]/15"><Facebook className="h-5 w-5 text-[#2C1810]" /></a>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-md">
            <h2 className="font-serif text-2xl text-[#2C1810]">Envoyez-nous un message</h2>
            <div className="mt-4 space-y-3">
              <input value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Nom complet" className="w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A]" />
              <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email (optionnel)" className="w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A]" />
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Votre message" rows={5} className="w-full rounded-xl border border-[#E6D8BF] px-4 py-3 outline-none focus:border-[#C4913A]" />
              <button onClick={send} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white">
                <Send className="h-4 w-4" /> Envoyer via WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-6xl px-4">
          <div className="overflow-hidden rounded-3xl border-2 border-[#C4913A] shadow-xl">
            <iframe
              title="Lomé, Togo"
              src="https://www.google.com/maps?q=Lom%C3%A9%2C+Togo&output=embed"
              width="100%" height="380" loading="lazy" style={{ border: 0 }}
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
