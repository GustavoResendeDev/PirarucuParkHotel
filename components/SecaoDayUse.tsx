import Link from "next/link";
import { CAFE, DAY_USE, HOTEL } from "@/lib/data";
import { brl, waLink } from "@/lib/reserva";
import { IconeWhatsApp } from "./WhatsAppFlutuante";
import { Foto } from "./Foto";
import { IconeCafe, IconePesca, IconePiscina } from "./Icones";
import { Reveal } from "./Motion";
import { Padrao } from "./Padrao";
import { CabecalhoSecao } from "./Secao";

const ICONE = { piscinas: IconePiscina, cafe: IconeCafe };
const DETALHE = { piscinas: "Piscinas aquecidas", cafe: `Das ${CAFE.horario}` };
const mensagem = (o: string) => `Olá! Quero fazer um day use (${o}) no ${HOTEL.nome}. Pode me passar a disponibilidade?`;
const FOTO: Record<"piscinas" | "cafe", { src: string; alt: string; posicao?: string }> = {
  piscinas: { src: "/fotos/piscina-deck.webp", alt: "Piscina aquecida de borda reta ao lado do deck de madeira, com o lago e os quiosques ao fundo", posicao: "50% 54%" },
  cafe: { src: "/fotos/cafe-000.webp", alt: "Pães de coco, sucos e café no buffet da manhã" },
};

/** Day use para quem não está hospedado: piscinas e café da manhã, cada um por pessoa. */
export function SecaoDayUse() {
  const combo = DAY_USE.opcoes.reduce((s, o) => s + o.preco, 0);
  return (
    <section id="day-use" className="scroll-mt-20 bg-areia-clara py-24 md:py-32" aria-label="Day use">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <CabecalhoSecao titulo="Day use: venha passar o dia" texto="Não vai se hospedar? Aproveite as piscinas, o café da manhã ou os dois, pagando só pelo que usar." />

        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-7">
          {DAY_USE.opcoes.map((o, i) => {
            const Icone = ICONE[o.id];
            return (
              <Reveal key={o.id} delay={i * 0.1} y={32}>
                <a
                  href={waLink(mensagem(o.nome.toLowerCase()))}
                  target="_blank"
                  rel="noopener"
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-verde text-marfim shadow-[0_14px_40px_-22px_rgba(27,34,29,.45)] transition-shadow duration-500 hover:shadow-[0_22px_50px_-20px_rgba(27,34,29,.5)]"
                >
                  <Foto src={FOTO[o.id].src} alt={FOTO[o.id].alt} posicao={FOTO[o.id].posicao} className="aspect-[16/9] w-full xl:aspect-[21/9] transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.02]" />
                  <div className="relative flex flex-1 flex-col px-7 pt-8 pb-8 md:px-9">
                  <Padrao className="pointer-events-none absolute inset-0" opacidade={0.09} />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="grid size-16 place-items-center rounded-full border border-dourado/40 bg-marfim text-verde transition-colors duration-300 group-hover:bg-verde-escuro group-hover:text-dourado">
                      <Icone className="size-8" />
                    </span>
                    <span className="rounded-full border border-dourado/30 px-3 py-1 text-[12px] tracking-[0.08em] text-dourado-claro">{DETALHE[o.id]}</span>
                  </div>
                  <h3 className="font-display relative mt-7 text-3xl">{o.nome}</h3>
                  <p className="relative mt-2 mb-8 max-w-sm text-[15px] leading-relaxed text-marfim/75">{o.texto}</p>
                  <div className="relative mt-auto flex items-end justify-between border-t border-marfim/15 pt-5">
                    <p className="text-[12px] tracking-[0.14em] text-marfim/75 uppercase">
                      <span className="font-display text-4xl tracking-normal text-dourado-claro normal-case">{brl(o.preco)}</span> / pessoa
                    </p>
                    <span aria-hidden className="text-xl text-dourado transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </div>
                  <span className="sr-only">, consultar day use de {o.nome.toLowerCase()} pelo WhatsApp</span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal y={16} delay={0.15}>
          <div className="mt-12 flex flex-col items-center gap-5 text-center">
            <p className="text-verde/80">
              Os dois juntos saem por <span className="font-display text-2xl text-verde">{brl(combo)}</span> por pessoa.
            </p>
            <Link href="/pesca#contato-pesqueiro" className="group inline-flex items-center gap-3 rounded-full bg-azul py-2 pr-5 pl-2 text-[14px] text-marfim transition-colors hover:bg-azul-claro">
              <span className="grid size-8 place-items-center rounded-full bg-azul-noite text-dourado"><IconePesca className="size-5" /></span>
              Quer pescar? Fale com o pesqueiro Recanto do Pirarucu
              <span aria-hidden className="text-dourado transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <a href={waLink(mensagem("piscinas e café da manhã"))} target="_blank" rel="noopener" className="pressionavel inline-flex h-11 items-center gap-2 rounded-md border border-verde/40 px-7 text-[12px] font-medium tracking-[0.16em] text-verde uppercase hover:border-verde hover:bg-verde hover:text-marfim">
              <IconeWhatsApp className="size-4" /> Consultar day use
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
