"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type MouseEvent, type ReactNode } from "react";

type Lenis = { scroll: number; scrollTo: (alvo: number, o?: { duration?: number; immediate?: boolean; force?: boolean }) => void };
const lenisDe = () => (window as unknown as { __lenis?: Lenis }).__lenis;

// pedido de "abrir a home no topo", feito numa página e cumprido quando a home monta
let irParaInicio = false;

/**
 * Link da logo: de qualquer página leva à hero (#inicio) da home.
 * Na própria home, sobe até o topo com a rolagem suave em vez de recarregar a rota.
 */
export function LinkInicio({ children, className, rotulo = "Pirarucu Park Hotel, voltar ao início", onNavegar }: { children: ReactNode; className?: string; rotulo?: string; onNavegar?: () => void }) {
  const path = usePathname();

  // chegou na home vindo da logo: começa na hero, mesmo que a rolagem suave ainda estivesse em movimento
  useEffect(() => {
    if (path !== "/" || !irParaInicio) return;
    irParaInicio = false;
    const topo = () => {
      lenisDe()?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    topo();
    const id = requestAnimationFrame(topo);
    return () => cancelAnimationFrame(id);
  }, [path]);

  function clicar(e: MouseEvent<HTMLAnchorElement>) {
    onNavegar?.();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // nova aba segue o link normal
    const lenis = lenisDe();
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (path !== "/") {
      // para a inércia da página atual, senão ela continua rolando a home depois da troca
      lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
      irParaInicio = true;
      return;
    }
    e.preventDefault();
    if (lenis) lenis.scrollTo(0, reduz ? { immediate: true, force: true } : { duration: 1.2, force: true });
    else window.scrollTo({ top: 0, behavior: reduz ? "auto" : "smooth" });
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
    document.getElementById("inicio")?.focus({ preventScroll: true });
  }

  return (
    <Link href="/" aria-label={rotulo} className={className} onClick={clicar}>
      {children}
    </Link>
  );
}
