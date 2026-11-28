import Link from "next/link";
import { HOTEL, PESCA } from "@/lib/data";
import { brl, waLink } from "@/lib/reserva";
import { Logo } from "./Logo";
import { LinkInicio } from "./LinkInicio";
import { BotoesRota } from "./BotoesRota";
import { IconeInstagram, IconePesca } from "./Icones";
import { IconeWhatsApp } from "./WhatsAppFlutuante";

const LINKS = [
  { href: "/acomodacoes", rotulo: "Acomodações" },
  { href: "/#experiencias", rotulo: "Experiências" },
  { href: "/pesca", rotulo: "Pesca esportiva" },
  { href: "/#galeria", rotulo: "Galeria" },
  { href: "/reservar", rotulo: "Fazer orçamento" },
  { href: "/reservar#day-use", rotulo: "Day use" },
];

const HORARIOS = [
  { k: "Check-in", v: `a partir das ${HOTEL.checkin}` },
  { k: "Check-out", v: `até as ${HOTEL.checkout}` },
  { k: "Café da manhã", v: HOTEL.cafe },
  { k: "Restaurante", v: HOTEL.restaurante },
  { k: "Piscinas e pesca", v: `24 horas · pesca ${brl(PESCA.preco)} por pessoa` },
];

const tituloColuna = "font-display mb-5 text-xl text-dourado-claro";
const msgWhats = `Olá! Vi o site do ${HOTEL.nome} e gostaria de informações sobre hospedagem.`;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-verde-noite text-marfim/75">
      {/* contato em destaque */}
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-14 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:pt-24">
        <div>
          <LinkInicio className="inline-block w-40 rounded-sm md:w-44">
            <Logo cor="dourado" className="w-full" />
          </LinkInicio>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            Hotel e pesqueiro à beira do lago em {HOTEL.cidade}, Goiás. Piscinas aquecidas, café da manhã incluso e pesca 24 horas para hóspedes.
          </p>
        </div>

        <div className="lg:justify-self-end lg:text-right">
          <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-marfim">Reservas e dúvidas pelo WhatsApp</p>
          <a href={waLink(msgWhats)} target="_blank" rel="noopener" className="font-display mt-2 inline-block text-[clamp(1.4rem,2.2vw,1.9rem)] text-dourado underline decoration-dourado/40 underline-offset-[6px] hover:decoration-dourado">
            {HOTEL.whatsappExibicao}
          </a>
          <div className="mt-7 flex flex-wrap gap-3 lg:justify-end">
            <a
              href={waLink(msgWhats)}
              target="_blank"
              rel="noopener"
              className="pressionavel inline-flex h-12 items-center gap-2.5 rounded-md bg-dourado px-6 text-[14px] font-medium text-verde-noite hover:bg-dourado-claro"
            >
              <IconeWhatsApp className="size-[18px]" /> Chamar no WhatsApp
            </a>
            <a href={`mailto:${HOTEL.email}`} className="pressionavel inline-flex h-12 items-center rounded-md border border-marfim/30 px-5 text-[14px] text-marfim hover:border-dourado hover:text-dourado-claro">
              Enviar e-mail
            </a>
          </div>
        </div>
      </div>

      {/* colunas */}
      <div className="relative mx-auto grid max-w-7xl gap-x-10 gap-y-12 border-t border-marfim/10 px-5 pt-14 pb-10 sm:grid-cols-2 md:px-8 lg:grid-cols-[1fr_1.3fr_1.2fr_1fr]">
        <nav aria-label="Rodapé">
          <h2 className={tituloColuna}>Navegue</h2>
          <ul className="text-[15px]">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-10 items-center hover:text-marfim">
                  {l.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={tituloColuna}>Como chegar</h2>
          <address className="text-[15px] leading-relaxed not-italic">
            {HOTEL.endereco}
            <br />
            {HOTEL.cidade}, {HOTEL.uf} · a {HOTEL.distancia}
          </address>
          <BotoesRota tom="escuro" compacto className="mt-5 flex-col [&>a]:w-full" />
        </div>

        <div>
          <h2 className={tituloColuna}>Horários</h2>
          <dl className="text-[15px]">
            {HORARIOS.map((h) => (
              <div key={h.k} className="flex justify-between gap-4 border-b border-marfim/10 py-2.5 first:pt-0">
                <dt className="text-marfim">{h.k}</dt>
                <dd className="text-right">{h.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className={tituloColuna}>Siga</h2>
          <ul className="space-y-1 text-[15px]">
            <li>
              <a href={HOTEL.instagramHotel} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center gap-3 hover:text-marfim">
                <IconeInstagram className="size-[18px] text-dourado" /> {HOTEL.instagramUsuario}
              </a>
            </li>
            <li>
              <a href={HOTEL.instagramPesqueiro} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center gap-3 hover:text-marfim">
                <IconePesca className="size-5 text-dourado" /> Recanto do Pirarucu
              </a>
            </li>
            <li>
              <a href={`mailto:${HOTEL.email}`} className="inline-flex min-h-10 items-center gap-3 break-all hover:text-marfim">
                <span aria-hidden className="w-[18px] text-center text-dourado">@</span> {HOTEL.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* o nome do hotel, como na hero, cortado na base */}
      <div aria-hidden="true" className="pointer-events-none relative overflow-hidden select-none">
        <p className="font-hero translate-y-[18%] text-center text-[min(17.5vw,17rem)] leading-[0.8] font-[250] tracking-[-0.035em] text-marfim/[0.07] [font-stretch:95%]">PIRARUCU</p>
      </div>

      <div className="relative border-t border-marfim/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 pt-6 pb-24 text-[13px] text-marfim/70 sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-6 md:px-8">
          <p>© {new Date().getFullYear()} {HOTEL.nome}. Todos os direitos reservados.</p>
          <p>Valores sujeitos a confirmação no momento da reserva.</p>
        </div>
      </div>
    </footer>
  );
}
