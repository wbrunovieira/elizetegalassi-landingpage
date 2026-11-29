"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { HERO_DELAY } from "@/lib/intro";
import { site } from "@/lib/site";
import {
  ArrowDownIcon,
  ClockIcon,
  InstagramIcon,
  PinIcon,
} from "./icons";
import { LogoMark } from "./logo";
import { WhatsAppButton } from "./ui/whatsapp-button";

const ease = [0.22, 1, 0.36, 1] as const;
const easeInOut = [0.76, 0, 0.24, 1] as const;

function Line({
  children,
  delay,
  className = "",
}: {
  children: ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const d = reduce ? 0 : HERO_DELAY;

  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70]);
  const markY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -50]);

  const fade = (delay: number, y = 18) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay: d + delay },
  });

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink-950 text-bone"
    >
      {/* ===== fundo ===== */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70rem_45rem_at_85%_-10%,rgba(92,22,34,0.65),transparent_60%),radial-gradient(45rem_35rem_at_-10%_110%,rgba(165,29,45,0.16),transparent_65%)]" />
        {/* colunas: ritmo vertical sutil, remete à arquitetura clássica */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(247,245,240,0.035)_0_1px,transparent_1px_9rem)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <motion.div
          style={{ y: markY }}
          className="absolute top-[8%] right-[-10rem] hidden text-rouge/15 lg:block"
        >
          <LogoMark strokeWidth={0.08} draw={!reduce} drawDelay={d - 0.2} className="h-[44rem] w-[44rem]" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-rouge/25 to-transparent" />
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-16 px-5 pt-40 pb-20 sm:px-8 sm:pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-28 lg:pb-24">
        {/* ===== texto ===== */}
        <div>
          <motion.p
            {...fade(0)}
            className="flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.14em] whitespace-nowrap text-rouge uppercase sm:text-xs sm:tracking-[0.24em]"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: easeInOut, delay: d }}
              className="h-px w-6 origin-left bg-rouge sm:w-10"
            />
            Elizete Galassi · {site.oab}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-7 font-serif text-[clamp(2.6rem,5.6vw,5rem)] leading-[1.02] font-normal tracking-[-0.02em]"
          >
            <Line delay={d + 0.05}>Advocacia</Line>
            <Line delay={d + 0.15} className="text-rouge italic">
              Criminal
            </Line>
            <Line delay={d + 0.25}>em Ituverava</Line>
          </h1>

          <motion.p
            {...fade(0.45)}
            className="mt-7 max-w-lg text-base leading-relaxed text-bone/80 sm:text-lg"
          >
            Defesa técnica em prisão em flagrante, inquérito, ação penal, Júri, habeas corpus e
            execução penal. Plantão para noites, fins de semana e feriados.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fade(0.6)}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
          >
            <WhatsAppButton />

            <a
              href="#areas"
              className="group inline-flex items-center gap-3 self-start py-2 text-sm font-semibold text-bone sm:self-auto"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-bone/20 transition-colors duration-300 group-hover:border-rouge group-hover:text-rouge">
                <ArrowDownIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
              <span className="relative">
                Ver áreas de atuação
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-rouge transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </span>
            </a>
          </motion.div>

          {/* faixa de confiança */}
          <motion.div
            {...fade(0.8)}
            className="mt-12 grid grid-cols-2 gap-6 border-t border-bone/10 pt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8"
          >
            <a
              href={site.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group col-span-2 flex items-center gap-3"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-sm">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-semibold">{site.instagram.handle}</span>
                <span className="text-xs text-bone/75 underline-offset-4 group-hover:underline">
                  Instagram profissional
                </span>
              </span>
            </a>
            <span aria-hidden="true" className="hidden h-10 w-px bg-bone/10 sm:block" />
            <p className="flex items-center gap-3 text-sm leading-tight">
              <ClockIcon className="h-5 w-5 shrink-0 text-rouge" />
              <span>
                <span className="block font-semibold">24 horas</span>
                <span className="text-xs text-bone/75">todos os dias</span>
              </span>
            </p>
            <span aria-hidden="true" className="hidden h-10 w-px bg-bone/10 sm:block" />
            <p className="flex items-center gap-3 text-sm leading-tight">
              <PinIcon className="h-5 w-5 shrink-0 text-rouge" />
              <span>
                <span className="block font-semibold">Ituverava/SP</span>
                <span className="text-xs text-bone/75">e região</span>
              </span>
            </p>
          </motion.div>
        </div>

        {/* ===== retrato em arco ===== */}
        <motion.div
          style={{ y: photoY }}
          className="relative mx-auto w-full max-w-[290px] sm:max-w-[340px] lg:mr-0 lg:max-w-[380px]"
        >
          {/* arco de contorno, deslocado */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: 1, x: 14, y: -14 }}
            transition={{ duration: 1.2, ease, delay: d + 0.6 }}
            className="absolute inset-0 arch border border-rouge/40"
          />

          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.3, ease: easeInOut, delay: d + 0.1 }}
            className="relative aspect-[4/5] overflow-hidden arch bg-[#141213] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
          >
            <motion.div
              initial={{ scale: 1.18 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease, delay: d + 0.1 }}
              className="absolute inset-0"
            >
              <Image
                src="/elizete-retrato.jpg"
                alt="Retrato em preto e branco da advogada Elizete Galassi"
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 290px"
                loading="eager"
                fetchPriority="high"
                className="object-cover object-[50%_15%]"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent"
            />

            <motion.div {...fade(1.1, 12)} className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-serif text-2xl text-bone">Elizete Galassi</p>
              <p className="mt-1 text-xs tracking-wide text-bone/80">Advogada Criminalista · {site.oab}</p>
            </motion.div>
          </motion.div>

          {/* selo 24h */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 18, delay: d + 1.2 }}
            className="absolute top-[24%] -left-5 flex items-center gap-2.5 rounded-full border border-bone/10 bg-ink-900/85 py-2 pr-4 pl-3 text-xs font-medium shadow-xl backdrop-blur-md sm:-left-10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
            </span>
            Plantão 24h
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
