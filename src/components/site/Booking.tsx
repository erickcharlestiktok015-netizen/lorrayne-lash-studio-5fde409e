import { useMemo, useState } from "react";
import { Check, ChevronLeft } from "lucide-react";
import {
  SERVICOS,
  calcularSinal,
  formatarBRL,
  horariosDoDia,
  proximosDias,
  WHATSAPP,
} from "@/lib/booking";
import { FOTO_SERVICO } from "./media";
import { cn } from "@/lib/utils";
import type { Cliente } from "./EntryGate";

export type Agendamento = { servicoId: string; data: Date; hora: string };

type Props = {
  cliente: Cliente;
  servicoId: string | null;
  setServicoId: (id: string) => void;
  onConfirmar: (a: Agendamento) => void;
};

const dataLonga = (d: Date) => d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });

export function Booking({ cliente, servicoId, setServicoId, onConfirmar }: Props) {
  const dias = useMemo(() => proximosDias(14), []);
  const [data, setData] = useState<Date | null>(null);
  const [hora, setHora] = useState<string | null>(null);
  const servico = SERVICOS.find((s) => s.id === servicoId) ?? null;
  const agendaveis = SERVICOS.filter((s) => s.preco !== null);
  const passo = !servico ? 1 : !data ? 2 : !hora ? 3 : 4;

  if (servico && servico.preco === null) {
    const msg = encodeURIComponent(`Oi Lorrayne! Sou ${cliente.nome} e quero saber sobre o ${servico.nome}.`);
    return (
      <Shell passo={1}>
        <div className="rounded-3xl bg-ink-soft p-8">
          <h3 className="font-display text-3xl uppercase">{servico.nome}</h3>
          <p className="mt-2 text-paper/70">{servico.descricao}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`https://wa.me/${WHATSAPP}?text=${msg}`} target="_blank" rel="noreferrer" className="rounded-full bg-rose px-6 py-3 font-semibold text-primary-foreground">
              Falar no WhatsApp
            </a>
            <button onClick={() => setServicoId("")} className="rounded-full border border-paper/20 px-6 py-3">
              Ver outros serviços
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell passo={passo}>
      {/* Passo 1 — serviço */}
      <Etapa n={1} titulo="Qual procedimento?" feito={servico?.nome} onEditar={() => { setServicoId(""); setData(null); setHora(null); }} aberto={passo === 1}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {agendaveis.map((s) => (
            <button
              key={s.id}
              onClick={() => setServicoId(s.id)}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-paper/10 bg-ink-soft p-3 text-left transition hover:border-blush"
            >
              <img src={FOTO_SERVICO[s.id]} alt="" loading="lazy" className="h-14 w-14 rounded-xl object-cover" />
              <span className="min-w-0">
                <span className="block truncate font-semibold">{s.nome}</span>
                <span className="text-xs text-paper/60">{s.duracao}</span>
              </span>
              <span className="shrink-0 font-bold text-blush">{formatarBRL(s.preco ?? 0)}</span>
            </button>
          ))}
        </div>
      </Etapa>

      {/* Passo 2 — dia */}
      {servico && (
        <Etapa n={2} titulo="Escolha o dia" feito={data ? dataLonga(data) : undefined} onEditar={() => { setData(null); setHora(null); }} aberto={passo === 2}>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-7 sm:overflow-visible sm:px-0">
            {dias.map((d) => (
              <button
                key={d.toISOString()}
                onClick={() => setData(d)}
                className="flex w-20 shrink-0 flex-col items-center rounded-2xl border border-paper/10 bg-ink-soft py-3 transition hover:border-blush sm:w-auto"
              >
                <span className="text-xs uppercase text-paper/60">{d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "")}</span>
                <span className="font-display text-3xl">{d.getDate()}</span>
                <span className="text-xs text-paper/60">{d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")}</span>
              </button>
            ))}
          </div>
        </Etapa>
      )}

      {/* Passo 3 — horário */}
      {servico && data && (
        <Etapa n={3} titulo="Escolha o horário" feito={hora ?? undefined} onEditar={() => setHora(null)} aberto={passo === 3}>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {horariosDoDia(data).map((h) => (
              <button key={h} onClick={() => setHora(h)} className="rounded-2xl border border-paper/10 bg-ink-soft py-4 font-semibold transition hover:border-blush hover:bg-rose">
                {h}
              </button>
            ))}
          </div>
        </Etapa>
      )}

      {/* Passo 4 — resumo e sinal */}
      {servico && data && hora && servico.preco !== null && (
        <div className="overflow-hidden rounded-3xl bg-paper text-ink">
          <div className="grid gap-0 md:grid-cols-[0.8fr_1.2fr]">
            <img src={FOTO_SERVICO[servico.id]} alt={servico.nome} className="h-48 w-full object-cover md:h-full" />
            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-rose">Resumo</p>
              <h3 className="mt-1 font-display text-4xl uppercase">{servico.nome}</h3>
              <p className="mt-1 capitalize text-muted-foreground">{dataLonga(data)} · {hora}</p>
              <dl className="mt-6 grid gap-2 text-sm">
                <Linha k="Cliente" v={cliente.nome} />
                <Linha k="WhatsApp" v={cliente.whatsapp} />
                <Linha k="Valor do procedimento" v={formatarBRL(servico.preco)} />
                <Linha k="Restante no dia" v={formatarBRL(servico.preco - calcularSinal(servico.preco))} />
              </dl>
              <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-accent p-4">
                <span className="min-w-0 text-sm font-medium">Sinal para reservar (30%)</span>
                <span className="font-display text-3xl">{formatarBRL(calcularSinal(servico.preco))}</span>
              </div>
              <button
                onClick={() => onConfirmar({ servicoId: servico.id, data, hora })}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-rose font-semibold text-primary-foreground transition hover:brightness-110"
              >
                <Check className="h-4 w-4" /> Confirmar e pagar sinal
              </button>
              <p className="mt-3 text-center text-xs text-muted-foreground">Ao confirmar, você concorda com as regras do estúdio.</p>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}

function Shell({ passo, children }: { passo: number; children: React.ReactNode }) {
  return (
    <section id="agendar" className="bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div data-reveal className="text-center">
          <p className="font-serif text-2xl italic text-blush">Agora sim</p>
          <h2 className="font-display text-[clamp(2.8rem,9vw,7rem)] uppercase leading-[0.88]">Agende seu horário</h2>
          <div className="mx-auto mt-6 flex max-w-xs items-center gap-2">
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={cn("h-1.5 flex-1 rounded-full transition", n <= passo ? "bg-blush" : "bg-paper/15")} />
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-6">{children}</div>
      </div>
    </section>
  );
}

function Etapa({ n, titulo, feito, onEditar, aberto, children }: { n: number; titulo: string; feito: string | undefined; onEditar: () => void; aberto: boolean; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-paper/10 p-5 sm:p-6">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <span className={cn("grid h-8 w-8 place-items-center rounded-full text-sm font-bold", feito ? "bg-blush text-ink" : "bg-paper/10")}>
          {feito ? <Check className="h-4 w-4" /> : n}
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold">{titulo}</h3>
          {feito && !aberto && <p className="truncate text-sm capitalize text-blush">{feito}</p>}
        </div>
        {feito && !aberto && (
          <button onClick={onEditar} className="inline-flex shrink-0 items-center gap-1 text-sm text-paper/60 hover:text-paper">
            <ChevronLeft className="h-4 w-4" /> Trocar
          </button>
        )}
      </div>
      {aberto && <div className="mt-5">{children}</div>}
    </div>
  );
}

function Linha({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-border pb-2">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}
