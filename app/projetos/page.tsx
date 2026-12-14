import type { Metadata } from "next";
import { Foto } from "@/components/Foto";
import { Reveal } from "@/components/Motion";
import { Padrao } from "@/components/Padrao";
import { TituloMarca } from "@/components/TituloMarca";
import { HOTEL, PROJETOS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projetos futuros",
  description: `O que vem por aí no ${HOTEL.nome}: a reforma do restaurante e a praia privativa à beira do lago.`,
};

export default function Page() {
  return (
    <div className="bg-marfim">
      <div className="relative overflow-hidden bg-verde pt-36 pb-20 text-marfim md:pt-44">
        <Padrao cor="#c8b28a" opacidade={0.08} className="absolute inset-0" />
        <div className="relative mx-auto max-w-site px-5 md:px-8">
          <TituloMarca as="h1" texto="PROJETOS" letra={4} className="text-[clamp(2.6rem,7vw,5.4rem)] text-dourado" corTraco="#e9dfcb" />
          <p className="mt-8 max-w-xl text-lg text-marfim/85">
            O {HOTEL.nome} está crescendo. Estes são os projetos a caminho, ainda em fase de maquete.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-site space-y-24 px-5 py-20 md:space-y-32 md:px-8 md:py-28">
        {PROJETOS.map((p, i) => (
          <Reveal key={p.slug}>
            <article id={p.slug} className={`grid scroll-mt-28 items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Foto src={p.imagem} alt={`${p.nome}: imagem da maquete do projeto`} paleta={p.paleta} rotulo={p.nome} className="aspect-[16/10] rounded-2xl" />
              <div>
                <p className="text-[13px] font-medium tracking-[0.22em] text-dourado-escuro uppercase">Em breve</p>
                <h2 className="font-display mt-4 text-5xl text-balance text-verde md:text-6xl">{p.nome}</h2>
                <p className="mt-3 text-[17px] text-salvia-escura">{p.resumo}</p>
                <p className="mt-5 max-w-lg leading-relaxed text-verde/80">{p.texto}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
