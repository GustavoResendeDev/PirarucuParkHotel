import type { Metadata } from "next";
import Link from "next/link";
import { Foto } from "@/components/Foto";
import { PadraoOndas } from "@/components/Padrao";
import { Reveal } from "@/components/Motion";
import { TextoFluido } from "@/components/TextoFluido";
import { IconeAcessibilidade, IconeInstagram, IconeIsca, IconeLago, IconePesca, IconePessoa, IconeRelogio, IconeSuporteVara, VarasCruzadas } from "@/components/Icones";
import { IconeWhatsApp } from "@/components/WhatsAppFlutuante";
import { HOTEL, PESCA, REGRAS_PESCA } from "@/lib/data";
import { waLink } from "@/lib/reserva";

export const metadata: Metadata = {
  title: "Pesca esportiva · Recanto do Pirarucu",
  description: `${PESCA.nome}, ao lado do ${HOTEL.nome}: pesque e solte 24 horas para hóspedes e day use para visitantes, das ${PESCA.dayUseHorario}. Aluguel de vara, iscas e cabanas na beira do lago.`,
};

const COMO = [
  { Icone: IconePessoa, titulo: "Hóspedes, 24 horas", texto: "Pesque de madrugada, ao amanhecer ou depois do jantar." },
  { Icone: IconeRelogio, titulo: `Day use, das ${PESCA.dayUseHorario}`, texto: "Para quem não está hospedado e quer passar o dia pescando." },
  { Icone: IconePesca, titulo: "Aluguel de vara", texto: "Não precisa trazer nada de casa: o pesqueiro aluga vara, por dia." },
  { Icone: IconeLago, titulo: "Pesque e solte", texto: "Todo peixe volta para o lago. Para soltar o pirarucu, chame a equipe no quiosque da pesca." },
];

const ESTRUTURA = [
  { Icone: IconePesca, nome: PESCA.estrutura[0], texto: "Vara para alugar por dia, direto no pesqueiro." },
  { Icone: IconeIsca, nome: PESCA.estrutura[1], texto: "Compre na hora, sem precisar trazer." },
  { Icone: IconeSuporteVara, nome: PESCA.estrutura[2], texto: "Deixe tudo posicionado enquanto aproveita o dia." },
];

const PEIXES = [
  { nome: "Tambaqui", texto: "Redondo, pesado e teimoso: quando encosta, parece que a vara vai junto.", foto: "/fotos/peixe-tambaqui.webp", alt: "Pescador segurando um tambaqui enorme na beira do lago" },
  { nome: "Pirarucu", texto: "O gigante de escamas vermelhas que dá nome à casa.", foto: "/fotos/peixe-pirarucu.webp", alt: "Pescador ao lado de um pirarucu enorme deitado na grama, à beira do lago" },
  { nome: "Pirarara", texto: "O bagre de rabo vermelho, força pura na linha.", foto: "/fotos/peixe-pirarara.webp", alt: "Pescador sorrindo com uma pirarara de rabo vermelho nos braços, à noite" },
];

const CABANA = [
  { titulo: "Sombra o dia todo", texto: "Telhado de telha colonial para pescar sem sol na cabeça, e abrigo se a chuva chegar." },
  { titulo: "Banco e bancadas", texto: "Banco para sentar entre um arremesso e outro, e duas bancadas laterais para isca, alicate e lanche." },
  { titulo: "Torneira na cabana", texto: "Água à mão para lavar as mãos e as iscas sem sair do lugar." },
  { titulo: "De frente para a água", texto: "Cada cabana fica na beira do lago, com espaço para as varas e os suportes logo à frente." },
];

export default function Page() {
  return (
    <div className="bg-azul text-marfim">
      {/* Abertura */}
      <section className="relative overflow-hidden pt-28 pb-8 md:pt-32 md:pb-10">
        <div className="absolute inset-0 opacity-30"><Foto src="/fotos/pesca-margem.webp" alt="" className="size-full" prioridade /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-azul/70 via-azul/85 to-azul" />
        <PadraoOndas className="absolute inset-0" opacidade={0.5} />
        <div className="relative mx-auto grid max-w-site items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[13px] font-medium tracking-[0.22em] text-dourado uppercase">Clube de Pesca</p>
            <h1 className="mt-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/marca/logo-recanto-pirarucu.webp`}
                alt="Recanto do Pirarucu"
                width={281}
                height={269}
                className="h-auto w-56 md:w-[281px]"
              />
            </h1>
            <p className="font-display mt-6 max-w-2xl text-2xl leading-snug md:text-3xl">
              O pesqueiro ao lado do hotel. Hóspedes pescam a qualquer hora, e quem vem só passar o dia pesca no day use, das {PESCA.dayUseHorario}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#contato-pesqueiro" className="pressionavel inline-flex h-14 items-center rounded-md bg-dourado px-8 text-[13px] font-medium tracking-[0.14em] text-azul-noite uppercase hover:bg-dourado-claro">
                Falar com o pesqueiro
              </Link>
              <Link href="/acomodacoes" className="pressionavel inline-flex h-14 items-center rounded-md border border-marfim/40 px-8 text-[13px] font-medium tracking-[0.14em] uppercase hover:border-dourado hover:text-dourado-claro">
                Hospede-se ao lado
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-dourado/30 bg-azul-noite/45 p-8 text-center backdrop-blur md:p-10">
            <dl className="grid w-full grid-cols-2 divide-x divide-dourado/25">
              <div className="px-3">
                <dt className="text-[12px] tracking-[0.16em] text-dourado uppercase">Hóspedes</dt>
                <dd className="font-display mt-2 text-5xl text-dourado-claro md:text-6xl">24h</dd>
                <dd className="mt-2 text-[14px] text-marfim/75">pesca a qualquer hora</dd>
              </div>
              <div className="px-3">
                <dt className="text-[12px] tracking-[0.16em] text-dourado uppercase">Day use</dt>
                <dd className="font-display mt-2 text-4xl text-dourado-claro md:text-5xl">{PESCA.dayUseHorario.replace(" às ", "–")}</dd>
                <dd className="mt-2 text-[14px] text-marfim/75">para visitantes</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* No lago */}
      <section className="pb-8 md:pb-10" aria-label="Fotos do pesqueiro">
        <div className="mx-auto grid max-w-site gap-4 px-5 md:grid-cols-[1fr_0.9fr] md:px-8">
          <Reveal y={24} className="overflow-hidden rounded-2xl md:row-span-2">
            <Foto src="/fotos/pesca-pier.webp" alt="Pescador de boné vermelho arremessando do píer, com o lago e as palmeiras ao fundo" className="aspect-[3/4] size-full md:aspect-auto md:h-full" />
          </Reveal>
          <Reveal delay={0.08} y={24} className="overflow-hidden rounded-2xl">
            <Foto src="/fotos/pesca-tambaqui.webp" alt="Menino sorrindo com um tambaqui grande no colo" className="aspect-[4/3] w-full" />
          </Reveal>
          <Reveal delay={0.16} y={24} className="overflow-hidden rounded-2xl">
            <Foto src="/fotos/pesca-margem.webp" alt="Pescador na margem do lago entre palmeiras, com a vara envergada" className="aspect-[4/3] w-full" />
          </Reveal>
        </div>
      </section>

      {/* O pirarucu */}
      <section className="pb-8 md:pb-10" aria-labelledby="titulo-pirarucu">
        <div className="mx-auto grid max-w-site items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
          <Reveal y={24} className="overflow-hidden rounded-2xl">
            <Foto src="/fotos/pesca-pirarucu.webp" alt="Casal dentro do lago segurando um pirarucu enorme antes de soltá-lo" className="aspect-[4/3] w-full" />
          </Reveal>
          <div>
            <p className="text-[13px] font-medium tracking-[0.22em] text-dourado uppercase">O peixe que dá nome à casa</p>
            <h2 id="titulo-pirarucu" className="font-display mt-5 text-4xl leading-tight md:text-5xl">Aqui o pirarucu é de verdade.</h2>
            <p className="mt-6 text-marfim/80">
              O gigante da Amazônia vive no nosso lago. Quando ele morde, a briga é longa, e a foto vale a viagem. Fisgou? Chame a equipe no quiosque da pesca para manusear o peixe com cuidado e devolvê-lo à água.
            </p>
            <p className="mt-4 text-marfim/80">Depois da foto, ele volta para o lago para a próxima pessoa viver a mesma história.</p>
          </div>
        </div>
      </section>

      {/* Gigantes do lago */}
      <section className="pb-8 md:pb-10" aria-labelledby="titulo-gigantes">
        <div className="mx-auto max-w-site px-5 md:px-8">
          <h2 id="titulo-gigantes" className="font-display text-4xl md:text-5xl"><TextoFluido texto="Gigantes do lago" /></h2>
          <p className="mt-4 max-w-3xl text-marfim/75">Alguns dos peixes que já saíram da água por aqui, antes de voltar para ela.</p>
          <ul className="mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
            {PEIXES.map(({ nome, texto, foto, alt }, i) => (
              <li key={nome}>
                <Reveal delay={i * 0.08} y={28} className="group">
                  <div className="overflow-hidden rounded-2xl">
                    <Foto src={foto} alt={alt} className="aspect-[4/3] w-full transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.04]" />
                  </div>
                  <h3 className="font-display mt-5 text-3xl text-dourado-claro">{nome}</h3>
                  <p className="mt-1.5 text-[15px] text-marfim/70">{texto}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-azul-escuro py-8 md:py-10">
        <div className="mx-auto max-w-site px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl"><TextoFluido texto="Como funciona" /></h2>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-dourado/15 bg-dourado/15 sm:grid-cols-2 lg:grid-cols-4">
            {COMO.map(({ Icone, titulo, texto }) => (
              <li key={titulo} className="bg-azul-escuro p-8">
                <Icone className="size-11 text-dourado" />
                <h3 className="font-display mt-7 text-2xl">{titulo}</h3>
                <p className="mt-2 text-[15px] text-marfim/70">{texto}</p>
              </li>
            ))}
          </ul>
          <Reveal className="mt-10 rounded-2xl border border-dourado/15 p-6 text-[15px] text-marfim/75 md:p-8">
            <p>
              O {PESCA.nomeCurto} tem atendimento próprio: valores, aluguel de vara e day use são combinados direto com o pesqueiro.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Aluguel e estrutura, no tom da arte do pesqueiro */}
      <section className="relative overflow-hidden py-8 md:py-10">
        <PadraoOndas className="absolute inset-0" opacidade={0.45} />
        <div className="relative mx-auto max-w-site px-5 text-center md:px-8">
          <VarasCruzadas className="mx-auto w-28 text-dourado" />
          <p className="font-display mt-8 text-2xl tracking-[0.06em] text-marfim/85 uppercase md:text-3xl">Você não tem vara?</p>
          <h2 className="font-display mt-2 text-[clamp(2.6rem,7vw,5rem)] leading-none tracking-[0.04em] uppercase">A gente aluga.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-marfim/80">
            Não precisa trazer nada de casa. No {PESCA.nomeCurto} você aluga vara, encontra isca à venda e ainda tem suporte para deixar tudo posicionado enquanto aproveita o dia.
          </p>
          <ul className="mt-6 grid gap-6 text-left sm:grid-cols-3">
            {ESTRUTURA.map(({ Icone, nome, texto }, i) => (
              <li key={nome}>
                <Reveal delay={i * 0.08} y={24} className="h-full rounded-2xl border border-dourado/20 bg-azul-noite/40 p-7">
                  <Icone className="size-14 text-dourado" />
                  <h3 className="mt-5 text-[17px] text-marfim">{nome}</h3>
                  <p className="mt-1 text-[15px] text-marfim/70">{texto}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cabanas na margem */}
      <section className="bg-azul-escuro py-8 md:py-10" aria-labelledby="titulo-cabanas">
        <div className="mx-auto grid max-w-site items-center gap-8 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-[13px] font-medium tracking-[0.22em] text-dourado uppercase">Na beira do lago</p>
            <h2 id="titulo-cabanas" className="font-display mt-5 text-4xl leading-tight md:text-5xl">Cabanas na beira d’água.</h2>
            <p className="mt-6 max-w-2xl text-marfim/80">
              As cabanas do {PESCA.nomeCurto} ficam enfileiradas na margem do lago. É o seu ponto de pesca: chega, arma as varas e passa o dia ali.
            </p>
            <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {CABANA.map(({ titulo, texto }) => (
                <li key={titulo} className="border-t border-dourado/25 pt-5">
                  <h3 className="text-[17px] text-dourado-claro">{titulo}</h3>
                  <p className="mt-1 text-[15px] text-marfim/70">{texto}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-4 rounded-2xl border border-dourado/25 bg-azul-noite/40 p-5 text-[15px] text-marfim/85">
              <IconeAcessibilidade className="size-10 shrink-0 text-dourado" />
              <span><strong className="font-medium text-dourado-claro">Acessível:</strong> os lagos de pesca têm rampa de acesso.</span>
            </p>
          </div>
          <Reveal y={32}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/fotos/cabana-pesca.webp`}
              alt="Cabana azul de pesca com telhado de telha, banco, duas bancadas e a arte do Recanto do Pirarucu na parede"
              loading="lazy"
              decoding="async"
              width={1100}
              height={810}
              className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.45)]"
            />
          </Reveal>
        </div>
      </section>

      {/* Contato do pesqueiro: o serviço é terceirizado, então o cliente fala direto com ele */}
      <section id="contato-pesqueiro" className="scroll-mt-20" aria-labelledby="titulo-contato-pesqueiro">
        <div className="mx-auto grid max-w-site items-center gap-6 px-5 py-8 md:px-8 md:py-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <IconePesca className="size-11 text-dourado" />
            <h2 id="titulo-contato-pesqueiro" className="font-display mt-6 text-4xl md:text-5xl">Fale com o pesqueiro</h2>
            <p className="mt-4 max-w-2xl text-marfim/75">
              Valores, day use, aluguel de vara e dúvidas sobre a pesca são com a equipe do {PESCA.nomeCurto}. Hóspedes do hotel pescam 24 horas; visitantes, das {PESCA.dayUseHorario}.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-dourado/25 bg-azul-noite/50 p-7 md:p-9">
            {PESCA.whatsapp && (
              <a
                href={waLink(`Olá! Vi o ${PESCA.nome} no site do ${HOTEL.nome} e gostaria de informações sobre a pesca.`, PESCA.whatsapp)}
                target="_blank"
                rel="noopener"
                className="pressionavel flex min-h-14 items-center justify-center gap-2 rounded-md bg-[#1f7a46] px-4 py-3 text-[15px] font-medium text-white hover:bg-[#1a6b3d]"
              >
                <IconeWhatsApp className="size-5 shrink-0" /> WhatsApp do pesqueiro
              </a>
            )}
            <a
              href={HOTEL.instagramPesqueiro}
              target="_blank"
              rel="noopener"
              className={`pressionavel flex min-h-14 items-center justify-center gap-2 rounded-md px-4 py-3 text-[15px] font-medium ${PESCA.whatsapp ? "border border-marfim/30 hover:border-dourado hover:text-dourado-claro" : "bg-dourado text-azul-noite hover:bg-dourado-claro"}`}
            >
              <IconeInstagram className="size-5 shrink-0" /> {PESCA.instagramUsuario}
            </a>
            <p className="mt-1 text-center text-[13px] text-marfim/60">Iscas à venda no local.</p>
          </div>
        </div>
      </section>

      {/* Regras */}
      <section className="bg-azul-escuro py-8 md:py-10">
        <div className="mx-auto max-w-site px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl"><TextoFluido texto="Regras da pesca" /></h2>
          <div className="mt-6 grid gap-10 md:grid-cols-3">
            <div>
              <h3 className="text-[15px] text-dourado">Iscas permitidas</h3>
              <ul className="mt-3 space-y-2 text-marfim/85">{REGRAS_PESCA.iscasPermitidas.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3 className="text-[15px] text-dourado">Iscas proibidas</h3>
              <ul className="mt-3 space-y-2 text-marfim/85">{REGRAS_PESCA.iscasProibidas.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3 className="text-[15px] text-dourado">Equipamentos proibidos</h3>
              <ul className="mt-3 space-y-2 text-marfim/85">{REGRAS_PESCA.equipamentosProibidos.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <ul className="mt-6 space-y-3 border-t border-dourado/15 pt-8 text-[15px] text-marfim/75">
            {REGRAS_PESCA.avisos.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>

    </div>
  );
}
