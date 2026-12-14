"use client";
import { useState, type FormEvent } from "react";
import { HOTEL } from "@/lib/data";
import { waLink } from "@/lib/reserva";
import { IconeWhatsApp } from "./WhatsAppFlutuante";

const ASSUNTOS = ["Hospedagem", "Day use (piscinas e café)", "Eventos e grupos", "Outro assunto"];

/**
 * Formulário de contato. O site é estático: ao enviar, abre a conversa do hotel
 * no WhatsApp com a mensagem montada, e a equipe responde por lá.
 */
export function FormularioContato() {
  const [nome, setNome] = useState("");
  const [assunto, setAssunto] = useState(ASSUNTOS[0]);
  const [periodo, setPeriodo] = useState("");
  const [mensagem, setMensagem] = useState("");

  function enviar(e: FormEvent) {
    e.preventDefault();
    const texto = [
      `Olá! Sou ${nome.trim()} e entrei em contato pelo site do ${HOTEL.nome}.`,
      "",
      `Assunto: ${assunto}`,
      periodo.trim() ? `Período de interesse: ${periodo.trim()}` : "",
      mensagem.trim() ? `\n${mensagem.trim()}` : "",
    ]
      .filter((l, i) => l || i === 1)
      .join("\n");
    window.open(waLink(texto), "_blank", "noopener");
  }

  const campo = "mt-2 w-full rounded-lg border border-verde/20 bg-marfim px-4 py-3 text-verde outline-none placeholder:text-verde/40 focus:border-verde focus-visible:ring-2 focus-visible:ring-dourado";
  const rotulo = "text-[14px] text-verde/80";

  return (
    <form onSubmit={enviar} className="rounded-2xl bg-creme/60 p-7 md:p-9">
      <h3 className="font-display text-3xl text-verde">Fale com a gente</h3>
      <p className="mt-2 text-[15px] text-verde/75">Conte o que precisa. A mensagem segue pelo WhatsApp e a nossa equipe responde por lá.</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className={rotulo}>Seu nome</span>
          <input required value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" className={campo} />
        </label>
        <label className="block">
          <span className={rotulo}>Assunto</span>
          <select value={assunto} onChange={(e) => setAssunto(e.target.value)} className={`${campo} cursor-pointer`}>
            {ASSUNTOS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label className="block">
          <span className={rotulo}>Período (opcional)</span>
          <input value={periodo} onChange={(e) => setPeriodo(e.target.value)} placeholder="Ex.: 20 a 22 de janeiro" className={campo} />
        </label>
        <label className="block sm:col-span-2">
          <span className={rotulo}>Mensagem</span>
          <textarea value={mensagem} onChange={(e) => setMensagem(e.target.value)} rows={4} placeholder="Quantas pessoas, tipo de quarto, dúvidas..." className={`${campo} resize-y`} />
        </label>
      </div>
      <button type="submit" className="pressionavel mt-7 flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1f7a46] px-4 py-3.5 text-[15px] font-medium text-white hover:bg-[#1a6b3d]">
        <IconeWhatsApp className="size-5 shrink-0" /> Enviar pelo WhatsApp
      </button>
      <p className="mt-3 text-center text-[13px] text-verde/65">
        Ou ligue/escreva para {HOTEL.whatsappExibicao} · <a href={`mailto:${HOTEL.email}`} className="underline underline-offset-4 hover:text-verde">{HOTEL.email}</a>
      </p>
    </form>
  );
}
