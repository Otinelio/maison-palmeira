import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/stores/cartStore";
import { formatPrice, orderMessage, whatsappUrl } from "@/utils/whatsapp";

export default function CartDrawer({ table }: { table?: string }) {
  const { isOpen, close, items, inc, dec, remove, total, clear } = useCart();
  const grand = total();

  const sendWhatsApp = () => {
    const msg = orderMessage({
      items: items.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
      total: grand,
      table,
    });
    window.open(whatsappUrl(msg), "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/60"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-[#FAF6EF] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E6D8BF] px-5 py-4">
              <h3 className="font-serif text-xl text-[#2C1810]">Votre Panier</h3>
              <button onClick={close} className="rounded-full p-2 hover:bg-black/5"><X className="h-5 w-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <p className="mt-10 text-center text-sm text-[#7A6355]">Votre panier est vide.</p>
              ) : (
                <ul className="space-y-3">
                  {items.map(i => (
                    <li key={i.id} className="flex gap-3 rounded-xl bg-white p-3 shadow-sm">
                      {i.image && (
                        <img src={i.image} alt={i.name} loading="lazy" className="h-16 w-16 rounded-lg object-cover" />
                      )}
                      <div className="flex-1">
                        <div className="flex justify-between gap-2">
                          <p className="font-serif text-[#2C1810] leading-tight">{i.name}</p>
                          <button onClick={() => remove(i.id)} className="text-[#7A6355] hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-[#C4913A]">{formatPrice(i.price)}</p>
                        <div className="mt-1 flex items-center gap-2">
                          <button onClick={() => dec(i.id)} className="rounded-full bg-[#F0E6D6] p-1 hover:bg-[#E6D8BF]"><Minus className="h-3 w-3" /></button>
                          <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
                          <button onClick={() => inc(i.id)} className="rounded-full bg-[#C4913A] p-1 text-white hover:bg-[#A67A2E]"><Plus className="h-3 w-3" /></button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E6D8BF] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-serif text-lg text-[#2C1810]">Total</span>
                  <span className="font-serif text-xl font-semibold text-[#C4913A]">{formatPrice(grand)}</span>
                </div>
                <button
                  onClick={sendWhatsApp}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white shadow-md transition active:scale-[0.98] animate-pulse-glow"
                >
                  <MessageCircle className="h-5 w-5" /> Commander via WhatsApp
                </button>
                <button onClick={clear} className="mt-2 w-full text-xs text-[#7A6355] hover:underline">Vider le panier</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
