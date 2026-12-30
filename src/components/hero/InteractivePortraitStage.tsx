"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import BlurText from "@/components/effects/BlurText";
import ParticleImage from "@/components/effects/particle-image/ParticleImage";

interface InteractivePortraitStageProps {
  readonly pointerOffset: { readonly x: number; readonly y: number };
}

export function InteractivePortraitStage({
  pointerOffset,
}: InteractivePortraitStageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);
  const portraitAnchorRef = useRef<HTMLDivElement | null>(null);

  const activateHover = () => {
    setIsHovered(true);
    setHoverCount((count) => count + 1);
  };

  const toggleHover = () => {
    const next = !isHovered;
    setIsHovered(next);
    if (next) {
      setHoverCount((count) => count + 1);
    }
  };

  const nx = pointerOffset.x;
  const ny = pointerOffset.y;

  return (
    <div
      data-testid="portrait-stage"
      data-hovered={isHovered ? "true" : "false"}
      onPointerEnter={activateHover}
      onPointerLeave={() => setIsHovered(false)}
      onClick={toggleHover}
      role="button"
      tabIndex={0}
      aria-label="Interactive particle portrait of Raihan Ata Putra — hover or tap to assemble"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleHover();
        }
      }}
      className="group relative mx-auto flex h-[430px] w-full max-w-[540px] cursor-pointer select-none items-end justify-center sm:h-[510px] lg:h-[570px]"
      style={{ perspective: "1100px" }}
    >
      {/* Tulisan besar "RAIHAN" di belakang foto menggunakan efek BlurText React Bits saat di-hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 z-[5] flex w-[140vw] max-w-[1920px] justify-center overflow-hidden transition-opacity duration-500 ease-out ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: `translate3d(calc(-50% + ${nx * -12}px), calc(-50% + ${ny * -8}px), 0px)`,
        }}
      >
        <BlurText
          key={hoverCount}
          text="RAIHAN"
          effect="blur"
          animateBy="letters"
          direction="top"
          staggerFrom="center"
          trigger="load"
          delay={80}
          stepDuration={0.5}
          blur={14}
          distance={45}
          className="justify-center whitespace-nowrap font-display text-[clamp(5.5rem,23vw,22rem)] font-bold leading-none tracking-[-0.04em] text-white/20 uppercase select-none"
        />
      </div>
      {/* Pedestal Disc (3D Depth Layer 1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-1/2 h-[138px] w-[90%] -translate-x-1/2 rounded-[50%] border border-white/20 bg-[radial-gradient(ellipse_at_50%_38%,#1f232a_0%,#0e0f13_64%,#030304_100%)] shadow-[0_28px_70px_rgba(0,0,0,0.95),0_0_55px_rgba(78,205,196,0.16)] transition-transform duration-150 ease-out sm:h-[160px]"
        style={{
          transform: `translate3d(${nx * 10}px, ${ny * 6}px, 0px) rotateX(${62 - ny * 5}deg) rotateY(${nx * 8}deg)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[40px] left-1/2 h-[106px] w-[80%] -translate-x-1/2 rounded-[50%] border border-[#4ECDC4]/35 transition-transform duration-150 ease-out sm:bottom-[48px] sm:h-[122px]"
        style={{
          transform: `translate3d(${nx * 12}px, ${ny * 7}px, 14px) rotateX(${62 - ny * 5}deg) rotateY(${nx * 8}deg)`,
        }}
      />

      {/* Shared bottom-aligned portrait wrapper so particle home box and subtle detail overlay match 1:1 */}
      <div
        className="pointer-events-none absolute bottom-[44px] left-1/2 top-0 z-10 w-full -translate-x-1/2 transition-transform duration-150 ease-out sm:bottom-[52px]"
        style={{
          transform: `translate3d(${nx * 18}px, ${ny * 10}px, 40px)`,
        }}
      >
        {/* Area kanvas partikel diperluas ke atas/bawah/kiri/kanan agar lengkungan ∞ tidak terpotong garis border.
            Posisi foto tetap dikunci ke portraitAnchorRef sehingga ukuran & posisi foto saat hover tidak ikut bergeser. */}
        <div
          aria-hidden="true"
          className="absolute top-[-220px] bottom-[-180px] left-[-120%] w-[340%] sm:left-[-160%] sm:w-[420%]"
        >
          <ParticleImage
            image="/images/raihan-portrait.webp"
            assembled={isHovered}
            anchorRef={portraitAnchorRef}
            // Persentase tinggi bagian bawah foto yang tetap menjadi partikel saat hover (0.1 = 10%)
            bottomScatterRatio={0.1}
            // Kecepatan gerak partikel logo ∞ & debu bawah (makin kecil = makin lambat & tenang)
            windSpeed={0.07}
            resolution={195}
            particleSize={2.8}
            particleOpacity={0.96}
            cursorInteraction
          />
        </div>

        {/* Subtle crisp detail overlay on hover ONLY for top 84–90%, delayed so particles arrive first */}
        <div
          ref={portraitAnchorRef}
          className={`absolute bottom-0 left-1/2 h-[90%] aspect-square -translate-x-1/2 transition-opacity ease-out ${
            isHovered
              ? "opacity-40 delay-[900ms] duration-[2200ms]"
              : "opacity-0 delay-0 duration-700"
          }`}
          style={{
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 84%, transparent 90%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 84%, transparent 90%)",
          }}
        >
          <Image
            src="/images/raihan-portrait.webp"
            alt="Portrait of Raihan Ata Putra"
            fill
            priority
            sizes="(max-width: 640px) 348px, (max-width: 1024px) 412px, 466px"
            className="object-cover object-top mix-blend-screen"
          />
        </div>
      </div>
    </div>
  );
}
