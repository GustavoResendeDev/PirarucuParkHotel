import Link from "next/link";
import { PROJETOS } from "@/lib/data";
import { Foto } from "./Foto";
import { Reveal } from "./Motion";
import { CabecalhoSecao } from "./Secao";

/** Chamada na home para a página de projetos futuros. */
export function SecaoProjetos() {
  return (
    <section className="bg-verde py-24 text-marfim md:py-32" aria-label="Projetos futuros">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <CabecalhoSecao titulo="Vem coisa nova por aí" texto="O hotel está crescendo. Conheça os projetos que estão a caminho." claro />
        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-7">
          {PROJETOS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1} y={32}>
              <Link href={`/projetos#${p.slug}`} className="group block overflow-hidden rounded-xl bg-verde-noite">
                <Foto src={p.imagem} alt={`${p.nome}: imagem do projeto`} paleta={p.paleta} rotulo={p.nome} className="aspect-[16/10] w-full xl:aspect-[2/1] transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.02]" />
                <div className="flex items-end justify-between gap-4 px-7 py-7">
                  <div>
                    <h3 className="font-display text-3xl">{p.nome}</h3>
                    <p className="mt-1.5 text-[15px] text-marfim/75">{p.resumo}</p>
                  </div>
                  <span aria-hidden className="text-xl text-dourado transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
