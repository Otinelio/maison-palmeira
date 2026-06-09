import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { MenuItem } from "@/data/menuData";
import { useCart } from "@/stores/cartStore";
import { formatPrice } from "@/utils/whatsapp";

export default function MenuCard({ item }: { item: MenuItem }) {
  const add = useCart(s => s.add);
  const open = useCart(s => s.open);
  const unavailable = item.available === false;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.03 }}
      className={`group overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-[0_15px_40px_-12px_rgba(196,145,58,0.45)] ${unavailable ? "opacity-50" : ""}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F0E6D6]">
        <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute left-3 top-3 flex gap-2">
          {item.popular && <span className="rounded-full bg-[#C4913A] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Populaire</span>}
          {item.isNew && <span className="rounded-full bg-[#2D5A1B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Nouveau</span>}
          {unavailable && <span className="rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase text-white">Épuisé</span>}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-serif text-lg text-[#2C1810] leading-snug">{item.name}</h3>
        {item.description && <p className="mt-1 text-sm text-[#7A6355] line-clamp-2">{item.description}</p>}
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-serif text-lg font-semibold text-[#C4913A]">{formatPrice(item.price)}</span>
          <button
            disabled={unavailable}
            onClick={() => { add({ id: item.id, name: item.name, price: item.price, image: item.image }); open(); }}
            className="inline-flex items-center gap-1 rounded-full bg-[#2C1810] px-3 py-1.5 text-xs font-semibold text-[#F5F0E8] hover:bg-[#C4913A] hover:text-[#1A0E08] active:scale-95 transition disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" /> Ajouter
          </button>
        </div>
      </div>
    </motion.article>
  );
}
