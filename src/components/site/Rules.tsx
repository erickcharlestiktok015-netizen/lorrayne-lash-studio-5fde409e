import { LoopVideo } from "./LoopVideo";
import { VIDEOS } from "./media";

const REGRAS = [
  { t: "Sinal de 30%", d: "O horário só é reservado após o pagamento do sinal. O valor é descontado no dia do atendimento." },
  { t: "Tolerância de 15 min", d: "Atrasos acima de 15 minutos podem precisar ser remarcados para não prejudicar a próxima cliente." },
  { t: "Cancelamento", d: "Avise com pelo menos 24h de antecedência para remarcar sem perder o sinal." },
  { t: "Venha sem maquiagem", d: "Olhos limpos, sem rímel ou delineador, e sem lente de contato." },
  { t: "Atendimento individual", d: "Para manter o ambiente tranquilo, evite trazer acompanhantes." },
  { t: "Manutenção", d: "Faça a manutenção entre 15 e 20 dias. Depois disso, pode ser cobrada como aplicação nova." },
];

export function Rules() {
  return (
    <section id="regras" className="relative overflow-hidden bg-ink py-24 text-paper sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-serif text-2xl italic text-blush">Combinados</p>
          <h2 className="font-display text-[clamp(2.6rem,8vw,6rem)] uppercase leading-[0.9]">Antes de agendar</h2>
          <p className="mt-4 max-w-md text-paper/70">Pra todo mundo ser bem atendida, temos algumas regrinhas. Lê com carinho 💗</p>
          <LoopVideo src={VIDEOS.olharPronto} className="mt-8 hidden aspect-[4/5] max-w-sm rounded-3xl lg:block" label="Resultado de cílios" />
        </div>
        <ol className="grid gap-4">
          {REGRAS.map((r, i) => (
            <li
              key={r.t}
              data-reveal
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-3xl border border-paper/10 bg-ink-soft p-6"
            >
              <span className="font-display text-4xl text-blush">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold">{r.t}</h3>
                <p className="mt-1 text-paper/70">{r.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
