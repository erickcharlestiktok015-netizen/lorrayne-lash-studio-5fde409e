import { ENDERECO } from "@/lib/booking";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pb-10 text-paper">
      <div className="flex w-max animate-marquee gap-8 py-8 font-display text-[clamp(3rem,12vw,9rem)] uppercase leading-none text-paper/10" aria-hidden>
        {Array.from({ length: 2 }).map((_, k) => (
          <span key={k} className="flex gap-8 pr-8">
            <span>Lorrayne Lash</span><span className="text-blush/40">✦</span>
            <span>Cílios</span><span className="text-blush/40">✦</span>
            <span>Sobrancelha</span><span className="text-blush/40">✦</span>
          </span>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 text-sm text-paper/50 sm:flex-row sm:justify-between sm:px-8">
        <span>© {new Date().getFullYear()} Lorrayne Lash</span>
        <span>{ENDERECO}</span>
      </div>
    </footer>
  );
}
