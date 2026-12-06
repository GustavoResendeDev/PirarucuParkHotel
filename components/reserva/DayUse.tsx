"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DAY_USE, HOTEL, type OpcaoDayUse } from "@/lib/data";
import { addDias, brl, mensagemDayUse, proximaSexta, toISO, waLink } from "@/lib/reserva";
import { IconeCafe, IconePiscina } from "../Icones";
import { IconeWhatsApp } from "../WhatsAppFlutuante";

const ICONE = { piscinas: IconePiscina, cafe: IconeCafe };

/** Orçamento de day use (piscinas e café da manhã) para quem não está hospedado. */
export function DayUse() {
  const [data, setData] = useState(() => toISO(addDias(proximaSexta(), 1)));
  const [pessoas, setPessoas] = useState(2);
  const [opcoes, setOpcoes] = useState<OpcaoDayUse[]>(["piscinas"]);
  const [hoje, setHoje] = useState("");
  useEffect(() => {
    setHoje(toISO(new Date()));
    // vindo de um cartão da página inicial (/reservar?dayuse=cafe#day-use), já marca a opção
    const pedida = new URLSearchParams(location.search).get("dayuse");
    const opcao = DAY_USE.opcoes.find((o) => o.id === pedida);
    if (opcao) setOpcoes([opcao.id]);
  }, []);
  const alternar = (id: OpcaoDayUse) =>
    setOpcoes((atual) => (atual.includes(id) ? (atual.length > 1 ? atual.filter((o) => o !== id) : atual) : [...atual, id]));
  const porPessoa = DAY_USE.opcoes.filter((o) => opcoes.includes(o.id)).reduce((t, o) => t + o.preco, 0);

  const botao = "pressionavel grid size-11 cursor-pointer place-items-center rounded-md border border-marfim/25 text-lg hover:bg-marfim/10 disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <section id="day-use" className="scroll-mt-28 bg-verde text-marfim">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="flex gap-3 text-dourado">
            <IconePiscina className="size-11" />
            <IconeCafe className="size-11" />
          </div>
          <h2 className="font-display mt-6 text-4xl md:text-5xl">Day use</h2>
          <p className="mt-4 max-w-md text-marfim/75">
            Não vai se hospedar? Passe o dia nas piscinas ou venha para o café da manhã, das {HOTEL.cafe}. Cada opção sai por {brl(DAY_USE.opcoes[0].preco)} por pessoa, e dá para combinar as duas. O restaurante abre de {HOTEL.restaurante.toLowerCase()}. Para pescar, veja o{" "}
            <Link href="/pesca#day-use-pesca" className="text-dourado-claro underline decoration-dourado underline-offset-4">day use do pesqueiro Recanto do Pirarucu</Link>.
          </p>
        </div>
        <div className="rounded-2xl border border-dourado/25 bg-verde-noite/40 p-7 md:p-9">
          <fieldset>
            <legend className="text-[15px] text-dourado-claro">O que você quer incluir</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {DAY_USE.opcoes.map((o) => {
                const Icone = ICONE[o.id];
                const marcada = opcoes.includes(o.id);
                return (
                  <label
                    key={o.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-dourado ${marcada ? "border-dourado bg-dourado/10" : "border-marfim/20 hover:border-marfim/40"}`}
                  >
                    <input type="checkbox" checked={marcada} onChange={() => alternar(o.id)} className="sr-only" />
                    <Icone className={`size-7 shrink-0 ${marcada ? "text-dourado" : "text-marfim/50"}`} />
                    <span className="flex-1">
                      <span className="block text-[16px]">{o.nome}</span>
                      <span className="block text-[13px] text-marfim/70">{brl(o.preco)} por pessoa</span>
                    </span>
                    <span aria-hidden className={`grid size-5 place-items-center rounded-full border text-[11px] ${marcada ? "border-dourado bg-dourado text-verde-noite" : "border-marfim/40"}`}>{marcada ? "✓" : ""}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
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
              <span className="text-[15px] text-dourado-claro">Pessoas</span>
              <div className="mt-2 flex h-[62px] items-center justify-between rounded-2xl border border-marfim/20 px-3">
                <button type="button" aria-label="Diminuir pessoas" disabled={pessoas <= 1} onClick={() => setPessoas(pessoas - 1)} className={botao}>−</button>
                <span aria-live="polite" className="text-lg tabular-nums">{pessoas}</span>
                <button type="button" aria-label="Aumentar pessoas" disabled={pessoas >= 30} onClick={() => setPessoas(pessoas + 1)} className={botao}>+</button>
              </div>
            </div>
          </div>
          <div className="mt-7 flex items-end justify-between border-t border-marfim/15 pt-5">
            <span className="text-[15px] text-marfim/70">{pessoas} × {brl(porPessoa)}</span>
            <span className="font-display text-4xl text-dourado-claro">{brl(pessoas * porPessoa)}</span>
          </div>
          <a
            href={waLink(mensagemDayUse(data, pessoas, opcoes))}
            target="_blank"
            rel="noopener"
            className="pressionavel mt-7 flex h-14 items-center justify-center gap-2 rounded-md bg-[#1f7a46] text-[15px] font-medium text-white hover:bg-[#1a6b3d]"
          >
            <IconeWhatsApp className="size-5" /> Consultar day use pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
