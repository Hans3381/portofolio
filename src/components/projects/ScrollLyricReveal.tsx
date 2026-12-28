"use client";

import { useEffect, useMemo, useRef } from "react";

interface ScrollLyricRevealProps {
  readonly label?: string;
  readonly text: string;
  readonly variant?: "section" | "embedded";
  readonly textClassName?: string;
}

const MAX_BLUR_PX = 6.5;
const MIN_OPACITY = 0.2;
const WORD_SPREAD = 0.24;

export function ScrollLyricReveal({
  label,
  text,
  variant = "section",
  textClassName,
}: ScrollLyricRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const words = useMemo(
    () => text.split(/\s+/).filter((word) => word.length > 0),
    [text],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const applyProgress = (progress: number) => {
      const total = words.length;
      if (total === 0) return;

      for (let i = 0; i < total; i += 1) {
        const el = wordRefs.current[i];
        if (!el) continue;

        if (reduceMotion) {
          el.style.opacity = "1";
          el.style.filter = "none";
          continue;
        }

        const start = (i / total) * (1 - WORD_SPREAD);
        const raw = (progress - start) / WORD_SPREAD;
        const t = Math.max(0, Math.min(1, raw));
        const eased = 1 - Math.pow(1 - t, 2);

        const opacity = MIN_OPACITY + eased * (1 - MIN_OPACITY);
        const blur = (1 - eased) * MAX_BLUR_PX;

        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blur < 0.08 ? "none" : `blur(${blur.toFixed(2)}px)`;
      }
    };

    if (reduceMotion) {
      applyProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.84;
      const totalTravel = Math.max(180, rect.height + vh * 0.28);
      const progress = Math.max(0, Math.min(1, (startY - rect.top) / totalTravel));
      applyProgress(progress);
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
  }, [words]);

  const isLong = words.length > 24;
  const resolvedTextClass =
    textClassName ??
    `max-w-5xl font-display font-semibold tracking-[-0.025em] text-white ${
      isLong
        ? "text-2xl leading-[1.28] sm:text-3xl md:text-4xl lg:text-[2.65rem]"
        : "text-3xl leading-[1.2] sm:text-4xl md:text-5xl lg:text-[3.5rem]"
    }`;

  return (
    <div
      ref={containerRef}
      className={
        variant === "section"
          ? "border-b border-white/12 py-20 sm:py-28 lg:py-32"
          : ""
      }
    >
      {label ? (
        <p className="mb-6 font-mono text-xs tracking-[0.18em] text-[#4ECDC4] uppercase">
          {label}
        </p>
      ) : null}

      <p aria-label={text} className={resolvedTextClass}>
        {words.map((word, index) => (
          <span
            key={`${index}-${word}`}
            ref={(node) => {
              wordRefs.current[index] = node;
            }}
            style={{
              opacity: MIN_OPACITY,
              filter: `blur(${MAX_BLUR_PX}px)`,
            }}
            className="inline-block will-change-[opacity,filter]"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </p>
    </div>
  );
}