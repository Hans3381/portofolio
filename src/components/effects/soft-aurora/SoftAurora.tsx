"use client";

import { useEffect, useRef, useState } from "react";
import { createSoftAuroraRenderer } from "./renderer";
import "./SoftAurora.css";
import type { NormalizedAuroraSettings, SoftAuroraProps } from "./types";
import { normalizeAuroraSettings } from "./utils";

export type { SoftAuroraProps } from "./types";

export default function SoftAurora(props: SoftAuroraProps) {
  const { className = "", style } = props;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const [generation, setGeneration] = useState(0);

  const settings = normalizeAuroraSettings(props);
  const settingsRef = useRef<NormalizedAuroraSettings>(settings);

  useEffect(() => {
    settingsRef.current = settings;
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const renderer = createSoftAuroraRenderer({
      container,
      canvas,
      settingsRef,
      skipIntro: generation > 0,
      onContextRestored: () => setGeneration((value) => value + 1),
    });
    if (!renderer) return;

    wakeRef.current = renderer.wake;

    return () => {
      wakeRef.current = null;
      renderer.dispose();
    };
  }, [generation]);

  return (
    <div
      ref={containerRef}
      className={`soft-aurora${className ? ` ${className}` : ""}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="soft-aurora__canvas"
        aria-hidden="true"
      />
    </div>
  );
}
