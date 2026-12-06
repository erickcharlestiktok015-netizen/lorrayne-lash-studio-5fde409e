import { MapPin, MessageCircle, Clock } from "lucide-react";
import { ENDERECO, HORARIOS_TEXTO, WHATSAPP, WHATSAPP_EXIBICAO } from "@/lib/booking";

export function Location() {
  const q = encodeURIComponent("Rua Nossa Senhora da Glória, 107, Primeiro de Maio, Belo Horizonte - MG");
  return (
    <section id="local" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
        <div data-reveal>
          <p className="font-serif text-2xl italic text-rose">Vem me ver</p>
          <h2 className="font-display text-[clamp(2.6rem,8vw,6rem)] uppercase leading-[0.9]">Onde fica</h2>
          <div className="mt-8 grid gap-6">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <MapPin className="mt-1 h-5 w-5 text-rose" />
              <div className="min-w-0">
                <p className="font-semibold">{ENDERECO}</p>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer" className="text-sm text-rose underline underline-offset-4">
                  Traçar rota
                </a>
              </div>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <Clock className="mt-1 h-5 w-5 text-rose" />
              <ul className="grid gap-1">
                {HORARIOS_TEXTO.map((h) => (
                  <li key={h.dia} className="flex justify-between gap-6">
                    <span>{h.dia}</span>
                    <span className="text-muted-foreground">{h.hora}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-fit items-center gap-2 rounded-full border border-ink px-6 font-semibold transition hover:bg-ink hover:text-paper"
            >
              <MessageCircle className="h-4 w-4" /> {WHATSAPP_EXIBICAO}
            </a>
          </div>
        </div>
        <div data-reveal className="overflow-hidden rounded-3xl border border-border bg-muted">
          <iframe
            title="Mapa do estúdio Lorrayne Lash"
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            className="h-[380px] w-full border-0 sm:h-[460px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
