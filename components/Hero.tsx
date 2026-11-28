"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HOTEL, PESCA } from "@/lib/data";
import { brl } from "@/lib/reserva";
import { BuscaRapida } from "./BuscaRapida";
import { ShaderFoto } from "./ShaderFoto";
import { TextoFluido } from "./TextoFluido";

const EASE = [0.22, 1, 0.36, 1] as const;

const DESTAQUES = ["Café da manhã incluso", "Piscinas aquecidas 24h", `Pesca esportiva · ${brl(PESCA.preco)}`];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(false);
  useEffect(() => {
    const iniciar = () => setAtivo(true);
    if (!document.documentElement.dataset.intro) {
      const id = requestAnimationFrame(iniciar);
      return () => cancelAnimationFrame(id);
    }
    window.addEventListener("pph-intro-fim", iniciar);
    return () => window.removeEventListener("pph-intro-fim", iniciar);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yTexto = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opTexto = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const yFoto = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  const surgir = (atraso: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: ativo ? { opacity: 1, y: 0 } : undefined,
    transition: { delay: atraso, duration: 0.6, ease: EASE },
  });

  return (
    <section ref={ref} id="inicio" tabIndex={-1} aria-label="Início" className="relative isolate outline-none flex min-h-[100svh] flex-col overflow-hidden bg-verde-noite text-marfim lg:min-h-[max(100svh,760px)]">
      <motion.div style={{ y: yFoto }} className="absolute inset-0 -z-10">
        <ShaderFoto
          src="/fotos/fachada-lago.webp"
          alt="Fachada do Pirarucu Park Hotel em um dia de céu azul, com o pilar em X e o lago à frente"
          foco={[0.5, 0.5]}
          linhaAgua={0.86}
          parallax={0.5}
          liquido={0} /* foto de dia: a água ondula só no lago (abaixo da linhaAgua), o prédio fica reto */
          prioridade
          className="size-full"
        />
        {/* legibilidade sobre a foto clara: sombra suave no centro, topo e base em verde da marca */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_50%,rgba(27,34,29,.42)_0%,rgba(27,34,29,.18)_55%,transparent_100%)]" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-verde-noite/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-verde-noite/95 via-verde-noite/45 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: yTexto, opacity: opTexto }}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pt-28 pb-8 text-center md:px-8 lg:pt-24 lg:pb-52"
      >
        <motion.p {...surgir(0.1)} className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-marfim/90 uppercase [text-shadow:0_1px_12px_rgba(0,0,0,.35)] sm:text-[12px] sm:tracking-[0.32em]">
          <span className="h-px w-6 bg-dourado sm:w-10" />
          {HOTEL.cidade} · Goiás
          <span className="h-px w-6 bg-dourado sm:w-10" />
        </motion.p>

        <h1 className="font-hero mt-4 [text-shadow:0_2px_40px_rgba(0,0,0,.28)]">
          <TextoFluido
            texto="PIRARUCU"
            ativo={ativo}
            atraso={150}
            passo={45}
            className="block text-[clamp(3.6rem,16.5vw,13.5rem)] leading-[0.86] font-[250] tracking-[-0.035em] [font-stretch:95%]"
          />
          <TextoFluido
            texto="PARK HOTEL"
            ativo={ativo}
            atraso={650}
            passo={30}
            className="mt-[0.35em] block text-[clamp(1.2rem,3.4vw,2.9rem)] leading-none font-[680] tracking-[0.12em] [font-stretch:105%]"
          />
        </h1>

        <motion.p {...surgir(0.9)} className="mt-6 max-w-xl text-[15px] leading-relaxed text-marfim/90 [text-shadow:0_1px_14px_rgba(0,0,0,.45)] md:text-lg">
          Hotel e pesqueiro à beira do lago, a {HOTEL.distancia}.
        </motion.p>

        <motion.ul {...surgir(1)} className="mt-6 flex flex-wrap justify-center gap-2">
          {DESTAQUES.map((d) => (
            <li key={d} className="rounded-full border border-marfim/25 bg-verde-noite/35 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-marfim uppercase backdrop-blur-md sm:text-[12px]">
              {d}
            </li>
          ))}
        </motion.ul>

        <motion.div {...surgir(1.1)} className="mt-7">
          <Link href="/acomodacoes" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-verde-noite/55 px-5 text-[12px] font-medium tracking-[0.18em] text-marfim uppercase backdrop-blur-md transition-colors hover:bg-verde-noite/75 hover:text-dourado-claro">
            Conhecer as acomodações
            <span aria-hidden="true" className="transition-transform duration-300 ease-[var(--ease-premium)] group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        {...surgir(1.2)}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-6 md:px-8 lg:absolute lg:inset-x-0 lg:bottom-10 lg:pb-0"
      >
        <BuscaRapida />
      </motion.div>
    </section>
  );
}
