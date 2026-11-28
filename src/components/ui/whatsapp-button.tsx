import { site } from "@/lib/site";
import { ArrowIcon, WhatsAppIcon } from "../icons";

/** CTA principal de WhatsApp, usado no hero, no menu e no contato. */
export function WhatsAppButton({
  className = "",
  subtitle = "Atendimento 24 horas",
}: {
  className?: string;
  subtitle?: string;
}) {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex h-16 items-center gap-4 overflow-hidden rounded-full bg-bone pr-2 pl-2 text-ink-950 shadow-[0_20px_50px_-20px_rgba(224,115,123,0.55)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 ${className}`}
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition-transform duration-500 group-hover:-rotate-[8deg]">
        <WhatsAppIcon className="h-6 w-6" />
      </span>
      <span className="flex flex-col text-left leading-tight">
        <span className="text-base font-bold">Falar no WhatsApp</span>
        <span className="text-xs font-medium text-ink-800">{subtitle}</span>
      </span>
      <span className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink-950/10 transition-colors duration-300 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-bone sm:ml-4">
        <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
      />
    </a>
  );
}
