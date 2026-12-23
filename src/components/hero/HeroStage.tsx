"use client";

import { useRef, useState } from "react";
import { InteractivePortraitStage } from "@/components/hero/InteractivePortraitStage";

export function HeroStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pointerOffset, setPointerOffset] = useState<{
    readonly x: number;
    readonly y: number;
  }>({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    setPointerOffset({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handlePointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden border-b border-white/10 pt-20 sm:pt-24"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 pb-8 sm:px-10 lg:px-14">
        <div className="reveal-editorial flex w-full justify-center">
          <InteractivePortraitStage pointerOffset={pointerOffset} />
        </div>
      </div>
    </section>
  );
}
