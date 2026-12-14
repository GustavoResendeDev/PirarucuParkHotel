import { RESTAURANTE } from "@/lib/data";
import { waLink } from "@/lib/reserva";
import { Foto } from "./Foto";
import { Reveal } from "./Motion";
import { CabecalhoSecao } from "./Secao";
import { IconeWhatsApp } from "./WhatsAppFlutuante";

/** Restaurante: funciona à parte do hotel. Algumas fotos, o cardápio e o contato dele. */
export function SecaoRestaurante() {
  return (
    <section id="restaurante" className="scroll-mt-20 bg-azul py-8 text-marfim md:py-10" aria-label="Restaurante">
      <div className="mx-auto max-w-site px-5 md:px-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/marca/logo-recanto-pirarucu.webp`}
          alt="Recanto do Pirarucu"
          width={281}
          height={269}
          loading="lazy"
          className="mx-auto mb-4 h-auto w-40 md:w-48"
        />
        <CabecalhoSecao
          titulo="Restaurante"
          texto={`O ${RESTAURANTE.nome} funciona ao lado do hotel, com atendimento próprio, de ${RESTAURANTE.funcionamento.toLowerCase()}. Aberto a hóspedes e visitantes.`}
          claro
        />
        <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {RESTAURANTE.fotos.map((f, i) => (
            <li key={f.src}>
              <Reveal delay={i * 0.07} y={28} className="overflow-hidden rounded-xl">
                <Foto src={f.src} alt={f.alt} className="aspect-square w-full" />
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href={RESTAURANTE.cardapio} target="_blank" rel="noopener" className="pressionavel inline-flex h-12 items-center rounded-md bg-dourado px-7 text-[12px] font-medium tracking-[0.16em] text-azul-noite uppercase hover:bg-dourado-claro">
            Ver o cardápio
          </a>
          {RESTAURANTE.whatsapp && (
            <a
              href={waLink("Olá! Vi o restaurante no site do Pirarucu Park Hotel e gostaria de uma informação.", RESTAURANTE.whatsapp)}
              target="_blank"
              rel="noopener"
              className="pressionavel inline-flex h-12 items-center gap-2 rounded-md border border-marfim/45 px-7 text-[12px] font-medium tracking-[0.16em] text-marfim uppercase hover:border-dourado hover:text-dourado-claro"
            >
              <IconeWhatsApp className="size-4" /> Falar com o restaurante
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
