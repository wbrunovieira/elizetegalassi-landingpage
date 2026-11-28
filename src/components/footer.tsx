import { addressLine, site } from "@/lib/site";
import { Logo } from "./logo";

const links = [
  { href: "#areas", label: "Áreas de atuação" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#sobre", label: "Sobre" },
  { href: "#duvidas", label: "Dúvidas frequentes" },
  { href: "#contato", label: "Contato" },
];

export function Footer() {
  return (
    <footer className="relative bg-ink-950 text-sm text-bone/75">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-rouge/30 to-transparent" />

        <div className="grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a href="#inicio" className="inline-block rounded-full">
              <Logo />
            </a>
            <p className="mt-6 max-w-sm leading-relaxed">
              Advocacia criminal em Ituverava e região. Atendimento 24 horas, inclusive em
              plantões e audiências de custódia.
            </p>
            <p className="mt-4 font-mono text-xs text-bone/60">{site.oab}</p>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-xs font-semibold tracking-[0.2em] text-rouge uppercase">Navegação</p>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-rouge">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-rouge uppercase">Contato</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-rouge">
                  WhatsApp {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-rouge">
                  Telefone {site.phoneDisplay}
                </a>
              </li>
              <li>Atendimento 24 horas</li>
              <li>
                <a href={site.instagram.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-rouge">
                  Instagram {site.instagram.handle}
                </a>
              </li>
              <li>
                <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="leading-relaxed transition-colors hover:text-rouge">
                  {addressLine}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-bone/10 py-8 pb-28 text-xs text-bone/60 md:flex-row md:items-center md:justify-between md:pb-8">
          <p>
            © Elizete Galassi, Advocacia Criminal | {site.oab}. Conteúdo de caráter
            informativo, conforme o Provimento 205/2021 do CFOAB.
          </p>
          <p>Site desenvolvido por WB Digital Solutions</p>
        </div>
      </div>
    </footer>
  );
}
