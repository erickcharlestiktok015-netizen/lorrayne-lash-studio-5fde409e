import { useRef } from "react";
import { useSectionProgress } from "./hooks";
import { FOTOS, VIDEOS } from "./media";
import { LoopVideo } from "./LoopVideo";

const ITENS: ({ tipo: "foto"; src: string; legenda: string } | { tipo: "video"; src: string; legenda: string })[] = [
  { tipo: "foto", src: FOTOS.modeloAngel, legenda: "Angel" },
  { tipo: "foto", src: FOTOS.ciliosFox, legenda: "Fox" },
  { tipo: "video", src: VIDEOS.olharPronto, legenda: "Resultado" },
  { tipo: "foto", src: FOTOS.ciliosEgipcio, legenda: "Egípcio" },
  { tipo: "foto", src: FOTOS.sobrancelhaCilios, legenda: "Cílios + sobrancelha" },
  { tipo: "foto", src: FOTOS.olharVolume, legenda: "Brasileiro" },
  { tipo: "video", src: VIDEOS.paredeTurquesa, legenda: "O estúdio" },
  { tipo: "foto", src: FOTOS.ciliosMarrom, legenda: "Fios marrons" },
  { tipo: "foto", src: FOTOS.sobrancelhaHenna, legenda: "Henna" },
  { tipo: "foto", src: FOTOS.ciliosLuxo, legenda: "Luxo" },
];

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);

  return (
    <section id="trabalhos" ref={ref} className="relative h-[320vh] bg-paper">
      <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <p className="font-serif text-2xl italic text-rose">Feito aqui</p>
          <h2 className="font-display text-[clamp(2.6rem,8vw,6.5rem)] uppercase leading-[0.9]">Trabalhos reais</h2>
        </div>
        <div className="mt-8 w-full">
          <div
            className="flex w-max gap-4 px-5 will-change-transform sm:gap-6 sm:px-8"
            style={{ transform: `translateX(calc(${-p} * (100% - 100vw)))` }}
          >
            {ITENS.map((it) => (
              <figure key={it.legenda} className="relative h-[52vh] w-[68vw] shrink-0 overflow-hidden rounded-3xl bg-muted sm:w-[34vh]">
                {it.tipo === "foto" ? (
                  <img src={it.src} alt={`Trabalho: ${it.legenda}`} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <LoopVideo src={it.src} className="h-full w-full" label={it.legenda} />
                )}
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-paper backdrop-blur-md">
                  {it.legenda}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
