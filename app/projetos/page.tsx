import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Foto } from "@/components/Foto";
import { Reveal } from "@/components/Motion";
import { Padrao } from "@/components/Padrao";
import { TituloMarca } from "@/components/TituloMarca";
import { HOTEL, PROJETOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projetos futuros",
  description: `O que vem por aí no ${HOTEL.nome}: o novo restaurante, banheiros novos, a brinquedoteca e a praia privativa à beira do lago.`,
};

export default function Page() {
  return (
    <div className="bg-marfim">
      <div className="relative overflow-hidden bg-verde pt-36 pb-8 text-marfim md:pt-44">
        <Padrao cor="#c8b28a" opacidade={0.08} className="absolute inset-0" />
        <div className="relative mx-auto max-w-site px-5 md:px-8">
          <TituloMarca as="h1" texto="PROJETOS" letra={4} className="text-[clamp(2.6rem,7vw,5.4rem)] text-dourado" corTraco="#e9dfcb" />
          <p className="mt-8 max-w-3xl text-lg text-marfim/85">
            O {HOTEL.nome} está crescendo. Estes são os projetos a caminho, ainda em fase de maquete.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-site space-y-10 px-5 py-8 md:space-y-12 md:px-8 md:py-10">
        {PROJETOS.map((p, i) => (
          <article key={p.slug} id={p.slug} className="scroll-mt-28">
            <Reveal className={`grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Foto src={p.imagem} alt={p.alt} paleta={p.paleta} rotulo={p.nome} className="aspect-[2296/1623] rounded-2xl" />
              <div>
                <p className="text-[13px] font-medium tracking-[0.22em] text-dourado-escuro uppercase">Em breve</p>
                <h2 className="font-display mt-4 text-5xl text-balance text-verde md:text-6xl">{p.nome}</h2>
                <p className="mt-3 text-[17px] text-salvia-escura">{p.resumo}</p>
                <p className="mt-5 max-w-2xl leading-relaxed text-verde/80">{p.texto}</p>
                {p.credito && <p className="mt-4 text-[13px] text-verde/60">{p.credito}</p>}
              </div>
            </Reveal>
            {p.galeria.length > 0 && (
              <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ "--n": p.galeria.length } as CSSProperties}>
                {p.galeria.map((g, k) => (
                  <li key={g.src}>
                    <Reveal y={20} delay={k * 0.05}>
                      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${g.src}`} target="_blank" rel="noopener" className="group block overflow-hidden rounded-xl" aria-label={`${g.alt} (abrir em tamanho grande)`}>
                        <Foto src={g.src} alt={g.alt} className="aspect-[2296/1623] w-full transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.03]" />
                      </a>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
