"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { INTRO_EXIT } from "@/lib/intro";
import { LogoMark } from "./logo";

const ease = [0.76, 0, 0.24, 1] as const;

export function Intro() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setShow(false), reduce ? 0 : INTRO_EXIT * 1000);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          aria-hidden="true"
          className="intro-fallback fixed inset-0 z-[100] grid place-items-center bg-ink-950"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.div
            className="flex flex-col items-center"
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <LogoMark draw className="h-16 w-16 text-rouge" />
            <motion.span
              initial={{ opacity: 0, y: 10, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.32em" }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-serif text-sm text-bone uppercase"
            >
              Elizete Galassi
            </motion.span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
              className="mt-4 h-px w-24 origin-center bg-gradient-to-r from-transparent via-rouge to-transparent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
