import Image from "next/image";
import type { AspectVariant, SurrealMotif } from "@/types/portfolio";

interface SurrealPlaceholderProps {
  readonly motif: SurrealMotif;
  readonly figureLabel: string;
  readonly title: string;
  readonly imageSrc?: string;
  readonly aspect?: AspectVariant;
  readonly fit?: "cover" | "contain";
  readonly priority?: boolean;
  readonly className?: string;
}

const ASPECT_CLASSES: Readonly<Record<AspectVariant, string>> = {
  wide: "aspect-[16/10]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

function renderModernArtwork(motif: SurrealMotif) {
  switch (motif) {
    case "beam-descent":
      return (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(78,205,196,0.22),transparent_62%)]"
          />
          <div
            aria-hidden="true"
            className="absolute left-[44%] top-0 h-full w-[18%] -skew-x-[14deg] bg-gradient-to-b from-[#4ECDC4]/35 via-white/10 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[18%] left-1/2 h-[22%] w-[48%] -translate-x-1/2 rounded-lg border border-white/25 bg-white/[0.06]"
          />
        </>
      );

    case "stepped-void":
      return (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_22%,rgba(78,205,196,0.22),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-[16%] bottom-[16%] h-[56%] bg-[linear-gradient(155deg,rgba(78,205,196,0.35)_0%,rgba(255,255,255,0.12)_48%,rgba(17,17,21,0.95)_85%)]"
            style={{
              clipPath:
                "polygon(0% 0%, 34% 0%, 34% 26%, 62% 26%, 62% 54%, 88% 54%, 88% 82%, 100% 82%, 100% 100%, 0% 100%)",
            }}
          />
        </>
      );

    case "horizon-eclipse":
      return (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(78,205,196,0.26)_0%,rgba(255,255,255,0.08)_30%,transparent_66%)]"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[46%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#4ECDC4]/60 bg-[#09090B] shadow-[0_0_48px_rgba(78,205,196,0.28)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[58%] h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        </>
      );

    case "monolith-rift":
      return (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(110deg,#09090b_0%,#111115_46%,rgba(78,205,196,0.32)_50%,#111115_54%,#09090b_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-[14%] left-[49.5%] w-0.5 bg-gradient-to-b from-transparent via-[#4ECDC4] to-transparent shadow-[0_0_24px_rgba(78,205,196,0.6)]"
          />
        </>
      );

    case "inverted-prism":
      return (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_15%,rgba(78,205,196,0.25),transparent_60%)]"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[18%] h-[58%] w-[52%] -translate-x-1/2 bg-gradient-to-b from-[#4ECDC4]/35 via-white/10 to-transparent"
            style={{
              clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
            }}
          />
        </>
      );

    case "silent-corridor":
      return (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(78,205,196,0.24),transparent_62%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-[12%] rounded-xl border border-white/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-[24%] rounded-lg border border-[#4ECDC4]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-[36%] inset-y-[32%] rounded-md border border-white/30 bg-gradient-to-b from-white/20 via-[#4ECDC4]/15 to-transparent"
          />
        </>
      );

    default: {
      const exhaustive: never = motif;
      throw new Error(`Unhandled surreal motif: ${String(exhaustive)}`);
    }
  }
}

export function SurrealPlaceholder({
  motif,
  figureLabel,
  title,
  imageSrc,
  aspect = "wide",
  fit = "cover",
  priority = false,
  className = "",
}: SurrealPlaceholderProps) {
  const frameAspect =
    fit === "contain" && aspect === "portrait"
      ? "aspect-[9/19]"
      : ASPECT_CLASSES[aspect];

  return (
    <div
      className={`group relative overflow-hidden rounded-sm border border-white/10 bg-[#030304]/60 ${frameAspect} ${className}`}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 50vw"
          className={`${fit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-500 ease-out group-hover:scale-[1.015]`}
        />
      ) : (
        <>
          <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            {renderModernArtwork(motif)}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/12 bg-[#030304]/85 px-4 py-2.5 backdrop-blur-md">
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-zinc-200 uppercase">
              {figureLabel}
            </span>
            <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#4ECDC4] uppercase">
              PREVIEW
            </span>
          </div>
        </>
      )}
    </div>
  );
}
