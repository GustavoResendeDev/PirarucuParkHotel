import { CARDAPIO_URL, HOTEL, PRATOS } from "@/lib/data";
import { Foto } from "./Foto";
import { Reveal } from "./Motion";
import { CabecalhoSecao } from "./Secao";

/** Vitrine de pratos do restaurante: fotos no mesmo formato, nome e uma linha sobre cada um. */
export function SecaoCulinaria() {
  return (
    <section id="culinaria" className="scroll-mt-20 bg-verde-noite py-24 text-marfim md:py-32" aria-label="Culinária">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <CabecalhoSecao
          titulo="Culinária: pratos fartos, preço justo"
          texto={`Peixes, petiscos para dividir e pratos para matar a fome depois de um dia no lago. Restaurante aberto de ${HOTEL.restaurante.toLowerCase()}.`}
          claro
        />
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
          {PRATOS.map((p, i) => (
            <li key={p.nome}>
              <Reveal delay={(i % 4) * 0.07} y={28} className="group">
                <div className="overflow-hidden rounded-xl">
                  <Foto src={p.foto} alt={p.alt} className="aspect-square w-full transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.04]" />
                </div>
                <h3 className="font-display mt-5 text-2xl text-dourado-claro md:text-[1.7rem]">{p.nome}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-marfim/70 md:text-[15px]">{p.texto}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <a href={CARDAPIO_URL} target="_blank" rel="noopener" className="pressionavel inline-flex h-11 items-center rounded-md border border-marfim/45 px-7 text-[12px] font-medium tracking-[0.16em] text-marfim uppercase hover:border-dourado hover:bg-dourado hover:text-verde-noite">
            Ver cardápio completo
          </a>
        </div>
      </div>
    </section>
  );
}
