"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HERO_DELAY } from "@/lib/intro";
import { site } from "@/lib/site";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";
import { WhatsAppButton } from "./ui/whatsapp-button";

const links = [
  { id: "areas", label: "Atuação" },
  { id: "como-funciona", label: "Como funciona" },
  { id: "sobre", label: "Sobre" },
  { id: "duvidas", label: "Dúvidas" },
  { id: "contato", label: "Contato" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [ids]);
  return active;
}

export function Nav() {
  const reduce = useReducedMotion();
  const delay = reduce ? 0 : HERO_DELAY;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = useActiveSection(links.map((l) => l.id));
  const menuBtn = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const indicator = hovered ?? active;

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: delay - 0.1 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        {/* celular: telefone e WhatsApp sempre visíveis no topo */}
        <div className="mx-auto mb-2 grid max-w-6xl grid-cols-2 overflow-hidden rounded-full border border-bone/10 bg-ink-950/85 text-xs font-semibold backdrop-blur-xl sm:hidden">
          <a href={site.phoneHref} className="flex h-9 items-center justify-center gap-2 border-r border-bone/10 text-bone">
            <PhoneIcon className="h-4 w-4 text-rouge" />
            {site.phoneDisplay}
          </a>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex h-9 items-center justify-center gap-2 text-bone">
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            WhatsApp
          </a>
        </div>
        <div
          className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pr-2 pl-3 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-500 sm:pl-4 ${
            scrolled || open
              ? "border border-bone/10 bg-ink-950/75 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <a href="#inicio" className="rounded-full" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center" onMouseLeave={() => setHovered(null)}>
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onMouseEnter={() => setHovered(l.id)}
                    aria-current={active === l.id ? "true" : undefined}
                    className={`relative isolate block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      indicator === l.id ? "text-ink-950" : "text-bone/80 hover:text-bone"
                    }`}
                  >
                    {indicator === l.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-bone"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-bone/85 transition-colors hover:text-rouge xl:flex"
            >
              <PhoneIcon className="h-4 w-4 text-rouge" />
              {site.phoneDisplay}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden h-11 items-center gap-2 rounded-full bg-rouge-600 pr-4 pl-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#c42a3b] sm:inline-flex"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-950 text-[#25D366]">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              Fale conosco
              <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-bone/15 text-bone transition-colors hover:border-rouge/60 lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <motion.span
                aria-hidden="true"
                className="absolute h-px w-5 bg-current"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.35, ease }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute h-px w-5 bg-current"
                animate={
                  open ? { rotate: -45, y: 0, x: 0, width: 20 } : { rotate: 0, y: 4, x: 3, width: 14 }
                }
                transition={{ duration: 0.35, ease }}
              />
            </button>
          </div>

          {/* progresso de leitura */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className={`absolute inset-x-6 -bottom-px h-px origin-left bg-gradient-to-r from-rouge/0 via-rouge to-rouge/0 transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-ink-950 px-6 pt-40 pb-10 sm:pt-28 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(40rem_30rem_at_100%_0%,rgba(92,22,34,0.6),transparent_60%)]"
            />
            <ul className="flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: 0.2 + i * 0.06 }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-bone/10 py-4 font-serif text-3xl text-bone"
                  >
                    <span className="font-sans text-xs font-semibold text-rouge tabular-nums">
                      0{i + 1}
                    </span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.55 }}
              className="mt-auto flex flex-col gap-3"
            >
              <WhatsAppButton className="w-full" />
              <a
                href={site.phoneHref}
                className="flex h-14 items-center justify-center gap-3 rounded-full border border-bone/15 font-medium text-bone"
              >
                <PhoneIcon className="h-5 w-5 text-rouge" />
                {site.phoneDisplay}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
