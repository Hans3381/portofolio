"use client";

import { useEffect, useRef, useState } from "react";
import { isGateBlocking, markHeroReady } from "@/lib/heroReady";
import { createParticleImageRenderer } from "./renderer";
import { samplePortraitParticles } from "./sampleImage";
import type { ParticleImageProps, SampledParticleData } from "./types";

export type { ParticleImageProps } from "./types";

export default function ParticleImage({
  image,
  assembled = false,
  anchorRef,
  bottomScatterRatio = 0.1,
  windSpeed = 0.07,
  resolution = 190,
  particleSize = 2.6,
  particleOpacity = 0.95,
  dpr = 2,
  cursorInteraction = true,
  className = "",
  style,
}: ParticleImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [data, setData] = useState<SampledParticleData | null>(null);
  const [generation, setGeneration] = useState(0);

  const stateRef = useRef({
    assembled,
    windSpeed,
    particleSize,
    particleOpacity,
    dpr,
    cursorInteraction,
  });

  useEffect(() => {
    stateRef.current = {
      assembled,
      windSpeed,
      particleSize,
      particleOpacity,
      dpr,
      cursorInteraction,
    };
  }, [assembled, windSpeed, particleSize, particleOpacity, dpr, cursorInteraction]);

  useEffect(() => {
    let active = true;
    const startSampling = () => {
      samplePortraitParticles(image, resolution, bottomScatterRatio).then(
        (sampled) => {
          if (!active) return;
          if (sampled) {
            setData(sampled);
          } else {
            markHeroReady();
          }
        },
      );
    };

    // Defer CPU pixel sampling slightly while SnakeGate starts animating so first ticks never stall
    const delayMs = isGateBlocking() ? 220 : 0;
    const timer = window.setTimeout(startSampling, delayMs);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [image, resolution, bottomScatterRatio]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !data) return;

    const handle = createParticleImageRenderer({
      container,
      canvas,
      anchorRef,
      data,
      stateRef,
      onContextRestored: () => setGeneration((value) => value + 1),
    });

    if (!handle) {
      markHeroReady();
    }

    return () => {
      handle?.dispose();
    };
  }, [anchorRef, data, generation]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full ${className}`.trim()}
      style={style}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />
    </div>
  );
}
