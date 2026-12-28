"use client";

import { useEffect, useState } from "react";

interface DiagonalClipRevealProps {
  readonly slug: string;
}

const REVEAL_CLEANUP_MS = 960;

export function DiagonalClipReveal({ slug }: DiagonalClipRevealProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) {
      const frame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(frame);
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, REVEAL_CLEANUP_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [slug]);

  if (!visible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="diagonal-clip-reveal"
      data-slug={slug}
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div className="diagonal-clip-shutter absolute inset-0 bg-[#030304]" />
      <div className="diagonal-clip-blade absolute inset-0 bg-[#4ECDC4]" />
    </div>
  );
}