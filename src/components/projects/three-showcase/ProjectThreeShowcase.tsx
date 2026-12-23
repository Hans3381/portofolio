"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import BlurText from "@/components/effects/BlurText";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProject } from "@/data/projectTranslations";
import type { Project } from "@/types/portfolio";
import {
  createShowcaseRenderer,
  type ShowcaseRendererHandle,
  wrapIndex,
} from "./renderer";

export interface ProjectThreeShowcaseProps {
  readonly projects: readonly Project[];
  readonly children?: ReactNode;
}

export function ProjectThreeShowcase({
  projects,
  children,
}: ProjectThreeShowcaseProps) {
  const router = useRouter();
  const { locale } = useLanguage();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<ShowcaseRendererHandle | null>(null);
  const manualOffsetRef = useRef(0);
  const currentScrollRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const localizedProjects = useMemo(
    () => projects.map((proj) => getLocalizedProject(proj, locale)),
    [projects, locale],
  );
  const localizedProjectsRef = useRef(localizedProjects);

  const safeIndex = wrapIndex(
    activeIndex,
    Math.max(1, localizedProjects.length),
  );
  const activeProject = localizedProjects[safeIndex];

  const scrollToProject = (idx: number) => {
    const count = projects.length;
    if (count === 0) return;
    const currentNorm = wrapIndex(Math.round(currentScrollRef.current), count);
    let diff = wrapIndex(idx, count) - currentNorm;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    manualOffsetRef.current += diff;
    setActiveIndex(wrapIndex(idx, count));
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const handle = createShowcaseRenderer({
      container,
      projects,
      initialLocalizedProjects: localizedProjectsRef.current,
      manualOffsetRef,
      currentScrollRef,
      onActiveIndexChange: setActiveIndex,
      onSelectSlug: (slug) => router.push(`/projects/${slug}`),
    });
    rendererRef.current = handle;

    return () => {
      rendererRef.current = null;
      handle?.dispose();
    };
  }, [projects, router]);

  useEffect(() => {
    localizedProjectsRef.current = localizedProjects;
    rendererRef.current?.updateTextures(localizedProjects);
  }, [localizedProjects]);

  if (!activeProject) {
    return null;
  }

  return (
    <div className="relative h-screen min-h-[680px]">
      <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden">
        {children}

        <div
          ref={mountRef}
          data-testid="three-projects-canvas"
          aria-label="Interactive Three.js curved rotating project showcase"
          className="relative z-10 h-full w-full"
        >
          <div className="flex h-full items-center justify-center p-8 text-center text-sm text-zinc-300">
            {activeProject.title} — {activeProject.subtitle}
          </div>
        </div>

        <div className="pointer-events-none absolute top-8 left-6 z-20 sm:top-10 sm:left-10 lg:left-14">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {locale === "id" ? "Proyek" : "Project"}
          </h2>
        </div>

        <div
          aria-label="Project list"
          className="absolute bottom-7 left-6 z-20 flex max-w-[260px] flex-col gap-1 sm:bottom-9 sm:left-10 sm:max-w-[300px] lg:left-14"
        >
          {projects.map((proj, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => scrollToProject(idx)}
                className={`w-fit cursor-pointer rounded px-2 py-0.5 text-left font-display text-sm transition-colors sm:text-base ${
                  isSelected
                    ? "bg-[#4ECDC4] font-semibold text-[#030304]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {proj.title}
              </button>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex justify-center px-6 sm:bottom-9">
          <BlurText
            key={`${activeProject.slug}-${locale}`}
            text={activeProject.subtitle}
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={25}
            stepDuration={0.3}
            blur={8}
            distance={16}
            className="max-w-md justify-center text-center text-xs leading-relaxed text-zinc-300 sm:text-sm"
          />
        </div>
      </div>
    </div>
  );
}
