import { useRef } from "react";
import { useSectionProgress } from "./hooks";
import { LoopVideo } from "./LoopVideo";
import { VIDEOS } from "./media";
import { cn } from "@/lib/utils";

const CAPITULOS = [
  {
    kicker: "Capítulo 01",
    titulo: "Um estúdio com alma de rua",
    texto: "Parede grafitada, música boa e um cantinho pensado pra você relaxar. Aqui não tem pressa — tem cuidado.",
    video: VIDEOS.paredeLash,
  },
  {
    kicker: "Capítulo 02",
    titulo: "Você deita, a gente desenha",
    texto: "Mapeamento do seu olhar, escolha da curvatura e dos fios. Cada aplicação é feita fio a fio, no seu formato de olho.",
    video: VIDEOS.clienteDeitada,
  },
  {
    kicker: "Capítulo 03",
    titulo: "Luz, detalhe e precisão",
    texto: "Materiais de qualidade, higiene impecável e técnica refinada para durar e não pesar.",
    video: VIDEOS.ringLight,
  },
  {
    kicker: "Capítulo 04",
    titulo: "Você sai outra pessoa",
    texto: "Acordar pronta, sem rímel, sem esforço. É esse o sorriso que a gente entrega.",
    video: VIDEOS.clienteSorriso,
  },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);
  const ativo = Math.min(CAPITULOS.length - 1, Math.floor(p * CAPITULOS.length));

  return (
    <section id="historia" ref={ref} className="relative bg-ink text-paper" style={{ height: `${CAPITULOS.length * 100}vh` }}>
      <div className="sticky top-0 grid h-dvh grid-rows-[1fr_auto] overflow-hidden md:grid-cols-2 md:grid-rows-1">
        <div className="relative order-1 md:order-2">
          {CAPITULOS.map((c, i) => (
            <div
              key={c.titulo}
              className={cn(
                "absolute inset-0 transition-all duration-700",
                i === ativo ? "scale-100 opacity-100" : "scale-105 opacity-0",
              )}
            >
              <LoopVideo src={c.video} className="h-full w-full" label={c.titulo} />
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-transparent md:bg-linear-to-r" />
        </div>
        <div className="relative order-2 flex flex-col justify-center px-5 pb-10 sm:px-8 md:order-1 md:px-16">
          <div className="mb-6 flex gap-2">
            {CAPITULOS.map((c, i) => (
              <span key={c.kicker} className="h-1 flex-1 overflow-hidden rounded-full bg-paper/15">
                <span
                  className="block h-full bg-blush transition-[width] duration-300"
                  style={{ width: `${Math.min(1, Math.max(0, p * CAPITULOS.length - i)) * 100}%` }}
                />
              </span>
            ))}
          </div>
          <div className="relative min-h-[15rem] sm:min-h-[17rem]">
            {CAPITULOS.map((c, i) => (
              <div
                key={c.titulo}
                className={cn(
                  "absolute inset-0 transition-all duration-700",
                  i === ativo ? "translate-y-0 opacity-100" : i < ativo ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0",
                )}
                aria-hidden={i !== ativo}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-blush">{c.kicker}</p>
                <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.75rem)] uppercase leading-[0.92]">{c.titulo}</h2>
                <p className="mt-4 max-w-md text-paper/70 sm:text-lg">{c.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
