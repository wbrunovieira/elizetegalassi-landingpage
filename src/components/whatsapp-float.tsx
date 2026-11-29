"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { site } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/** Aparece só depois que o CTA do hero sai da tela, para não duplicar o botão. */
export function WhatsAppFloat() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.75));

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="tel"
          href={site.phoneHref}
          aria-label="Ligar para a Dra. Elizete"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.05 }}
          className="fixed right-4 bottom-[5.5rem] z-30 grid h-12 w-12 place-items-center rounded-full bg-rouge-600 text-white shadow-lg md:hidden"
        >
          <PhoneIcon className="h-5 w-5" />
        </motion.a>
      )}
      {visible && (
        <motion.a
          key="wa"
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Dra. Elizete no WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="group fixed right-4 bottom-4 z-30 flex h-14 items-center rounded-full bg-[#25D366] pr-1 pl-1 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] md:right-6 md:bottom-6"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 [animation-iteration-count:3] motion-reduce:hidden"
          />
          <span className="relative max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width,padding] duration-500 ease-out md:group-hover:max-w-40 md:group-hover:pl-4">
            Fale no WhatsApp
          </span>
          <span className="relative grid h-12 w-12 place-items-center">
            <WhatsAppIcon className="h-7 w-7" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
