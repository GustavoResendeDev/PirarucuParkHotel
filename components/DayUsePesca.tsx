"use client";
import { useEffect, useState } from "react";
import { PESCA } from "@/lib/data";
import { addDias, brl, mensagemPesqueiro, proximaSexta, toISO, waLink } from "@/lib/reserva";
import { IconeWhatsApp } from "./WhatsAppFlutuante";

/** Day use de pesca no Recanto do Pirarucu, para quem não está hospedado: pescadores e varas alugadas. */
export function DayUsePesca() {
  const [data, setData] = useState(() => toISO(addDias(proximaSexta(), 1)));
  const [pessoas, setPessoas] = useState(2);
  const [varas, setVaras] = useState(0);
  const [hoje, setHoje] = useState("");
  useEffect(() => setHoje(toISO(new Date())), []);

  const total = pessoas * PESCA.dayUse.preco + varas * PESCA.aluguelVara;
  const botao = "pressionavel grid size-11 cursor-pointer place-items-center rounded-md border border-marfim/25 text-lg hover:bg-marfim/10 disabled:cursor-not-allowed disabled:opacity-30";
  const caixa = "mt-2 flex h-[62px] items-center justify-between rounded-2xl border border-marfim/20 px-3";
  const mudarPessoas = (n: number) => {
    setPessoas(n);
    setVaras((v) => Math.min(v, n));
  };

  return (
    <div className="rounded-2xl border border-dourado/25 bg-azul-noite/50 p-7 md:p-9">
      <div className="grid gap-5 sm:grid-cols-3">
        <label className="block">
          <span className="text-[15px] text-dourado-claro">Data</span>
          <input
            type="date"
            value={data}
            min={hoje}
            onChange={(e) => setData(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-marfim/20 bg-transparent px-5 py-4 text-lg text-marfim outline-none [color-scheme:dark] focus:border-dourado focus-visible:ring-2 focus-visible:ring-dourado"
          />
        </label>
        <div>
          <span className="text-[15px] text-dourado-claro">Pescadores</span>
          <div className={caixa}>
            <button type="button" aria-label="Diminuir pescadores" disabled={pessoas <= 1} onClick={() => mudarPessoas(pessoas - 1)} className={botao}>−</button>
            <span aria-live="polite" className="text-lg tabular-nums">{pessoas}</span>
            <button type="button" aria-label="Aumentar pescadores" disabled={pessoas >= 30} onClick={() => mudarPessoas(pessoas + 1)} className={botao}>+</button>
          </div>
        </div>
        <div>
          <span className="text-[15px] text-dourado-claro">Varas para alugar</span>
          <div className={caixa}>
            <button type="button" aria-label="Diminuir varas" disabled={varas <= 0} onClick={() => setVaras(varas - 1)} className={botao}>−</button>
            <span aria-live="polite" className="text-lg tabular-nums">{varas}</span>
            <button type="button" aria-label="Aumentar varas" disabled={varas >= pessoas} onClick={() => setVaras(varas + 1)} className={botao}>+</button>
          </div>
        </div>
      </div>
      <ul className="mt-7 space-y-1 border-t border-marfim/15 pt-5 text-[15px] text-marfim/75">
        <li className="flex justify-between gap-4">
          <span>Day use: {pessoas} × {brl(PESCA.dayUse.preco)}</span>
          <span className="text-marfim">{brl(pessoas * PESCA.dayUse.preco)}</span>
        </li>
        {varas > 0 && (
          <li className="flex justify-between gap-4">
            <span>Aluguel de vara: {varas} × {brl(PESCA.aluguelVara)}</span>
            <span className="text-marfim">{brl(varas * PESCA.aluguelVara)}</span>
          </li>
        )}
      </ul>
      <div className="mt-4 flex items-end justify-between">
        <span className="text-[15px] text-marfim/75">Total estimado</span>
        <span className="font-display text-4xl text-dourado-claro">{brl(total)}</span>
      </div>
      <a
        href={waLink(mensagemPesqueiro(data, pessoas, varas))}
        target="_blank"
        rel="noopener"
        className="pressionavel mt-7 flex min-h-14 items-center justify-center gap-2 rounded-md bg-[#1f7a46] px-4 py-3 text-center text-[15px] font-medium text-white hover:bg-[#1a6b3d]"
      >
        <IconeWhatsApp className="size-5 shrink-0" /> Consultar day use de pesca
      </a>
      <p className="mt-3 text-center text-[13px] text-marfim/60">Iscas à venda no local, pagas à parte.</p>
    </div>
  );
}
