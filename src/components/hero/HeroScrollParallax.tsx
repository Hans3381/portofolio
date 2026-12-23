"use client";

import { useEffect, useRef } from "react";
import { HeroStage } from "@/components/hero/HeroStage";

export function HeroScrollParallax() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage) return;

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = wrapper.getBoundingClientRect();
      const scrollableDistance = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));

      const scale = 1 - progress * 0.22;
      const translateY = -progress * 42;
      const opacity = Math.max(0, 1 - Math.pow(progress, 0.85));

      stage.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
      stage.style.opacity = String(opacity);
      stage.style.pointerEvents = progress > 0.82 ? "none" : "auto";
      stage.dataset.scrollProgress = progress.toFixed(3);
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
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative h-[210vh] min-h-[1280px]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          ref={stageRef}
          data-testid="hero-scroll-stage"
          data-scroll-progress="0.000"
          className="h-full w-full origin-center will-change-[transform,opacity]"
        >
          <HeroStage />
        </div>
      </div>
    </div>
  );
}
