import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Faq } from "@/components/Faq";
import { BotoesRota } from "@/components/BotoesRota";
import { Foto } from "@/components/Foto";
import { Parallax, Reveal } from "@/components/Motion";
import { CabecalhoSecao } from "@/components/Secao";
import { GaleriaRolo } from "@/components/GaleriaRolo";
import { TextoFluido } from "@/components/TextoFluido";
import { VideoDrone } from "@/components/VideoDrone";
import { SecaoDayUse } from "@/components/SecaoDayUse";
import { SecaoCafe } from "@/components/SecaoCafe";
import { SecaoRestaurante } from "@/components/SecaoRestaurante";
import { SecaoHistoria } from "@/components/SecaoHistoria";
import { SecaoProjetos } from "@/components/SecaoProjetos";
import { FormularioContato } from "@/components/FormularioContato";
import { IconeBanheira, IconeCafe, IconeCama, IconeLago, IconePesca, IconePiscina, IconeSemBebida } from "@/components/Icones";
import { ACOMODACOES, ESTRUTURA_HOTEL, HOTEL, REGRAS, ROTAS } from "@/lib/data";
import { aPartirDe, brl } from "@/lib/reserva";

const DIFERENCIAIS = [
  { Icone: IconeLago, nome: "À beira do lago", texto: "Natureza e pôr do sol a poucos passos do quarto" },
  { Icone: IconeCama, nome: "Acomodações confortáveis", texto: "Quartos e flats amplos, silenciosos e modernos" },
  { Icone: IconeCafe, nome: "Café artesanal", texto: "Feito na cozinha do hotel, incluso na diária" },
  { Icone: IconePiscina, nome: "Piscinas aquecidas", texto: "Abertas 24 horas para os hóspedes" },
  { Icone: IconePesca, nome: "Pesca 24 horas", texto: "No pesqueiro ao lado, com cabanas na margem" },
];

const RESUMO: Record<string, string> = {
  executivo: "Silencioso e confortável, para até quatro pessoas com cama extra.",
  deluxe: "Sala e quarto separados, com mais espaço para a família.",
  "deluxe-banheira": "Nosso flat mais completo, com banheira para relaxar.",
};

const EXPERIENCIAS = [
  { Icone: IconePesca, src: "/fotos/pesca-margem.webp", alt: "Pescador na margem do lago entre palmeiras, com a vara envergada", nome: "Pesca esportiva", texto: "No pesqueiro Recanto do Pirarucu, ao lado do hotel: 24 horas para hóspedes.", href: "/pesca", pesqueiro: true },
  { Icone: IconeBanheira, src: "/fotos/deluxe-banheira-003.webp", alt: "Banheira com vista para o lago ao entardecer", nome: "Banheira com vista", texto: "Relaxe com o lago na janela no flat com banheira.", href: "/acomodacoes/deluxe-banheira" },
  { Icone: IconeLago, src: "/fotos/executivo-triplo-por-do-sol.webp", alt: "Quarto Executivo com o pôr do sol entrando pela porta da varanda", nome: "Pôr do sol no quarto", texto: "Janelas amplas voltadas para o fim de tarde goiano.", href: "/acomodacoes/executivo" },
  { Icone: IconeCafe, src: "/fotos/cafe-001.webp", alt: "Mesa do café da manhã com melancia, mamão, melão e pães", nome: "Café da manhã", texto: "Artesanal, feito na nossa cozinha e incluso em toda diária.", href: "/#cafe" },
];


export default function Home() {
  return (
    <>
      <Hero />

      {/* Diferenciais */}
      <section className="bg-verde text-marfim" aria-labelledby="diferenciais">
        <h2 id="diferenciais" className="sr-only">O que o hotel oferece</h2>
        <ul className="mx-auto grid max-w-site grid-cols-2 px-3 py-10 sm:grid-cols-3 md:px-8 md:py-14 lg:grid-cols-5">
          {DIFERENCIAIS.map(({ Icone, nome, texto }, i) => (
            <li
              key={nome}
              className={`flex flex-col items-center px-3 py-5 text-center lg:border-l lg:border-dourado/20 lg:first:border-l-0 ${i === DIFERENCIAIS.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
            >
              <Reveal y={16} delay={i * 0.06} className="flex flex-col items-center">
                <Icone className="size-11 text-dourado" />
                <h3 className="mt-4 text-[12px] font-medium tracking-[0.16em] text-marfim uppercase">{nome}</h3>
                <p className="mt-2 max-w-[13rem] text-[14px] leading-snug text-marfim/75">{texto}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* História do seu Tião */}
      <SecaoHistoria />

      {/* Acomodações */}
      <section className="bg-marfim py-24 md:py-32">
        <div className="mx-auto max-w-site px-5 md:px-8">
          <CabecalhoSecao titulo="Quartos e flats pensados para você" />
          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-7">
            {ACOMODACOES.map((ac, i) => (
              <Reveal key={ac.slug} delay={i * 0.1} y={36}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-verde shadow-[0_14px_40px_-22px_rgba(27,34,29,.45)] transition-shadow duration-500 hover:shadow-[0_22px_50px_-20px_rgba(27,34,29,.5)]">
                  <Link href={`/acomodacoes/${ac.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                    <Parallax distancia={22} className="aspect-[4/3]">
                      <Foto src={ac.fotos[0]} alt="" paleta={ac.paleta} className="size-full transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.03]" />
                    </Parallax>
                  </Link>
                  <div className="flex flex-1 flex-col items-center px-6 pt-7 pb-8 text-center">
                    <h3 className="font-display text-2xl text-marfim">{ac.nome}</h3>
                    <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-marfim/75">{RESUMO[ac.slug] ?? ac.subtitulo}</p>
                    <p className="mt-5 text-[12px] tracking-[0.14em] text-marfim/75 uppercase">
                      A partir de <span className="font-display text-2xl tracking-normal text-dourado-claro normal-case">{brl(aPartirDe(ac))}</span> / diária
                    </p>
                    <Link href={`/acomodacoes/${ac.slug}`} className="pressionavel mt-6 inline-flex h-11 items-center rounded-md bg-dourado px-7 text-[12px] font-medium tracking-[0.16em] text-verde-noite uppercase hover:bg-dourado-claro">
                      Ver detalhes<span className="sr-only"> de {ac.nome}</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/acomodacoes" className="pressionavel inline-flex h-11 items-center rounded-md border border-verde/40 px-7 text-[12px] font-medium tracking-[0.16em] text-verde uppercase hover:border-verde hover:bg-verde hover:text-marfim">
              Comparar todas as acomodações
            </Link>
          </div>
        </div>
      </section>

      {/* Café da manhã em destaque */}
      <SecaoCafe />

      {/* Vídeo de drone */}
      <VideoDrone />

      {/* Experiências */}
      <section id="experiencias" className="relative scroll-mt-20 overflow-hidden bg-salvia-escura py-24 md:py-32">
        <div className="mx-auto max-w-site px-5 md:px-8">
          <CabecalhoSecao titulo="Experiências para viver aqui" claro />
          <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCIAS.map(({ Icone, src, alt, nome, texto, href, pesqueiro }, i) => (
              <Reveal key={nome} delay={i * 0.08} y={32}>
                <Link href={href} className="group block text-center">
                  <div className="relative">
                    <Parallax distancia={26} className="aspect-[4/3] rounded-xl sm:aspect-[5/4]">
                      <Foto src={src} alt={alt} className="size-full transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.03]" />
                    </Parallax>
                    <span
                      className={`absolute bottom-0 left-1/2 grid size-16 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border border-dourado/40 shadow-[0_8px_24px_-8px_rgba(27,34,29,.4)] transition-colors duration-300 ${
                        pesqueiro ? "bg-azul text-dourado group-hover:bg-azul-noite" : "bg-marfim text-verde group-hover:bg-verde group-hover:text-dourado"
                      }`}
                    >
                      <Icone className="size-8" />
                    </span>
                  </div>
                  <h3 className="mt-12 text-[13px] font-medium tracking-[0.16em] text-marfim uppercase">{nome}</h3>
                  <p className="mx-auto mt-2 max-w-[16rem] text-[15px] leading-relaxed text-marfim/85">{texto}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/pesca" className="pressionavel inline-flex h-11 items-center rounded-md border border-marfim/45 px-7 text-[12px] font-medium tracking-[0.16em] text-marfim uppercase hover:border-dourado hover:bg-dourado hover:text-verde-noite">
              Como funciona a pesca
            </Link>
          </div>
        </div>
      </section>

      {/* Restaurante: funciona à parte, com cardápio e contato próprios */}
      <SecaoRestaurante />

      {/* Day use: piscinas e café da manhã para quem não está hospedado */}
      <SecaoDayUse />

      {/* Projetos futuros */}
      <SecaoProjetos />

      {/* Galeria em rolo de filme */}
      <GaleriaRolo />

      {/* Como chegar: endereço, rotas e mapa */}
      <section id="localizacao" className="scroll-mt-20 bg-marfim py-24 md:py-32" aria-labelledby="titulo-localizacao">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
          <div className="flex flex-col">
            <h2 id="titulo-localizacao" className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1] text-verde"><TextoFluido texto="Como chegar" /></h2>
            <address className="mt-6 text-[clamp(1.15rem,1.6vw,1.35rem)] leading-snug text-verde not-italic">
              {HOTEL.endereco}
              <br />
              {HOTEL.cidade}, {HOTEL.uf === "GO" ? "Goiás" : HOTEL.uf}
            </address>
            <p className="mt-2 text-[15px] text-verde/75">A {HOTEL.distancia}, com estacionamento no hotel.</p>

            <BotoesRota className="mt-8" />

            <dl className="mt-10 grid grid-cols-2 border-t border-verde/15 text-verde">
              <div className="border-r border-verde/15 py-5 pr-4">
                <dt className="text-[13px] text-verde/70">Check-in</dt>
                <dd className="font-display mt-1 text-xl sm:text-2xl">a partir das {HOTEL.checkin}</dd>
              </div>
              <div className="py-5 pl-5">
                <dt className="text-[13px] text-verde/70">Check-out</dt>
                <dd className="font-display mt-1 text-xl sm:text-2xl">até as {HOTEL.checkout}</dd>
              </div>
            </dl>

            <div className="mt-8 flex items-start gap-4 border-l-2 border-dourado pt-1 pl-4 text-[14px] leading-relaxed text-verde/80">
              <IconeSemBebida className="size-7 shrink-0 text-dourado-escuro" />
              <p>Não é permitida a entrada de bebidas externas. Para trazer algo específico, como champanhe ou vinho, consulte a gerência antes.</p>
            </div>
          </div>

          <div className="relative w-full overflow-hidden rounded-xl border border-verde/10 bg-creme max-lg:aspect-[4/3] lg:min-h-[560px]">
            <iframe
              title={`Mapa com a localização do ${HOTEL.nome}`}
              src={ROTAS.mapaEmbed}
              className="absolute inset-0 size-full grayscale-[.5] sepia-[.2]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Informações: estrutura, regras, dúvidas e formulário de contato */}
      <section id="contato" className="scroll-mt-20 bg-marfim pb-24 md:pb-32" aria-labelledby="titulo-informacoes">
        <div className="mx-auto max-w-site border-t border-verde/15 px-5 pt-16 md:px-8 lg:pt-20">
          <h2 id="titulo-informacoes" className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1] text-verde"><TextoFluido texto="Informações do hotel" /></h2>
          <p className="mt-4 max-w-md text-verde/75">A estrutura, as regras da casa e as dúvidas mais comuns. Ficou alguma pergunta? Fale com a gente.</p>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-verde/10 bg-verde/10 sm:grid-cols-2 lg:grid-cols-3">
            {ESTRUTURA_HOTEL.map((e) => (
              <li key={e.nome} className="bg-marfim p-7">
                <h3 className="font-display text-2xl text-verde">{e.nome}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-verde/75">{e.texto}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <h3 className="font-display text-3xl text-verde">Regras da casa</h3>
              <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-verde/80">
                {REGRAS.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-dourado-escuro" />
                    {r}
                  </li>
                ))}
              </ul>
              <h3 className="font-display mt-14 mb-2 text-3xl text-verde">Dúvidas frequentes</h3>
              <Faq umaColuna />
            </div>
            {/* seu Tião, apoiado no topo do formulário, apontando para ele */}
            <div className="relative pt-48 sm:pt-56">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/fotos/seu-tiao-apontando.webp`}
                alt="Seu Tião sorrindo e apontando para o formulário de contato"
                width={399}
                height={720}
                loading="lazy"
                decoding="async"
                className="absolute top-0 right-6 h-48 w-auto sm:right-10 sm:h-56"
              />
              <FormularioContato />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
