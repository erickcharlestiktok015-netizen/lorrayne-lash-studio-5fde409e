import { ArrowDown } from "lucide-react";
import { LoopVideo } from "./LoopVideo";
import { VIDEOS } from "./media";

export function Hero({ nome }: { nome: string }) {
  return (
    <section id="topo" className="relative h-dvh min-h-[560px] overflow-hidden bg-ink text-paper">
      <LoopVideo eager src={VIDEOS.parede} className="absolute inset-0" label="Parede grafitada do estúdio" />
      <div className="absolute inset-0 bg-fade" />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 sm:pb-20">
        <p data-reveal className="font-serif text-2xl italic text-blush sm:text-3xl">
          Oi, {nome}. Que bom te ver aqui.
        </p>
        <h1
          data-reveal
          className="mt-2 font-display text-[clamp(3.2rem,13vw,11rem)] uppercase leading-[0.85] tracking-tight"
        >
          Seu olhar,
          <br />
          <span className="text-blush">sua assinatura.</span>
        </h1>
        <div className="mt-8 flex items-center gap-3 text-sm text-paper/70">
          <ArrowDown className="h-4 w-4 animate-bounce" /> Role para conhecer o estúdio
        </div>
      </div>
    </section>
  );
}
