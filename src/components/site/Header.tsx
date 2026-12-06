import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#historia", label: "O estúdio" },
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#servicos", label: "Valores" },
  { href: "#regras", label: "Regras" },
  { href: "#local", label: "Onde fica" },
];

export function Header({ nome, onSair }: { nome: string; onSair: () => void }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid || open ? "bg-ink/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 text-paper sm:px-8">
        <a href="#topo" className="font-display text-xl uppercase tracking-wide">
          Lorrayne <span className="text-blush">Lash</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-paper/75 transition hover:text-paper">
              {l.label}
            </a>
          ))}
          <a href="#agendar" className="rounded-full bg-rose px-5 py-2 font-semibold text-primary-foreground">
            Agendar
          </a>
        </nav>
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 bg-ink text-paper transition-all duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="flex h-full flex-col justify-between p-6">
          <div className="grid gap-1">
            <p className="mb-4 font-serif text-xl italic text-blush">Oi, {nome} ✦</p>
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-paper/10 py-4 font-display text-4xl uppercase"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="grid gap-3">
            <a
              href="#agendar"
              onClick={() => setOpen(false)}
              className="rounded-full bg-rose py-4 text-center font-semibold text-primary-foreground"
            >
              Agendar meu horário
            </a>
            <button onClick={onSair} className="py-2 text-sm text-paper/50">
              Não é {nome}? Trocar
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
