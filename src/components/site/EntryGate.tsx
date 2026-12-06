import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { LoopVideo } from "./LoopVideo";
import { VIDEOS } from "./media";
import { formatarTelefone, telefoneValido } from "@/lib/booking";

export type Cliente = { nome: string; whatsapp: string };

export function EntryGate({ onEnter }: { onEnter: (c: Cliente) => void }) {
  const [nome, setNome] = useState("");
  const [whats, setWhats] = useState("");
  const [erro, setErro] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (nome.trim().length < 2) return setErro("Conta pra gente seu nome.");
    if (!telefoneValido(whats)) return setErro("Digite seu WhatsApp com DDD.");
    onEnter({ nome: nome.trim(), whatsapp: whats });
  }

  return (
    <div className="fixed inset-0 z-50 grid min-h-dvh bg-ink text-paper md:grid-cols-2">
      <LoopVideo eager src={VIDEOS.lorrayne} className="absolute inset-0 md:relative" label="Lorrayne no estúdio" />
      <div className="absolute inset-0 bg-fade md:hidden" />
      <div className="relative flex flex-col justify-end gap-8 p-6 pb-10 sm:p-10 md:justify-center md:p-16">
        <div>
          <p className="font-serif text-2xl italic text-blush">Bem-vinda ao</p>
          <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-tight sm:text-7xl">
            Lorrayne
            <br />
            Lash
          </h1>
          <p className="mt-4 max-w-sm text-paper/75">
            Estúdio de cílios e sobrancelhas em BH. Entra que eu te mostro tudo antes de você agendar.
          </p>
        </div>
        <form onSubmit={submit} className="grid w-full max-w-sm gap-3" noValidate>
          <label className="grid gap-1 text-sm">
            <span className="text-paper/70">Seu nome</span>
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="given-name"
              className="h-12 rounded-xl border border-paper/20 bg-paper/10 px-4 text-base text-paper outline-hidden backdrop-blur-md placeholder:text-paper/40 focus:border-blush"
              placeholder="Como você se chama?"
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-paper/70">WhatsApp</span>
            <input
              value={whats}
              onChange={(e) => setWhats(formatarTelefone(e.target.value))}
              inputMode="tel"
              autoComplete="tel"
              className="h-12 rounded-xl border border-paper/20 bg-paper/10 px-4 text-base text-paper outline-hidden backdrop-blur-md placeholder:text-paper/40 focus:border-blush"
              placeholder="(31) 9 0000-0000"
            />
          </label>
          {erro && <p className="text-sm text-blush" role="alert">{erro}</p>}
          <button
            type="submit"
            className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-rose font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Entrar no estúdio <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-xs text-paper/50">Usamos seu contato só para confirmar seu horário.</p>
        </form>
      </div>
    </div>
  );
}
