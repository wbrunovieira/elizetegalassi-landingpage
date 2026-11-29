import Image from "next/image";
import { site } from "@/lib/site";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { LogoMark } from "./logo";
import { SectionHeading } from "./ui/section-heading";

const principles = [
  { title: "Presença", text: "Plantão à noite, em fins de semana e feriados, porque uma prisão não escolhe horário." },
  { title: "Defesa técnica", text: "Cada ato é preparado com estudo dos autos e das provas." },
  { title: "Sigilo absoluto", text: "O que você conta fica protegido pelo sigilo profissional." },
  { title: "Clareza com a família", text: "Explicações diretas, sem juridiquês, em cada etapa." },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[320px] lg:max-w-[400px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-5 -translate-y-5 arch bg-ink-950"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-5 -translate-y-5 arch bg-[radial-gradient(20rem_20rem_at_80%_0%,rgba(224,115,123,0.35),transparent_60%)]"
          />
          <div className="relative aspect-[4/5] overflow-hidden arch bg-[#141213] shadow-[0_40px_80px_-40px_rgba(21,19,20,0.55)]">
            <Image
              src="/elizete-blazer.jpg"
              alt="Advogada Elizete Galassi, de blazer branco, segurando um código"
              fill
              sizes="(min-width: 1024px) 400px, 320px"
              className="object-cover object-[55%_15%]"
            />
          </div>
          <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl bg-ink-950 py-3 pr-5 pl-3 text-bone shadow-xl sm:-left-8">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-rouge/15 ring-1 ring-rouge/40">
              <LogoMark className="h-5 w-5 text-rouge" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-bone/70">Inscrição</span>
              <span className="block font-mono text-sm">{site.oab}</span>
            </span>
          </div>
        </Reveal>

        <div>
          <SectionHeading id="about-title" eyebrow="Sobre" title="Elizete Galassi">
            <p>
              Advogada criminalista com atuação em Ituverava e região, na defesa de pessoas
              investigadas, acusadas ou em cumprimento de pena, e no apoio às famílias que
              acompanham cada etapa.
            </p>
            <p className="mt-4">
              Toda pessoa tem direito a uma defesa técnica e a ser ouvida. O trabalho parte desse
              princípio: análise cuidadosa dos fatos, presença nos momentos decisivos e explicações
              claras para que você entenda o que está acontecendo.
            </p>
            <p className="mt-4 inline-block rounded-md border border-dashed border-rouge-700/60 bg-rouge/15 px-2.5 py-1 font-mono text-sm text-ink-900">
              {site.formacao}
            </p>
          </SectionHeading>

          <Stagger as="ul" className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
            {principles.map((p, i) => (
              <StaggerItem as="li" lift={false} key={p.title} className="group bg-white p-6 transition-colors duration-500 hover:bg-bone">
                <span className="font-serif text-sm text-rouge-700 tabular-nums">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-800">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
