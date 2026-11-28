import { ROTAS } from "@/lib/data";
import { IconeMapa, IconeRota } from "./Icones";

/**
 * Botões que abrem a rota até o hotel no Waze ou no Google Maps
 * (no celular abrem o app direto, no computador o site).
 * `claro`: sobre fundo claro (seção Como chegar); `escuro`: sobre o verde do rodapé.
 */
export function BotoesRota({ tom = "claro", compacto = false, className = "" }: { tom?: "claro" | "escuro"; compacto?: boolean; className?: string }) {
  const altura = compacto ? "h-11 px-4 text-[13px]" : "h-12 px-5 text-[14px]";
  const principal =
    tom === "claro" ? "bg-verde text-marfim hover:bg-verde-claro" : "bg-dourado text-verde-noite hover:bg-dourado-claro";
  const secundario =
    tom === "claro" ? "border border-verde/25 text-verde hover:border-verde hover:bg-verde/5" : "border border-marfim/30 text-marfim hover:border-dourado hover:text-dourado-claro";
  const comum = `pressionavel inline-flex grow items-center justify-center gap-2.5 rounded-md font-medium whitespace-nowrap transition-colors sm:grow-0 ${altura}`;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={ROTAS.waze} target="_blank" rel="noopener" className={`${comum} ${principal}`}>
        <IconeRota className="size-[18px]" />
        Ir com o Waze
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
      <a href={ROTAS.googleMaps} target="_blank" rel="noopener" className={`${comum} ${secundario}`}>
        <IconeMapa className="size-[18px]" />
        Abrir no Google Maps
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </div>
  );
}
