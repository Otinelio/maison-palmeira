import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { TreePalm, Delete } from "lucide-react";

export default function PinEntry({
  expected, title, onSuccess,
}: { expected: string; title: string; onSuccess: () => void }) {
  const [pin, setPin] = useState("");
  const [err, setErr] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === expected) onSuccess();
      else {
        setErr(true);
        setTimeout(() => { setErr(false); setPin(""); }, 500);
      }
    }
  }, [pin, expected, onSuccess]);

  const press = (d: string) => setPin(p => (p.length < 4 ? p + d : p));
  const back = () => setPin(p => p.slice(0, -1));

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#2C1810] px-4">
      <motion.div
        ref={boxRef}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className={`w-full max-w-xs rounded-3xl bg-[#3D2418] p-8 text-center shadow-2xl ${err ? "animate-shake" : ""}`}
      >
        <TreePalm className="mx-auto h-10 w-10 text-[#D4A843]" />
        <h1 className="mt-3 font-serif text-2xl text-[#F5F0E8]">{title}</h1>
        <p className="mt-1 text-sm text-[#B8A78E]">Entrez le code PIN</p>

        <div className="mt-6 flex justify-center gap-3">
          {[0,1,2,3].map(i => (
            <div key={i} className={`h-3 w-3 rounded-full transition ${i < pin.length ? "bg-[#C4913A]" : "bg-white/20"}`} />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {["1","2","3","4","5","6","7","8","9"].map(d => (
            <button key={d} onClick={() => press(d)} className="h-14 rounded-2xl bg-white/5 font-serif text-xl text-[#F5F0E8] hover:bg-[#C4913A]/20 active:scale-95">{d}</button>
          ))}
          <span />
          <button onClick={() => press("0")} className="h-14 rounded-2xl bg-white/5 font-serif text-xl text-[#F5F0E8] hover:bg-[#C4913A]/20 active:scale-95">0</button>
          <button onClick={back} className="flex h-14 items-center justify-center rounded-2xl bg-white/5 text-[#F5F0E8] hover:bg-white/10"><Delete className="h-5 w-5" /></button>
        </div>
      </motion.div>
    </div>
  );
}
