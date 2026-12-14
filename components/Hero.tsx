"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HOTEL } from "@/lib/data";
import { waLink } from "@/lib/reserva";
import { IconeWhatsApp } from "./WhatsAppFlutuante";
import { ShaderFoto } from "./ShaderFoto";
import { TextoFluido } from "./TextoFluido";

const EASE = [0.22, 1, 0.36, 1] as const;

const DESTAQUES = ["Café da manhã", "Piscina aquecida", "Pesca esportiva"];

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
          alt="O Pirarucu Park Hotel visto do lago, com céu azul, palmeiras e os quiosques de pesca na margem"
          foco={[0.5, 0.55]}
          linhaAgua={0.73}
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
        className="mx-auto flex w-full max-w-site flex-1 flex-col items-center justify-center px-4 pt-28 pb-8 text-center md:px-8 lg:pt-24 lg:pb-24"
      >
        <motion.p {...surgir(0.1)} className="text-[11px] font-medium tracking-[0.24em] text-marfim/90 uppercase [text-shadow:0_1px_12px_rgba(0,0,0,.35)] sm:text-[12px] sm:tracking-[0.32em]">
          {HOTEL.cidade} · Goiás
        </motion.p>

        <h1 className="font-hero mt-4 [text-shadow:0_2px_40px_rgba(0,0,0,.28)]">
          <TextoFluido
            texto="PIRARUCU"
            ativo={ativo}
            atraso={150}
            passo={45}
            className="block text-[clamp(3.4rem,15vw,12.5rem)] leading-[0.86] tracking-[0.01em]"
          />
          <TextoFluido
            texto="PARK HOTEL"
            ativo={ativo}
            atraso={650}
            passo={30}
            className="font-logo-sub -mt-[0.1em] block pl-[0.42em] text-[clamp(1rem,2.9vw,2.4rem)] leading-none font-light tracking-[0.42em]"
          />
        </h1>

        <motion.p {...surgir(0.9)} className="mt-6 max-w-xl text-[15px] leading-relaxed text-marfim/90 [text-shadow:0_1px_14px_rgba(0,0,0,.45)] md:text-lg">
          Hotel e pesqueiro à beira do lago.
        </motion.p>

        <motion.ul {...surgir(1)} className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[10.5px] font-medium tracking-[0.06em] min-[400px]:tracking-[0.12em] sm:gap-x-3 sm:text-[13px] sm:tracking-[0.18em] text-marfim/90 uppercase [text-shadow:0_1px_12px_rgba(0,0,0,.45)] sm:text-[13px]">
          {DESTAQUES.map((d, i) => (
            <li key={d} className="flex items-center gap-1.5 sm:gap-3">
              {i > 0 && <span aria-hidden="true" className="text-dourado">·</span>}
              {d}
            </li>
          ))}
        </motion.ul>

        <motion.div {...surgir(1.1)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/acomodacoes" className="group pressionavel inline-flex h-12 items-center gap-2 rounded-md bg-dourado px-6 text-[12px] font-medium tracking-[0.18em] text-verde-noite uppercase transition-colors hover:bg-dourado-claro">
            Conhecer as acomodações
            <span aria-hidden="true" className="transition-transform duration-300 ease-[var(--ease-premium)] group-hover:translate-x-1">→</span>
          </Link>
          <a
            href={waLink(`Olá! Vi o site do ${HOTEL.nome} e gostaria de informações sobre hospedagem.`)}
            target="_blank"
            rel="noopener"
            className="pressionavel inline-flex h-12 items-center gap-2 rounded-md bg-verde-noite/55 px-6 text-[12px] font-medium tracking-[0.18em] text-marfim uppercase backdrop-blur-md transition-colors hover:bg-verde-noite/75 hover:text-dourado-claro"
          >
            <IconeWhatsApp className="size-4" /> Fale com a gente
          </a>
        </motion.div>
      </motion.div>

    </section>
  );
}
