"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) return;

    const lenis = new Lenis({
      // Kehalusan inersia scroll (makin kecil makin halus & melayang, contoh: 0.04–0.1)
      lerp: 0.06,
      // Jarak tiap putaran scroll mouse (makin kecil = pengguna harus scroll lebih banyak)
      wheelMultiplier: 0.52,
      // Jarak geser di layar sentuh / mobile
      touchMultiplier: 0.8,
      smoothWheel: true,
      anchors: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}
