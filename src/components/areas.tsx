import type { ComponentType, SVGProps } from "react";
import {
  ArrowIcon,
  DoorIcon,
  GavelIcon,
  KeyIcon,
  UsersIcon,
  ScaleIcon,
  SearchDocIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "./icons";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { SectionHeading } from "./ui/section-heading";
import { SpotlightGrid } from "./ui/spotlight-grid";
import { site } from "@/lib/site";

type Area = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  tags: string[];
  featured?: boolean;
  wide?: boolean;
};

const areas: Area[] = [
  {
    icon: DoorIcon,
    title: "Prisão em flagrante e audiência de custódia",
    text: "Acompanhamento na delegacia desde as primeiras horas e atuação na audiência de custódia, onde o juiz analisa a legalidade da prisão.",
    tags: ["Delegacia", "Audiência de custódia", "Liberdade provisória"],
    featured: true,
  },
  {
    icon: SearchDocIcon,
    title: "Inquérito policial",
    text: "Acompanhamento de depoimentos e acesso aos autos, para que você saiba em que condição está sendo investigado.",
    tags: ["Depoimentos", "Investigação"],
  },
  {
    icon: GavelIcon,
    title: "Defesa em ação penal",
    text: "Defesa técnica em todas as fases do processo, da resposta à acusação às audiências e à sentença.",
    tags: ["Resposta à acusação", "Audiências"],
  },
  {
    icon: UsersIcon,
    title: "Tribunal do Júri",
    text: "Atuação nos processos de crimes dolosos contra a vida, da fase de pronúncia ao julgamento em plenário.",
    tags: ["Pronúncia", "Plenário"],
  },
  {
    icon: KeyIcon,
    title: "Habeas corpus",
    text: "Medida prevista na Constituição para proteger a liberdade de quem sofre ou está ameaçado de sofrer uma prisão ilegal.",
    tags: ["Liberdade", "Tribunais"],
  },
  {
    icon: ScaleIcon,
    title: "Execução penal",
    text: "Acompanhamento do cumprimento da pena e dos direitos previstos na Lei de Execução Penal.",
    tags: ["Progressão de regime", "Remição", "Livramento condicional"],
  },
  {
    icon: ShieldIcon,
    title: "Falsas acusações",
    text: "Orientação a quem é alvo de uma acusação que contesta, com análise cuidadosa de provas, versões e testemunhas.",
    tags: ["Análise de provas", "Defesa"],
    wide: true,
  },
];

export function Areas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="relative overflow-hidden bg-bone py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50rem_30rem_at_100%_0%,rgba(224,115,123,0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="areas-title" eyebrow="Áreas de atuação" title="Defesa criminal em cada etapa">
            Da investigação ao cumprimento da pena, atuação técnica para quem responde a um
            procedimento criminal e para a família que acompanha.
          </SectionHeading>
        </div>

        <SpotlightGrid as="div">
          <Stagger as="ul" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {areas.map(({ icon: Icon, title, text, tags, featured, wide }, i) => (
              <StaggerItem
                as="li"
                key={title}
                className={`spot group flex flex-col overflow-hidden rounded-[1.75rem] border border-ink-900/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(21,19,20,0.04)] transition-shadow duration-500 hover:shadow-[0_30px_70px_-30px_rgba(21,19,20,0.35)] sm:p-8 ${
                  featured ? "sm:col-span-2" : wide ? "lg:col-span-2" : ""
                }`}
              >
                {featured && (
                  <Icon
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -bottom-12 hidden h-64 w-64 text-ink-900/[0.04] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-105 sm:block"
                    strokeWidth={0.8}
                  />
                )}
                <div className="flex items-start justify-between">
                  <span className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-2xl bg-ink-900 text-rouge transition-colors duration-500 group-hover:bg-rouge-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-all duration-700 group-hover:left-[150%]"
                    />
                  </span>
                  <span className="font-serif text-sm text-ink-800/60 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3
                  className={`mt-8 font-serif leading-tight tracking-tight ${
                    featured ? "text-3xl sm:text-[2.1rem]" : "text-2xl"
                  }`}
                >
                  {title}
                </h3>
                <p className={`mt-3 leading-relaxed text-ink-800 ${featured ? "max-w-lg text-lg" : ""}`}>
                  {text}
                </p>

                <ul className="mt-auto flex flex-wrap gap-2 pt-7" aria-label="Exemplos">
                  {tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-ink-900/10 bg-bone px-3 py-1 text-xs font-medium text-ink-800 transition-colors duration-300 group-hover:border-rouge/50"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </SpotlightGrid>

        {/* faixa de chamada */}
        <Reveal className="mt-5">
          <div className="relative flex flex-col gap-6 overflow-hidden rounded-[1.75rem] bg-ink-950 p-7 text-bone sm:p-10 md:flex-row md:items-center md:justify-between">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(30rem_16rem_at_0%_0%,rgba(224,115,123,0.18),transparent_60%)]"
            />
            <div className="relative">
              <p className="font-serif text-2xl sm:text-3xl">Não encontrou sua situação aqui?</p>
              <p className="mt-2 max-w-xl text-bone/75">
                Conte o que está acontecendo. Você recebe orientação sobre os caminhos possíveis no
                seu caso, com sigilo.
              </p>
            </div>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex h-12 shrink-0 items-center gap-2.5 self-start rounded-full bg-rouge-600 pr-5 pl-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#c42a3b] md:self-auto"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-950 text-[#25D366]">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              Conversar agora
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
