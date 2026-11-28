"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./motion";
import { SectionHeading } from "./ui/section-heading";

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="duvidas" aria-labelledby="faq-title" className="relative bg-bone py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="faq-title" eyebrow="Dúvidas frequentes" title="Informação para você entender seus direitos">
            Conteúdo informativo e geral. Cada situação tem detalhes próprios e precisa ser
            analisada individualmente.
          </SectionHeading>

          <Reveal delay={0.2} className="mt-10 hidden lg:block">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-ink-900/10 bg-white p-5 transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgba(21,19,20,0.4)]"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block font-semibold">Sua dúvida não está aqui?</span>
                <span className="text-sm text-ink-800">Pergunte pelo WhatsApp</span>
              </span>
              <ArrowIcon className="ml-auto h-5 w-5 text-ink-800 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="flex flex-col gap-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const btnId = `${uid}-q${i}`;
              const panelId = `${uid}-a${i}`;
              return (
                <li
                  key={f.q}
                  className={`rounded-2xl border transition-[background-color,border-color,box-shadow] duration-500 ${
                    isOpen
                      ? "border-rouge-700/30 bg-white shadow-[0_24px_60px_-32px_rgba(21,19,20,0.35)]"
                      : "border-ink-900/10 bg-white/60 hover:border-ink-900/20 hover:bg-white"
                  }`}
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-start gap-4 rounded-2xl p-5 text-left sm:gap-5 sm:p-6"
                    >
                      <span
                        className={`mt-1 font-serif text-sm tabular-nums transition-colors duration-300 ${
                          isOpen ? "text-rouge-700" : "text-ink-800/50"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-base leading-snug font-semibold sm:text-lg">{f.q}</span>
                      <span
                        aria-hidden="true"
                        className={`relative mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                          isOpen ? "bg-ink-950 text-rouge" : "border border-ink-900/15 text-ink-900"
                        }`}
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <motion.span
                          className="absolute h-3 w-px bg-current"
                          animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                          transition={{ duration: 0.4, ease }}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.5, ease },
                          opacity: { duration: 0.35, ease: "linear" },
                        }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: -8 }}
                          animate={{ y: 0 }}
                          exit={{ y: -8 }}
                          transition={{ duration: 0.5, ease }}
                          className="space-y-3 px-5 pb-6 pl-[3.25rem] leading-relaxed text-ink-800 sm:px-6 sm:pl-[3.75rem]"
                        >
                          {f.a.map((para) => (
                            <p key={para}>{para}</p>
                          ))}
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
