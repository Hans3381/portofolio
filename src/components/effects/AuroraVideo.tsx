"use client";

import { useEffect, useRef } from "react";

export function AuroraVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) {
      video.pause();
      return;
    }

    let isVisible = true;
    let isPageVisible = document.visibilityState !== "hidden";

    const syncPlayback = () => {
      if (isVisible && isPageVisible) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);

    const onVisibility = () => {
      isPageVisible = document.visibilityState !== "hidden";
      syncPlayback();
    };
    document.addEventListener("visibilitychange", onVisibility);

    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-testid="crossing-soft-aurora"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-95"
    >
      <video
        ref={videoRef}
        src="/videos/soft-aurora.webm"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#030304_96%)]" />
    </div>
  );
}
