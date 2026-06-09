import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { T as TreePalm, f as Delete } from "../_libs/lucide-react.mjs";
function PinEntry({
  expected,
  title,
  onSuccess
}) {
  const [pin, setPin] = reactExports.useState("");
  const [err, setErr] = reactExports.useState(false);
  const boxRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (pin.length === 4) {
      if (pin === expected) onSuccess();
      else {
        setErr(true);
        setTimeout(() => {
          setErr(false);
          setPin("");
        }, 500);
      }
    }
  }, [pin, expected, onSuccess]);
  const press = (d) => setPin((p) => p.length < 4 ? p + d : p);
  const back = () => setPin((p) => p.slice(0, -1));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-[#2C1810] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ref: boxRef,
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      className: `w-full max-w-xs rounded-3xl bg-[#3D2418] p-8 text-center shadow-2xl ${err ? "animate-shake" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TreePalm, { className: "mx-auto h-10 w-10 text-[#D4A843]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-serif text-2xl text-[#F5F0E8]", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[#B8A78E]", children: "Entrez le code PIN" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex justify-center gap-3", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-3 w-3 rounded-full transition ${i < pin.length ? "bg-[#C4913A]" : "bg-white/20"}` }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid grid-cols-3 gap-3", children: [
          ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => press(d), className: "h-14 rounded-2xl bg-white/5 font-serif text-xl text-[#F5F0E8] hover:bg-[#C4913A]/20 active:scale-95", children: d }, d)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => press("0"), className: "h-14 rounded-2xl bg-white/5 font-serif text-xl text-[#F5F0E8] hover:bg-[#C4913A]/20 active:scale-95", children: "0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: back, className: "flex h-14 items-center justify-center rounded-2xl bg-white/5 text-[#F5F0E8] hover:bg-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Delete, { className: "h-5 w-5" }) })
        ] })
      ]
    }
  ) });
}
export {
  PinEntry as P
};
