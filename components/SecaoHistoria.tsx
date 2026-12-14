import { HISTORIA } from "@/lib/data";
import { Foto } from "./Foto";
import { Reveal } from "./Motion";
import { TextoFluido } from "./TextoFluido";

/** Breve introdução com a história do seu Tião, fundador do hotel. */
export function SecaoHistoria() {
  return (
    <section id="historia" className="scroll-mt-20 bg-marfim py-24 md:py-32" aria-labelledby="titulo-historia">
      <div className="mx-auto grid max-w-site items-stretch gap-12 px-5 md:grid-cols-[0.8fr_1fr] xl:grid-cols-[1fr_1.3fr] xl:gap-20 md:gap-16 md:px-8">
        <Reveal y={28} className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl md:h-full md:max-w-none">
          <Foto src={HISTORIA.foto} alt="Seu Tião, fundador do Pirarucu Park Hotel" className="aspect-[4/5] w-full md:aspect-auto md:h-full" />
        </Reveal>
        <div>
          <p className="text-[13px] font-medium tracking-[0.22em] text-dourado-escuro uppercase">Nossa história</p>
          <h2 id="titulo-historia" className="font-display mt-4 text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.05] text-verde">
            <TextoFluido texto={HISTORIA.titulo} />
          </h2>
          <p className="mt-3 text-[15px] text-salvia-escura">{HISTORIA.nome}</p>
          {HISTORIA.paragrafos.map((p, i) => (
            <p key={p} className={`${i ? "mt-4" : "mt-7"} max-w-3xl text-[17px] leading-relaxed text-verde/80`}>{p}</p>
          ))}
          <blockquote className="mt-9 border-l-2 border-dourado pl-5">
            <p className="font-display text-3xl text-verde italic md:text-4xl">“{HISTORIA.citacao}”</p>
            <footer className="mt-2 text-[14px] text-verde/65">Seu Tião, sobre a decisão de construir o hotel</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
