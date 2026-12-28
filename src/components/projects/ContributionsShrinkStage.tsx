"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProjectChapter, ProjectGalleryFrame } from "@/types/portfolio";

interface ContributionsShrinkStageProps {
  readonly chapter: ProjectChapter;
  readonly frame: ProjectGalleryFrame;
  readonly projectTitle: string;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

const BULLET_WINDOWS: readonly (readonly [number, number])[] = [
  [0.26, 0.48],
  [0.36, 0.58],
  [0.48, 0.7],
  [0.58, 0.8],
];

export function ContributionsShrinkStage({
  chapter,
  frame,
  projectTitle,
}: ContributionsShrinkStageProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const imageStageRef = useRef<HTMLDivElement | null>(null);
  const ambientBgRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const bulletRefs = useRef<(HTMLDivElement | null)[]>([]);

  const bullets = chapter.bullets ?? [];
  const topBullets = bullets.slice(0, 2);
  const bottomBullets = bullets.slice(2, 4);
  const isPortrait = frame.aspect === "portrait";

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const imageStage = imageStageRef.current;
    if (!wrapper || !imageStage) return;

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const applyState = (progress: number) => {
      const vw = window.innerWidth || 1280;
      const isDesktop = vw >= 768;

      if (!isDesktop || reduceMotion) {
        imageStage.style.transform = isPortrait
          ? "translate3d(0, 0, 0) scale(0.32)"
          : "translate3d(0, 0, 0) scale(0.26)";
        if (ambientBgRef.current) ambientBgRef.current.style.opacity = "0";
        if (scrimRef.current) scrimRef.current.style.opacity = "0";
        bulletRefs.current.forEach((el) => {
          if (!el) return;
          el.style.opacity = "1";
          el.style.transform = "translate3d(0, 0, 0)";
          el.style.filter = "none";
        });
        return;
      }

      const shrinkRaw = clamp01((progress - 0.04) / 0.48);
      const shrinkT = easeOutCubic(shrinkRaw);
      const targetScale = isPortrait
        ? vw >= 1024
          ? 0.3
          : 0.28
        : vw >= 1024
          ? 0.26
          : 0.24;
      const currentScale = 1 - shrinkT * (1 - targetScale);

      imageStage.style.transform = `translate3d(0, 0, 0) scale(${currentScale.toFixed(4)})`;

      if (ambientBgRef.current) {
        ambientBgRef.current.style.opacity = (0.35 * (1 - shrinkT)).toFixed(3);
      }
      if (scrimRef.current) {
        scrimRef.current.style.opacity = (0.5 * (1 - shrinkT)).toFixed(3);
      }

      bulletRefs.current.forEach((el, idx) => {
        if (!el) return;
        const win = BULLET_WINDOWS[idx] ?? [0.55, 0.8];
        const t = clamp01((progress - win[0]) / (win[1] - win[0]));
        const e = easeOutCubic(t);
        const isTop = idx < 2;
        const offsetY = (1 - e) * (isTop ? -18 : 18);
        const blur = (1 - e) * 6;

        el.style.opacity = e.toFixed(3);
        el.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
        el.style.filter = blur < 0.08 ? "none" : `blur(${blur.toFixed(2)}px)`;
      });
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
  }, [isPortrait]);

  return (
    <section
      aria-label={chapter.heading}
      className="relative w-full border-t border-white/12"
    >
      {/* Desktop: Sticky full-screen image shrinking small into center, 2 staggered points above & 2 below aligned toward center */}
      <div
        ref={wrapperRef}
        className="relative hidden md:block md:h-[250vh] md:min-h-[1500px]"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#030304]">
          {/* Ambient blurred backdrop for portrait mobile shots (fades out as image shrinks) */}
          {isPortrait && frame.imageSrc ? (
            <div
              ref={ambientBgRef}
              aria-hidden="true"
              style={{ opacity: 0.35 }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={frame.imageSrc}
                alt=""
                fill
                sizes="100vw"
                className="scale-110 object-cover blur-2xl"
              />
            </div>
          ) : null}

          {/* Shrinking full-screen image stage */}
          <div
            ref={imageStageRef}
            style={{ transform: "translate3d(0, 0, 0) scale(1)" }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center origin-center will-change-transform"
          >
            <div
              className={`relative overflow-hidden bg-[#030304] shadow-[0_24px_80px_rgba(0,0,0,0.85)] ${
                isPortrait
                  ? "aspect-[9/19] h-full max-w-full"
                  : "h-full w-full"
              }`}
            >
              {frame.imageSrc ? (
                <Image
                  src={frame.imageSrc}
                  alt={`${projectTitle} — ${frame.figureLabel}`}
                  fill
                  sizes="100vw"
                  className={
                    isPortrait ? "object-contain" : "object-cover object-center"
                  }
                />
              ) : null}
            </div>
          </div>

          {/* Readability scrim when image is full-screen (fades out on shrink) */}
          <div
            ref={scrimRef}
            aria-hidden="true"
            style={{ opacity: 0.5 }}
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#030304]/80 via-transparent to-[#030304]/80"
          />

          {/* Quiet section heading pinned top-left so it does not push points down into the image */}
          <div className="pointer-events-none absolute top-6 left-8 z-20 lg:top-8 lg:left-14">
            <h2 className="font-display text-lg font-bold tracking-tight text-white">
              {chapter.heading}
            </h2>
          </div>

          {/* 3-band layout guaranteed never to collide: top 34vh | center 32vh (image) | bottom 34vh */}
          <div className="relative z-20 flex h-full w-full flex-col justify-between">
            {/* Top band: 2 points strictly above the center image */}
            <div className="mx-auto flex h-[34vh] w-full max-w-6xl flex-col justify-end px-8 pb-4 lg:px-14 lg:pb-5">
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 lg:gap-x-10 lg:gap-y-3">
                {topBullets.map((item, idx) => {
                  const isLeft = idx === 0;
                  return (
                    <div
                      key={item.label}
                      ref={(node) => {
                        bulletRefs.current[idx] = node;
                      }}
                      style={{ opacity: 0, filter: "blur(6px)" }}
                      className={`will-change-[opacity,transform,filter] ${
                        isLeft
                          ? "col-start-1 row-start-1 text-right"
                          : "col-start-2 row-start-2 text-left"
                      }`}
                    >
                      <p
                        className={`max-w-lg font-display text-sm font-semibold text-white lg:text-[15px] ${
                          isLeft ? "ml-auto" : "mr-auto"
                        }`}
                      >
                        {item.label}
                      </p>
                      <p
                        className={`mt-1 max-w-lg text-xs leading-[1.45] text-zinc-300 ${
                          isLeft ? "ml-auto" : "mr-auto"
                        }`}
                      >
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom band: 2 points strictly below the center image */}
            <div className="mx-auto flex h-[34vh] w-full max-w-6xl flex-col justify-start px-8 pt-4 lg:px-14 lg:pt-5">
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 lg:gap-x-10 lg:gap-y-3">
                {bottomBullets.map((item, idx) => {
                  const isLeft = idx === 0;
                  return (
                    <div
                      key={item.label}
                      ref={(node) => {
                        bulletRefs.current[idx + 2] = node;
                      }}
                      style={{ opacity: 0, filter: "blur(6px)" }}
                      className={`will-change-[opacity,transform,filter] ${
                        isLeft
                          ? "col-start-1 row-start-1 text-right"
                          : "col-start-2 row-start-2 text-left"
                      }`}
                    >
                      <p
                        className={`max-w-lg font-display text-sm font-semibold text-white lg:text-[15px] ${
                          isLeft ? "ml-auto" : "mr-auto"
                        }`}
                      >
                        {item.label}
                      </p>
                      <p
                        className={`mt-1 max-w-lg text-xs leading-[1.45] text-zinc-300 ${
                          isLeft ? "ml-auto" : "mr-auto"
                        }`}
                      >
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: clean vertical flow with 2 points above, image center, remaining below */}
      <div className="mx-auto max-w-7xl space-y-8 px-6 py-14 sm:px-10 md:hidden">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            {chapter.heading}
          </h2>
        </div>

        <div className="space-y-5">
          {topBullets.map((item) => (
            <div key={item.label} className="text-sm leading-relaxed text-zinc-300">
              <strong className="block font-display font-semibold text-white">
                {item.label}
              </strong>
              <span className="mt-1 block">{item.text}</span>
            </div>
          ))}
        </div>

        {frame.imageSrc ? (
          <div
            className={`relative mx-auto overflow-hidden rounded-sm bg-[#030304] ${
              isPortrait ? "aspect-[9/19] max-w-[260px]" : "aspect-[16/10] w-full"
            }`}
          >
            <Image
              src={frame.imageSrc}
              alt={`${projectTitle} — ${frame.figureLabel}`}
              fill
              sizes="100vw"
              className={isPortrait ? "object-contain" : "object-cover"}
            />
          </div>
        ) : null}

        {bottomBullets.length > 0 ? (
          <div className="space-y-5">
            {bottomBullets.map((item) => (
              <div key={item.label} className="text-sm leading-relaxed text-zinc-300">
                <strong className="block font-display font-semibold text-white">
                  {item.label}
                </strong>
                <span className="mt-1 block">{item.text}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}