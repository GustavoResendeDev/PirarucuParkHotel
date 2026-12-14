import { CAFE } from "@/lib/data";
import { Foto } from "./Foto";
import { IconeCafe } from "./Icones";
import { Reveal } from "./Motion";
import { TextoFluido } from "./TextoFluido";

/** Café da manhã em destaque: artesanal, feito na cozinha do hotel e incluso na diária. */
export function SecaoCafe() {
  return (
    <section id="cafe" className="scroll-mt-20 bg-areia-clara py-24 md:py-32" aria-labelledby="titulo-cafe">
      <div className="mx-auto max-w-site px-5 md:px-8">
        {/* texto em cima: título à esquerda, texto e itens à direita */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <IconeCafe className="size-12 text-dourado-escuro" />
            <p className="mt-6 text-[13px] font-medium tracking-[0.22em] text-dourado-escuro uppercase">Incluso em toda diária · {CAFE.horario}</p>
            <h2 id="titulo-cafe" className="font-display mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05] text-verde">
              <TextoFluido texto="Café da manhã feito em casa" />
            </h2>
          </div>
          <div className="lg:pt-[4.5rem]">
            <p className="max-w-3xl text-[17px] leading-relaxed text-verde/80">
              No Pirarucu Park Hotel, grande parte do que chega à sua mesa é produzido aqui mesmo, com dedicação e aquele gostinho de comida feita em casa. Nosso leite vem direto das nossas vacas, nosso queijo é artesanal, e cada receita é preparada com muito carinho pela nossa equipe.
            </p>
            <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-verde/80">
              Aqui, valorizamos o que é simples, natural e verdadeiro, porque acreditamos que uma boa experiência começa logo na primeira refeição do dia!
            </p>
            <ul className="mt-8 grid max-w-3xl gap-x-8 gap-y-3 sm:grid-cols-2">
              {CAFE.itens.map((x) => (
                <li key={x} className="flex items-start gap-3 border-t border-verde/15 pt-3 text-verde">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-dourado-escuro" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* fotos verticais lado a lado: 6 no computador, 3 no tablet, 2 no celular */}
        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-6">
          {CAFE.fotos.map((f, i) => (
            <li key={f.src}>
              <Reveal y={28} delay={0.06 * i} className="overflow-hidden rounded-2xl">
                <Foto src={f.src} alt={f.alt} className="aspect-[3/4] w-full" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
