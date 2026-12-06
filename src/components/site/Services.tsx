import { useState } from "react";
import { Clock, Plus } from "lucide-react";
import { SERVICOS, calcularSinal, formatarBRL, type Categoria } from "@/lib/booking";
import { FOTO_SERVICO } from "./media";
import { cn } from "@/lib/utils";

const ABAS: { id: Categoria; label: string }[] = [
  { id: "cilios", label: "Cílios" },
  { id: "sobrancelha", label: "Sobrancelha & buço" },
  { id: "curso", label: "Curso" },
];

export function Services({ onEscolher }: { onEscolher: (id: string) => void }) {
  const [aba, setAba] = useState<Categoria>("cilios");
  const lista = SERVICOS.filter((s) => s.categoria === aba);

  return (
    <section id="servicos" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-serif text-2xl italic text-rose">Escolha o seu</p>
            <h2 className="font-display text-[clamp(2.6rem,8vw,6.5rem)] uppercase leading-[0.9]">Procedimentos & valores</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Manutenção em 15 a 20 dias. Para garantir seu horário, é cobrado um sinal de 30% do valor, abatido no dia.
            </p>
          </div>
          <div role="tablist" className="flex max-w-full gap-2 overflow-x-auto rounded-full bg-muted p-1">
            {ABAS.map((a) => (
              <button
                key={a.id}
                role="tab"
                aria-selected={aba === a.id}
                onClick={() => setAba(a.id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
                  aba === a.id ? "bg-ink text-paper" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((s) => (
            <article
              key={s.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={FOTO_SERVICO[s.id]}
                  alt={s.nome}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium backdrop-blur-md">
                  <Clock className="h-3 w-3" /> {s.duracao}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <h3 className="min-w-0 font-display text-2xl uppercase leading-tight">{s.nome}</h3>
                  <p className="shrink-0 text-right text-xl font-bold text-rose">
                    {s.preco !== null ? formatarBRL(s.preco) : "Consulte"}
                  </p>
                </div>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.descricao}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {s.manutencao !== null && (
                    <span className="rounded-full bg-secondary px-3 py-1">Manutenção {formatarBRL(s.manutencao)}</span>
                  )}
                  {s.preco !== null && (
                    <span className="rounded-full bg-accent px-3 py-1">Sinal {formatarBRL(calcularSinal(s.preco))}</span>
                  )}
                </div>
                <button
                  onClick={() => onEscolher(s.id)}
                  className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-paper transition hover:bg-rose"
                >
                  <Plus className="h-4 w-4" /> {s.preco !== null ? "Quero esse" : "Quero saber mais"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
