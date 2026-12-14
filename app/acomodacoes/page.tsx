import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Reveal } from "@/components/Motion";
import { Padrao } from "@/components/Padrao";
import { TituloMarca } from "@/components/TituloMarca";
import { TabelaPrecos } from "@/components/TabelaPrecos";
import { ACOMODACOES } from "@/lib/data";
import { mensagemAcomodacao, waLink } from "@/lib/reserva";

export const metadata: Metadata = {
  title: "Acomodações",
  description: "Executivo, Deluxe Flat e Deluxe Flat com Banheira: fotos, o que está incluso e os valores das diárias do Pirarucu Park Hotel.",
};

export default function Page() {
  return (
    <div className="bg-marfim">
      <div className="relative overflow-hidden bg-verde pt-36 pb-8 text-marfim md:pt-44">
        <Padrao cor="#c8b28a" opacidade={0.08} className="absolute inset-0" />
        <div className="relative mx-auto max-w-site px-5 md:px-8">
        <TituloMarca as="h1" texto="ACOMODAÇÕES" letra={6} className="text-[clamp(2.6rem,7vw,5.4rem)] text-dourado" corTraco="#e9dfcb" />
        <p className="mt-8 max-w-3xl text-lg text-marfim/85">Todos os quartos têm vista para o lago, e as diárias incluem café da manhã, piscinas aquecidas abertas 24 horas e estacionamento. O hotel tem elevador até os quartos e banheiros acessíveis a cadeirantes e idosos. Para reservar, fale com a nossa equipe pelo WhatsApp.</p>
        </div>
      </div>
      <div className="mx-auto max-w-site px-5 pb-10 md:px-8">

        <div className="pt-8 space-y-10 md:space-y-12">
          {ACOMODACOES.map((ac, i) => (
            <Reveal key={ac.slug}>
              <article className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-8 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Link href={`/acomodacoes/${ac.slug}`} className="group block overflow-hidden rounded-2xl" aria-label={`Ver fotos e detalhes do ${ac.nome}`}>
                  <Foto src={ac.fotos[0]} alt={`${ac.nome}: ${ac.subtitulo.toLowerCase()}`} paleta={ac.paleta} rotulo={ac.nome} className="aspect-[4/3] transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.04]" />
                </Link>
                <div>
                  <h2 className="font-display text-5xl text-balance text-verde md:text-6xl">{ac.nome}</h2>
                  <p className="mt-3 text-[17px] text-salvia-escura">{ac.subtitulo}</p>
                  <p className="mt-5 max-w-xl leading-relaxed text-verde/80">{ac.descricao}</p>
                  <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
                    {ac.destaques.map((c) => (
                      <li key={c} className="rounded-full bg-verde px-3 py-1.5 text-sm text-marfim">{c}</li>
                    ))}
                  </ul>
                  <div className="mt-8 max-w-md">
                    <TabelaPrecos ac={ac} />
                    <p className="mt-2 text-sm text-verde/80">Valores por diária.</p>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <a href={waLink(mensagemAcomodacao(ac.nome))} target="_blank" rel="noopener" className="pressionavel inline-flex h-12 items-center rounded-md bg-verde px-7 text-[13px] font-medium tracking-[0.14em] uppercase text-marfim hover:bg-verde-claro">
                      Consultar disponibilidade
                    </a>
                    <Link href={`/acomodacoes/${ac.slug}`} className="inline-flex min-h-11 items-center text-[15px] text-verde underline decoration-dourado underline-offset-8 hover:decoration-2">
                      Ver todas as fotos
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
