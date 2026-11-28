import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-ink-950 px-5 text-center text-bone">
      <div className="flex flex-col items-center">
        <Logo />
        <p className="mt-14 font-serif text-7xl text-rouge">404</p>
        <h1 className="mt-4 font-serif text-3xl">Página não encontrada</h1>
        <p className="mt-3 max-w-sm text-bone/75">O endereço que você acessou não existe ou foi alterado.</p>
        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center rounded-full bg-bone px-6 text-sm font-semibold text-ink-950 transition-transform hover:-translate-y-0.5"
        >
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}
