"use client";

import { useEffect, useRef, useState } from "react";
import SoftAurora from "@/components/effects/soft-aurora/SoftAurora";
import { getAllProjects } from "@/data/projects";
import { ProjectThreeShowcase } from "./three-showcase/ProjectThreeShowcase";

export function ProjectDashboard() {
  const projects = getAllProjects();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldMount) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <section
      id="works"
      ref={sectionRef}
      aria-label="Project showcase"
      className="relative"
    >
      {shouldMount ? (
        <ProjectThreeShowcase projects={projects}>
          <div
            aria-hidden="true"
            data-testid="crossing-soft-aurora"
            className="pointer-events-none absolute inset-0 z-0 opacity-90"
          >
            <SoftAurora
              speed={0.6}
              scale={1.4}
              brightness={1.15}
              color1="#4ECDC4"
              color2="#0EA5E9"
              bandHeight={0.5}
              bandSpread={1.35}
              noiseFrequency={2.2}
              noiseAmplitude={0.75}
              tilt={22}
              curve={0.1}
              enableMouseInteraction
              mouseInfluence={0.25}
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#030304_96%)]" />
          </div>
        </ProjectThreeShowcase>
      ) : (
        <div
          aria-hidden="true"
          className="h-screen min-h-[680px] w-full bg-[#030304]"
        />
      )}
    </section>
  );
}