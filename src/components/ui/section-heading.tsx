"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  tone = "light",
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-2xl ${className}`}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease }}
        className={`flex items-center gap-3 text-xs font-semibold tracking-[0.24em] uppercase ${
          dark ? "text-rouge" : "text-rouge-700"
        }`}
      >
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          className={`h-px w-10 origin-left ${dark ? "bg-rouge" : "bg-rouge-700"}`}
        />
        {eyebrow}
      </motion.p>
      <h2
        id={id}
        className="mt-5 overflow-hidden pb-[0.1em] font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] font-normal tracking-[-0.02em] text-balance"
      >
        <motion.span
          className="block"
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease, delay: 0.05 }}
        >
          {title}
        </motion.span>
      </h2>
      {children && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className={`mt-6 text-lg leading-relaxed ${dark ? "text-bone/80" : "text-ink-800"}`}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
