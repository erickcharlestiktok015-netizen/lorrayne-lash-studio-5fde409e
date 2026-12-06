import { useState } from "react";
import { Check, Copy, MessageCircle, X } from "lucide-react";
import { SERVICOS, calcularSinal, formatarBRL, WHATSAPP } from "@/lib/booking";
import type { Agendamento } from "./Booking";
import type { Cliente } from "./EntryGate";
import { LoopVideo } from "./LoopVideo";
import { VIDEOS } from "./media";

// Provisório: trocar pela chave PIX real.
const CHAVE_PIX = "lorraynelash@pix.com";

export function Confirmation({ ag, cliente, onFechar }: { ag: Agendamento; cliente: Cliente; onFechar: () => void }) {
  const [copiado, setCopiado] = useState(false);
  const s = SERVICOS.find((x) => x.id === ag.servicoId);
  if (!s || s.preco === null) return null;
  const sinal = calcularSinal(s.preco);
  const quando = `${ag.data.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" })} às ${ag.hora}`;
  const msg = encodeURIComponent(
    `Oi Lorrayne! Sou ${cliente.nome} e agendei ${s.nome} para ${quando}. Segue o comprovante do sinal de ${formatarBRL(sinal)} 💗`,
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink text-paper" role="dialog" aria-modal="true" aria-label="Agendamento confirmado">
      <button onClick={onFechar} className="fixed right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-paper/10" aria-label="Fechar">
        <X className="h-5 w-5" />
      </button>
      <div className="grid min-h-dvh md:grid-cols-2">
        <LoopVideo eager src={VIDEOS.clienteSorriso} className="h-56 md:h-auto" label="Cliente feliz" />
        <div className="flex flex-col justify-center gap-6 p-6 sm:p-12">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-blush text-ink">
            <Check className="h-7 w-7" />
          </span>
          <div>
            <p className="font-serif text-2xl italic text-blush">Prontinho, {cliente.nome}!</p>
            <h2 className="font-display text-5xl uppercase leading-[0.9] sm:text-6xl">Horário pré-reservado</h2>
          </div>
          <div className="rounded-3xl bg-ink-soft p-5">
            <p className="font-semibold">{s.nome}</p>
            <p className="capitalize text-paper/70">{quando}</p>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-paper p-4 text-ink">
              <span className="text-sm">Sinal (30%) via PIX</span>
              <span className="font-display text-3xl">{formatarBRL(sinal)}</span>
            </div>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-paper/10 p-3">
              <code className="min-w-0 truncate text-sm">{CHAVE_PIX}</code>
              <button
                onClick={() => {
                  void navigator.clipboard?.writeText(CHAVE_PIX);
                  setCopiado(true);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-paper/10 px-3 py-1.5 text-sm"
              >
                {copiado ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copiado ? "Copiado" : "Copiar PIX"}
              </button>
            </div>
          </div>
          <p className="text-sm text-paper/70">
            Envie o comprovante pelo WhatsApp para confirmar. Sem o sinal em até 2h, o horário volta para a agenda.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${msg}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-rose font-semibold text-primary-foreground"
          >
            <MessageCircle className="h-4 w-4" /> Enviar comprovante
          </a>
        </div>
      </div>
    </div>
  );
}
