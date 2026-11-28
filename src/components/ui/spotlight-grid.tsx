"use client";

import type { PointerEvent, ReactNode } from "react";

/** Atualiza --x/--y de cada `.spot` filho, para o brilho seguir o cursor por todos os cards. */
export function SpotlightGrid({
  children,
  className = "",
  as: Tag = "ul",
}: {
  children: ReactNode;
  className?: string;
  as?: "ul" | "ol" | "div";
}) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.querySelectorAll<HTMLElement>(".spot").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  };
  return (
    <Tag onPointerMove={onMove} className={`spot-grid ${className}`}>
      {children}
    </Tag>
  );
}
