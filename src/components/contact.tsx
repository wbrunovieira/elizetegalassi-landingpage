"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { addressLine, site } from "@/lib/site";
import {
  ArrowIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  InstagramIcon,
  MapsPinIcon,
  PhoneIcon,
  WazeIcon,
} from "./icons";
import { LogoMark } from "./logo";
import { Reveal } from "./motion";
import { SectionHeading } from "./ui/section-heading";
import { WhatsAppButton } from "./ui/whatsapp-button";

const ease = [0.22, 1, 0.36, 1] as const;

/** Mapa ilustrado (sem iframe nem API): leve e sempre no tom do site. */
function MapArt() {
  return (
    <svg viewBox="0 0 600 380" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="380" fill="#151314" />
      {/* quadras */}
      <g fill="#2a2426" opacity="0.55">
        {[
          [20, 20, 120, 80], [160, 20, 110, 80], [300, 10, 130, 70], [450, 20, 130, 90],
          [20, 130, 90, 100], [130, 130, 140, 70], [420, 140, 160, 70], [20, 260, 130, 100],
          [170, 240, 100, 120], [300, 250, 120, 110], [440, 240, 140, 120], [310, 110, 90, 60],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="10" />
        ))}
      </g>
      {/* área verde */}
      <path d="M130 215c40-12 90-8 140 4v10H130Z" fill="#3a3436" opacity="0.5" />
      {/* ruas */}
      <g stroke="#f7f5f0" strokeOpacity="0.09" strokeWidth="10" fill="none" strokeLinecap="round">
        <path d="M0 112h600M0 238h600M150 0v380M290 0v380M430 0v380" />
        <path d="M0 350 600 300" strokeWidth="6" />
      </g>
      {/* avenida principal */}
      <path id="av" d="M-20 190C120 170 220 205 300 190s200-40 330-20" stroke="#e0737b" strokeOpacity="0.45" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M-20 190C120 170 220 205 300 190s200-40 330-20" stroke="#0b0a0b" strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="8 10" fill="none" />
      <text fontSize="11" letterSpacing="2" fill="#f7f5f0" fillOpacity="0.55" fontFamily="system-ui, sans-serif">
        <textPath href="#av" startOffset="6%">R. JERÔNIMO FERREIRA DOS SANTOS</textPath>
      </text>
    </svg>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(addressLine);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* sem permissão de clipboard: ignora */
    }
  };

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-ink-950 py-24 text-bone sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50rem_30rem_at_0%_100%,rgba(92,22,34,0.55),transparent_60%),radial-gradient(30rem_20rem_at_100%_0%,rgba(224,115,123,0.08),transparent_60%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* ===== canais ===== */}
        <div>
          <SectionHeading id="contact-title" tone="dark" eyebrow="Contato" title="Fale com a Dra. Elizete">
            Em caso de prisão ou intimação, entre em contato a qualquer hora, de qualquer dia. O
            primeiro contato serve para entender a situação e indicar os próximos passos.
          </SectionHeading>

          <Reveal delay={0.15} className="mt-10 flex flex-col gap-4">
            <WhatsAppButton className="w-full sm:w-auto sm:self-start" />

            <div className="mt-4 grid gap-3">
              <a
                href={site.phoneHref}
                className="group flex items-center gap-4 rounded-2xl border border-bone/10 bg-bone/[0.04] p-5 transition-colors duration-300 hover:border-rouge/50 hover:bg-bone/[0.07]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rouge/15 text-rouge ring-1 ring-rouge/30">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-bone/70">Telefone</span>
                  <span className="mt-1 block font-semibold whitespace-nowrap">{site.phoneDisplay}</span>
                </span>
                <ArrowIcon className="ml-auto h-4 w-4 text-bone/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-rouge" />
              </a>
              <a
                href={site.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-bone/10 bg-bone/[0.04] p-5 transition-colors duration-300 hover:border-rouge/50 hover:bg-bone/[0.07]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rouge/15 text-rouge ring-1 ring-rouge/30">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-bone/70">Instagram</span>
                  <span className="mt-1 block font-semibold">{site.instagram.handle}</span>
                </span>
                <ArrowIcon className="ml-auto h-4 w-4 text-bone/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-rouge" />
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-bone/10 bg-bone/[0.04] p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rouge/15 text-rouge ring-1 ring-rouge/30">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="flex items-center gap-2 text-xs text-bone/70">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
                    </span>
                    Aberto agora
                  </span>
                  <span className="mt-1 block font-semibold">24 horas, todos os dias</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ===== endereço / mapa ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="group overflow-hidden rounded-[2rem] border border-bone/10 bg-ink-900 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]"
        >
          <a
            href={site.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver o escritório no Google Maps"
            className="relative block h-60 overflow-hidden sm:h-72"
          >
            <div className="absolute inset-0 transition-transform duration-[1.5s] ease-out group-hover:scale-105">
              <MapArt />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
            {/* pino */}
            <span className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-full">
              <span className="absolute top-full left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-rouge/30 motion-reduce:animate-none" />
              <span className="absolute top-full left-1/2 h-6 w-12 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-black/40 blur-[3px]" />
              <span className="relative grid h-14 w-14 place-items-center rounded-full rounded-br-none bg-rouge-600 shadow-xl [transform:rotate(45deg)]">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-950 [transform:rotate(-45deg)]">
                  <LogoMark className="h-5 w-5 text-rouge" />
                </span>
              </span>
            </span>
            <span className="absolute top-4 left-4 rounded-full bg-ink-950/80 px-3 py-1.5 text-xs font-medium backdrop-blur">
              Ituverava · SP
            </span>
          </a>

          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-rouge uppercase">Escritório</p>
            <address className="mt-3 not-italic">
              <span className="block font-serif text-2xl">{site.address.street}</span>
              <span className="mt-1 block text-bone/75">
                {site.address.district}, {site.address.city} - {site.address.state},{" "}
                {site.address.zip}
              </span>
            </address>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <a
                href={site.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group/b flex h-14 items-center justify-center gap-2.5 rounded-full bg-bone text-sm font-semibold text-ink-950 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <MapsPinIcon className="h-5 w-5" />
                Google Maps
              </a>
              <a
                href={site.wazeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#33CCFF] text-sm font-semibold text-ink-950 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <WazeIcon className="h-6 w-6 text-white" />
                Waze
              </a>
            </div>
            <button
              type="button"
              onClick={copy}
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-bone/15 text-sm font-medium text-bone/85 transition-colors duration-300 hover:border-rouge/60 hover:text-bone"
            >
              {copied ? <CheckIcon className="h-4 w-4 text-[#25D366]" /> : <CopyIcon className="h-4 w-4" />}
              <span aria-live="polite">{copied ? "Endereço copiado" : "Copiar endereço"}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
