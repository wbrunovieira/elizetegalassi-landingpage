"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "./ui/section-heading";

const steps = [
  {
    title: "Contato",
    text: "Você ou alguém da família envia uma mensagem ou liga, a qualquer hora, inclusive à noite, em fins de semana e feriados.",
  },
  {
    title: "Análise do caso",
    text: "Os fatos e os documentos são avaliados com atenção: boletim de ocorrência, intimações, auto de prisão e andamento do processo.",
  },
  {
    title: "Estratégia de defesa",
    text: "Você recebe uma explicação clara sobre seus direitos, os riscos e os caminhos possíveis, em linguagem simples.",
  },
  {
    title: "Acompanhamento",
    text: "Presença em depoimentos e audiências, acompanhamento de prazos e retorno à família sobre cada etapa.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      id="como-funciona"
      aria-labelledby="steps-title"
      className="relative overflow-hidden bg-ink-950 py-24 text-bone sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50rem_30rem_at_100%_0%,rgba(92,22,34,0.55),transparent_60%),radial-gradient(30rem_20rem_at_0%_100%,rgba(224,115,123,0.08),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(247,245,240,0.03)_0_1px,transparent_1px_9rem)] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="steps-title"
          tone="dark"
          eyebrow="Como funciona"
          title="Presença desde o primeiro chamado"
        />

        <ol ref={ref} className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* trilho: vertical no celular, horizontal no desktop */}
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[1.375rem] w-px bg-bone/10 lg:top-[1.375rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute top-0 bottom-0 left-[1.375rem] w-px origin-top bg-gradient-to-b from-rouge to-rouge/40 lg:hidden"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute top-[1.375rem] right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-rouge to-rouge/40 lg:block"
          />

          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.12 }}
              className="group relative pl-16 lg:pt-16 lg:pl-0"
            >
              <motion.span
                initial={{ scale: 0.6, backgroundColor: "rgba(11,10,11,1)" }}
                whileInView={{ scale: 1, backgroundColor: "rgba(165,29,45,1)" }}
                viewport={{ once: true, margin: "-35% 0px -35% 0px" }}
                transition={{ duration: 0.6, ease }}
                className="absolute top-0 left-0 grid h-11 w-11 place-items-center rounded-full font-serif text-sm text-white ring-1 ring-rouge/60 ring-offset-4 ring-offset-ink-950"
              >
                {String(i + 1).padStart(2, "0")}
              </motion.span>
              <h3 className="font-serif text-2xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-bone/75">{s.text}</p>
            </motion.li>
          ))}
        </ol>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 max-w-2xl border-l border-rouge/40 pl-5 text-sm leading-relaxed text-bone/70"
        >
          Tudo o que você contar é protegido pelo sigilo profissional e pela inviolabilidade da
          comunicação entre cliente e advogada, previstos no Estatuto da Advocacia (Lei 8.906/1994).
        </motion.p>
      </div>
    </section>
  );
}
