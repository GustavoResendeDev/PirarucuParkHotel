"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { FAQ } from "@/lib/data";

/** Perguntas em duas colunas (ou uma, com `umaColuna`; sempre uma no celular); uma aberta por vez. */
export function Faq({ umaColuna = false }: { umaColuna?: boolean }) {
  const [aberto, setAberto] = useState<number | null>(0);
  const metade = umaColuna ? FAQ.length : Math.ceil(FAQ.length / 2);
  const colunas = umaColuna ? [FAQ] : [FAQ.slice(0, metade), FAQ.slice(metade)];
  return (
    <div className={`grid items-start ${umaColuna ? "" : "md:grid-cols-2 md:gap-x-12 lg:gap-x-16"}`}>
      {colunas.map((lista, c) => (
        <div key={c} className={`divide-y divide-verde/10 border-b border-verde/10 ${c === 0 ? "border-t" : "md:border-t"}`}>
          {lista.map((f, k) => {
            const i = c * metade + k;
            const a = aberto === i;
            return (
              <div key={f.p}>
                <button
                  type="button"
                  aria-expanded={a}
                  onClick={() => setAberto(a ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl text-verde md:text-2xl">{f.p}</span>
                  <motion.span aria-hidden animate={{ rotate: a ? 45 : 0 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="grid size-11 shrink-0 place-items-center rounded-full border border-verde/20 text-xl text-verde">
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {a && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 leading-relaxed text-verde/75">{f.r}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
