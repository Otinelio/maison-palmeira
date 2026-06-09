import { Link } from "@tanstack/react-router";
import { TreePalm, MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2C1810] text-[#F5F0E8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <TreePalm className="h-7 w-7 text-[#D4A843]" />
            <span className="font-serif text-xl">La Maison Palmeira</span>
          </div>
          <p className="mt-3 font-accent italic text-[#D4A843]">
            Saveurs d'Afrique &amp; du Monde — Lomé, Togo
          </p>
        </div>

        <div>
          <h4 className="font-serif text-lg text-[#D4A843]">Navigation</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#F5F0E8]/85">
            {[
              { to: "/", label: "Accueil" },
              { to: "/menu", label: "Menu" },
              { to: "/gallery", label: "Galerie" },
              { to: "/reserve", label: "Réserver" },
              { to: "/contact", label: "Contact" },
            ].map(l => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-[#D4A843] transition">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-[#D4A843]">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-[#F5F0E8]/85">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-[#C4913A]" /> Lomé, Togo</li>
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-[#C4913A]" /> +228 71 07 69 69</li>
            <li className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 text-[#C4913A]" /> Lun — Dim, 11h00 — 23h00</li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <a aria-label="Instagram" href="#" className="rounded-full border border-white/15 p-2 hover:bg-white/10"><Instagram className="h-4 w-4" /></a>
            <a aria-label="Facebook" href="#" className="rounded-full border border-white/15 p-2 hover:bg-white/10"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-[#F5F0E8]/60">
        © 2025 La Maison Palmeira. Tous droits réservés.
      </div>
    </footer>
  );
}
