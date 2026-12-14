import Link from "next/link";
import { HOTEL } from "@/lib/data";
import { Logo } from "./Logo";
import { LinkInicio } from "./LinkInicio";
import { IconeInstagram, IconePesca } from "./Icones";

const LINKS = [
  { href: "/acomodacoes", rotulo: "Acomodações" },
  { href: "/#historia", rotulo: "Nossa história" },
  { href: "/#cafe", rotulo: "Café da manhã" },
  { href: "/pesca", rotulo: "Pesca esportiva" },
  { href: "/#restaurante", rotulo: "Restaurante" },
  { href: "/projetos", rotulo: "Projetos futuros" },
  { href: "/#day-use", rotulo: "Day use" },
  { href: "/#contato", rotulo: "Fale conosco" },
];


const tituloColuna = "font-display mb-5 text-xl text-dourado-claro";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-verde-noite text-marfim/75">
      <div className="relative mx-auto grid max-w-site grid-cols-1 gap-x-6 sm:grid-cols-2 gap-y-12 px-5 pt-20 pb-12 sm:gap-x-10 md:px-8 lg:grid-cols-[1.4fr_1fr_1fr] lg:pt-24">
        <div className="col-span-full lg:col-span-1">
          <LinkInicio className="inline-block w-40 rounded-sm md:w-44">
            <Logo cor="dourado" className="w-full" />
          </LinkInicio>
        </div>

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
        <p className="font-hero translate-y-[18%] text-center text-[min(16vw,16rem)] leading-[0.8] tracking-[0.01em] text-marfim/[0.07]">PIRARUCU</p>
      </div>

      <div className="relative border-t border-marfim/10">
        <div className="mx-auto flex max-w-site flex-col gap-2 px-5 pt-6 pb-24 text-[13px] text-marfim/70 sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-6 md:pl-8 md:pr-28">
          <p>© {new Date().getFullYear()} {HOTEL.nome}. Todos os direitos reservados.</p>
          <p>Reservas pelo WhatsApp {HOTEL.whatsappExibicao}. Valores sujeitos a confirmação.</p>
        </div>
      </div>
    </footer>
  );
}
