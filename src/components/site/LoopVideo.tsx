import { useNear } from "./hooks";
import { cn } from "@/lib/utils";

type Props = { src: string; poster?: string; className?: string; eager?: boolean; label?: string };

/** Muted looping background video; below-the-fold ones fetch only when near the viewport. */
export function LoopVideo({ src, poster, className, eager, label }: Props) {
  const [ref, near] = useNear<HTMLDivElement>();
  const show = eager || near;
  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-ink", className)}>
      {show && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload={eager ? "auto" : "metadata"}
          aria-label={label}
        />
      )}
    </div>
  );
}
