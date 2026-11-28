"use client";

import { motion } from "motion/react";

type MarkProps = {
  className?: string;
  strokeWidth?: number;
  /** desenha o traço ao montar (usado na intro) */
  draw?: boolean;
  drawDelay?: number;
};

const strokes = [
  // remate do eixo: losango clássico
  "M20 2.2 23.4 6 20 9.8 16.6 6Z",
  // eixo central
  "M20 9.8V33",
  // base
  "M13 33h14",
  // travessão da balança
  "M7 13.5h26",
  // cordas dos pratos
  "M9 13.5 5 23M9 13.5l4 9.5M31 13.5 27 23M31 13.5l4 9.5",
  // pratos
  "M4.5 23a4.5 4.5 0 0 0 9 0ZM26.5 23a4.5 4.5 0 0 0 9 0Z",
];

export function LogoMark({ className, strokeWidth = 1.4, draw = false, drawDelay = 0 }: MarkProps) {
  return (
    <svg
      viewBox="0 0 40 38"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {strokes.map((d, i) =>
        draw ? (
          <motion.path
            key={d}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 0.7, ease: [0.65, 0, 0.35, 1], delay: drawDelay + i * 0.08 },
              opacity: { duration: 0.01, delay: drawDelay + i * 0.08 },
            }}
          />
        ) : (
          <path key={d} d={d} />
        ),
      )}
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-rouge/20 to-rouge/5 ring-1 ring-rouge/40 ring-inset">
        <LogoMark className="h-6 w-6 text-rouge" />
      </span>
      <span className="leading-none">
        <span className="block font-serif text-[1.35rem] font-medium tracking-tight text-bone">
          Elizete Galassi
        </span>
        {!compact && (
          <span className="mt-1.5 block text-[0.62rem] font-semibold tracking-[0.22em] text-rouge/90 uppercase">
            Advocacia Criminal
          </span>
        )}
      </span>
    </span>
  );
}
