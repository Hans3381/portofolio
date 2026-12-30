"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProjectGalleryFrame } from "@/types/portfolio";

export interface GalleryCardItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

interface ProjectGalleryStripProps {
  readonly heading: string;
  readonly cards: readonly GalleryCardItem[];
  readonly isPortrait: boolean;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothSegment(p: number, start: number, end: number): number {
  return easeInOutCubic(clamp01((p - start) / Math.max(0.0001, end - start)));
}

function computeTimeline(progress: number) {
  let activeSlide = 1;
  if (progress >= 0.05 && progress < 0.33) {
    activeSlide = 1 - smoothSegment(progress, 0.05, 0.11);
  } else if (progress >= 0.33 && progress < 0.62) {
    activeSlide = smoothSegment(progress, 0.33, 0.4);
  } else if (progress >= 0.62 && progress < 0.91) {
    activeSlide = 1 + smoothSegment(progress, 0.62, 0.69);
  } else if (progress >= 0.91) {
    activeSlide = 2 - smoothSegment(progress, 0.91, 0.97);
  }

  const zoom0 =
    progress < 0.26
      ? smoothSegment(progress, 0.11, 0.19)
      : 1 - smoothSegment(progress, 0.26, 0.33);

  const zoom1 =
    progress < 0.55
      ? smoothSegment(progress, 0.4, 0.48)
      : 1 - smoothSegment(progress, 0.55, 0.62);

  const zoom2 =
    progress < 0.84
      ? smoothSegment(progress, 0.69, 0.77)
      : 1 - smoothSegment(progress, 0.84, 0.91);

  return {
    activeSlide,
    zooms: [clamp01(zoom0), clamp01(zoom1), clamp01(zoom2)] as const,
  };
}

export function buildProjectGalleryCards({
  heroImageSrc,
  projectTitle,
  gallery,
}: {
  readonly heroImageSrc?: string;
  readonly projectTitle: string;
  readonly gallery: readonly ProjectGalleryFrame[];
}): readonly GalleryCardItem[] {
  const items: GalleryCardItem[] = [];

  if (heroImageSrc) {
    items.push({
      id: "card-hero",
      src: heroImageSrc,
      alt: projectTitle,
    });
  }

  for (const frame of gallery) {
    if (!frame.imageSrc) continue;
    items.push({
      id: frame.id,
      src: frame.imageSrc,
      alt: `${projectTitle} — ${frame.figureLabel}`,
      caption: frame.caption,
    });
  }

  return items.slice(0, 3);
}

export function ProjectGalleryStrip({
  heading,
  cards,
  isPortrait,
}: ProjectGalleryStripProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const captionRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const ambientRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || cards.length === 0) return;

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const applyState = (progress: number) => {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      const isDesktop = vw >= 768;

      if (!isDesktop || reduceMotion) {
        track.style.transform = "none";
        cardRefs.current.forEach((el) => {
          if (!el) return;
          el.style.width = "";
          el.style.height = "";
          el.style.marginLeft = "";
          el.style.marginTop = "";
          el.style.transform = "none";
          el.style.zIndex = "1";
          el.style.borderRadius = "4px";
          el.style.opacity = "1";
        });
        return;
      }

      // Lay out cards at FULLSCREEN native size so zooming to scale(1) is 100% razor-sharp
      // (scaling UP from a 400px box causes browser layer blurriness)
      const baseW = isPortrait ? Math.round(vh * 0.9 * (9 / 19)) : vw;
      const baseH = isPortrait ? Math.round(vh * 0.9) : vh;

      const smallW = isPortrait
        ? Math.min(vh * 0.44 * (9 / 19), 200)
        : Math.min(vw * 0.27, 400);
      const smallScale = isPortrait
        ? smallW / baseW
        : Math.min(smallW / vw, (smallW * (10 / 16)) / vh);
      const renderedSmallW = baseW * smallScale;
      const gap = isPortrait
        ? Math.min(vw * 0.045, 52)
        : Math.min(vw * 0.03, 38);
      const step = renderedSmallW + gap;

      const { activeSlide, zooms } = computeTimeline(progress);
      const maxZoom = Math.max(zooms[0], zooms[1], zooms[2]);
      const centerOffset = (cards.length - 1) / 2;

      for (let i = 0; i < cards.length; i += 1) {
        const cardEl = cardRefs.current[i];
        const z = zooms[i] ?? 0;
        if (cardEl) {
          cardEl.style.width = `${baseW}px`;
          cardEl.style.height = `${baseH}px`;
          cardEl.style.marginLeft = `${(-baseW / 2).toFixed(1)}px`;
          cardEl.style.marginTop = `${(-baseH / 2).toFixed(1)}px`;

          const restingX = (i - centerOffset + (centerOffset - activeSlide)) * step;
          const x = restingX * (1 - z);
          const s = smallScale + z * (1 - smallScale);

          cardEl.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${s.toFixed(4)})`;
          cardEl.style.zIndex = z > 0.01 ? "20" : "1";
          cardEl.style.opacity = String(
            z > 0.01 ? 1 : Math.max(0.28, 1 - maxZoom * 0.72),
          );
        }

        const captionEl = captionRefs.current[i];
        if (captionEl) {
          const capOpacity = clamp01((z - 0.65) / 0.3);
          captionEl.style.opacity = capOpacity.toFixed(3);
          captionEl.style.transform = `translate3d(0, ${((1 - capOpacity) * 10).toFixed(1)}px, 0)`;
        }

        const dotEl = dotRefs.current[i];
        if (dotEl) {
          const dist = Math.abs(activeSlide - i);
          const activeAmt = clamp01(1 - dist);
          dotEl.style.width = `${(16 + activeAmt * 24).toFixed(1)}px`;
          dotEl.style.opacity = (0.25 + activeAmt * 0.75).toFixed(3);
          dotEl.style.backgroundColor =
            activeAmt > 0.5 ? "#4ECDC4" : "rgba(255,255,255,0.6)";
        }
      }

      if (headingRef.current) {
        headingRef.current.style.opacity = (1 - maxZoom * 0.75).toFixed(3);
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = (maxZoom * 0.65).toFixed(3);
      }

      if (ambientRef.current) {
        ambientRef.current.style.opacity = (isPortrait ? maxZoom * 0.35 : 0).toFixed(3);
      }
    };

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const progress = clamp01(-rect.top / scrollable);
      applyState(progress);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [cards.length, isPortrait]);

  if (cards.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={heading}
      className="relative w-full border-t border-white/12"
    >
      {/* Desktop: sticky 3-card strip that zooms each photo fullscreen sequentially on scroll */}
      <div
        ref={wrapperRef}
        className="relative hidden md:block md:h-[520vh] md:min-h-[3200px]"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#030304]">
          {isPortrait ? (
            <div
              ref={ambientRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(78,205,196,0.22),transparent_65%)]"
            />
          ) : null}

          <h2
            ref={headingRef}
            className="pointer-events-none absolute top-6 left-8 z-30 font-display text-lg font-bold tracking-tight text-white lg:top-8 lg:left-14"
          >
            {heading}
          </h2>

          <div
            ref={trackRef}
            className="absolute inset-0 z-10 overflow-hidden"
          >
            {cards.map((card, idx) => (
              <div
                key={card.id}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                className="absolute top-1/2 left-1/2 overflow-hidden bg-[#0B0B0E] origin-center shadow-[0_24px_80px_rgba(0,0,0,0.7)] will-change-[transform,opacity]"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="100vw"
                  className={
                    isPortrait ? "object-contain" : "object-cover object-center"
                  }
                />
              </div>
            ))}
          </div>

          {/* Soft bottom scrim for caption readability while a photo is zoomed fullscreen */}
          <div
            ref={scrimRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-[#030304]/90 via-[#030304]/40 to-transparent"
          />

          {/* Quiet caption per card shown only when zoomed */}
          {cards.map((card, idx) =>
            card.caption ? (
              <p
                key={`cap-${card.id}`}
                ref={(node) => {
                  captionRefs.current[idx] = node;
                }}
                style={{ opacity: 0 }}
                className="pointer-events-none absolute bottom-12 left-8 z-30 max-w-xl text-sm leading-relaxed text-zinc-200 will-change-[opacity,transform] lg:left-14"
              >
                {card.caption}
              </p>
            ) : null,
          )}

          {/* Minimal 3-bar progress indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex items-center justify-center gap-2"
          >
            {cards.map((card, idx) => (
              <span
                key={`dot-${card.id}`}
                ref={(node) => {
                  dotRefs.current[idx] = node;
                }}
                style={{ width: "16px", opacity: 0.35 }}
                className="h-[2px] rounded-full bg-white/60 transition-colors duration-200"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: clean 3-photo vertical stack */}
      <div className="mx-auto max-w-7xl space-y-6 px-6 py-14 sm:px-10 md:hidden">
        <h2 className="font-display text-2xl font-bold tracking-tight text-white">
          {heading}
        </h2>
        <div className="space-y-6">
          {cards.map((card) => (
            <figure key={`mob-${card.id}`} className="space-y-2.5">
              <div
                className={`relative mx-auto overflow-hidden rounded-sm bg-[#030304] ${
                  isPortrait
                    ? "aspect-[9/19] max-w-[260px]"
                    : "aspect-[16/10] w-full"
                }`}
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="100vw"
                  className={isPortrait ? "object-contain" : "object-cover"}
                />
              </div>
              {card.caption ? (
                <figcaption className="text-xs leading-relaxed text-zinc-400">
                  {card.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}