"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import BlurText from "@/components/effects/BlurText";
import { ContributionsShrinkStage } from "@/components/projects/ContributionsShrinkStage";
import { DiagonalClipReveal } from "@/components/projects/DiagonalClipReveal";
import {
  buildProjectGalleryCards,
  ProjectGalleryStrip,
} from "@/components/projects/ProjectGalleryStrip";
import { ScrollLyricReveal } from "@/components/projects/ScrollLyricReveal";
import { TechMarquee } from "@/components/projects/TechMarquee";
import { SurrealPlaceholder } from "@/components/ui/SurrealPlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProject } from "@/data/projectTranslations";
import type { AdjacentProjects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

interface ProjectDetailClientProps {
  readonly project: Project;
  readonly adjacent?: AdjacentProjects;
}

const DETAIL_COPY = {
  en: {
    backToIndex: "Back to Projects",
    year: "Year",
    role: "Role",
    techTools: "Tech & Tools",
    summary: "Summary",
    exploreLive: "Explore Live",
    viewOnGithub: "View on GitHub",
    previousCase: "Previous",
    nextCase: "Next",
  },
  id: {
    backToIndex: "Kembali ke Proyek",
    year: "Tahun",
    role: "Peran",
    techTools: "Teknologi & Alat",
    summary: "Ringkasan",
    exploreLive: "Lihat Situs",
    viewOnGithub: "Lihat di GitHub",
    previousCase: "Sebelumnya",
    nextCase: "Berikutnya",
  },
} as const;

export function ProjectDetailClient({
  project,
  adjacent,
}: ProjectDetailClientProps) {
  const { locale } = useLanguage();
  const copy = DETAIL_COPY[locale];
  const localized = getLocalizedProject(project, locale);
  const localizedPrev = adjacent
    ? getLocalizedProject(adjacent.previous, locale)
    : undefined;
  const localizedNext = adjacent
    ? getLocalizedProject(adjacent.next, locale)
    : undefined;

  const isHeroPortrait = localized.heroAspect === "portrait";
  const firstChapter = localized.chapters[0];
  const isFirstChapterOverview =
    firstChapter.id === "overview" || firstChapter.id === "context";
  const summaryText = isFirstChapterOverview
    ? (firstChapter.paragraphs?.[0] ?? firstChapter.body)
    : localized.subtitle;
  const visibleChapters = isFirstChapterOverview
    ? localized.chapters.slice(1)
    : localized.chapters;

  return (
    <>
      <DiagonalClipReveal key={localized.slug} slug={localized.slug} />
      <article key={`${localized.slug}-article`} className="diagonal-clip-content">
        <header className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#030304]">
          <div className="diagonal-clip-hero absolute inset-0">
            {localized.heroImageSrc ? (
              isHeroPortrait ? (
                <>
                  <Image
                    src={localized.heroImageSrc}
                    alt=""
                    aria-hidden="true"
                    fill
                    priority
                    sizes="100vw"
                    className="scale-110 object-cover opacity-35 blur-2xl"
                  />
                  <div className="relative flex h-full w-full items-center justify-center pt-24 pb-44 sm:pt-28 sm:pb-48 md:justify-end md:pr-[10%] md:pb-16 lg:pr-[14%]">
                    <div className="relative aspect-[9/19] h-[54svh] max-h-[680px] overflow-hidden rounded-sm border border-white/15 bg-[#030304]/80 shadow-[0_24px_80px_rgba(0,0,0,0.85)] md:h-[72svh]">
                      <Image
                        src={localized.heroImageSrc}
                        alt={localized.title}
                        fill
                        priority
                        sizes="(max-width: 768px) 75vw, 380px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <Image
                  src={localized.heroImageSrc}
                  alt={localized.title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-center"
                />
              )
            ) : (
              <SurrealPlaceholder
                motif={localized.heroMotif}
                figureLabel={localized.heroFigureLabel}
                title={localized.title}
                aspect="wide"
                priority
                className="h-full w-full rounded-none border-0"
              />
            )}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030304]/70 via-transparent to-[#030304]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030304] via-[#030304]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030304]/60 via-[#030304]/20 to-transparent"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-24 sm:px-10 sm:pt-28 lg:px-14">
            <Link
              href="/#works"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-zinc-200 uppercase transition-colors duration-200 hover:text-[#4ECDC4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
              {copy.backToIndex}
            </Link>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-12 sm:px-10 sm:pb-16 lg:px-14">
            <h1
              className={`font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-white drop-shadow-[0_4px_32px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-7xl xl:text-8xl ${
                isHeroPortrait ? "max-w-2xl" : "max-w-4xl"
              }`}
            >
              {localized.title}
            </h1>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="border-b border-white/12">
            <dl className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12 md:items-start">
              <div className="md:col-span-3">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                  {copy.year}
                </dt>
                <dd className="mt-2 font-mono text-sm text-white">
                  {localized.year}
                </dd>
              </div>

              <div className={localized.liveUrl ? "md:col-span-6" : "md:col-span-9"}>
                <dt className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                  {copy.role}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-zinc-100">
                  {localized.role}
                </dd>
              </div>

              {localized.liveUrl ? (
                <div className="flex md:col-span-3 md:justify-end">
                  <a
                    href={localized.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-fit items-center gap-1.5 rounded-sm bg-[#4ECDC4] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#030304] uppercase transition-colors duration-200 hover:bg-white"
                  >
                    {localized.liveUrl.includes("github.com")
                      ? copy.viewOnGithub
                      : copy.exploreLive}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                </div>
              ) : null}
            </dl>

            <div className="border-t border-white/10 py-7 sm:py-9">
              <TechMarquee items={localized.techTools} label={copy.techTools} />
            </div>
          </div>

          <ScrollLyricReveal
            key={`${localized.slug}-${locale}-lyric`}
            label={copy.summary}
            text={summaryText}
          />
        </div>

        <section aria-label="Case study chapters">
          {visibleChapters.map((chapter, index) => {
            const frame = localized.gallery[index];
            const isFramePortrait = frame?.aspect === "portrait";

            const useContributionsStage =
              chapter.id === "contributions" &&
              Boolean(frame) &&
              (chapter.bullets?.length ?? 0) >= 2;

            if (useContributionsStage && frame) {
              return (
                <ContributionsShrinkStage
                  key={chapter.id}
                  chapter={chapter}
                  frame={frame}
                  projectTitle={localized.title}
                />
              );
            }

            if (chapter.id === "details") {
              const galleryCards = buildProjectGalleryCards({
                heroImageSrc: localized.heroImageSrc,
                projectTitle: localized.title,
                gallery: localized.gallery,
              });

              return (
                <ProjectGalleryStrip
                  key={chapter.id}
                  heading={chapter.heading}
                  cards={galleryCards}
                  isPortrait={isHeroPortrait}
                />
              );
            }

            return (
              <div
                key={chapter.id}
                className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14"
              >
                <div className="grid grid-cols-1 gap-8 border-t border-white/12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {chapter.heading}
                    </h2>
                  </div>

                  <div className="space-y-6 lg:col-span-8">
                    {chapter.lead ? (
                      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                        {chapter.lead}
                      </h3>
                    ) : null}

                    {chapter.paragraphs && chapter.paragraphs.length > 0 ? (
                      <div className="space-y-4">
                        {chapter.paragraphs.map((paragraph, pIdx) => (
                          <BlurText
                            key={`${localized.slug}-${chapter.id}-${locale}-p-${pIdx}`}
                            text={paragraph}
                            effect="blur"
                            animateBy="words"
                            direction="top"
                            delay={14}
                            stepDuration={0.32}
                            blur={7}
                            distance={16}
                            className="max-w-[65ch] text-base leading-relaxed text-zinc-200"
                          />
                        ))}
                      </div>
                    ) : (
                      <BlurText
                        key={`${localized.slug}-${chapter.id}-${locale}-body`}
                        text={chapter.body}
                        effect="blur"
                        animateBy="words"
                        direction="top"
                        delay={14}
                        stepDuration={0.32}
                        blur={7}
                        distance={16}
                        className="max-w-[65ch] text-base leading-relaxed text-zinc-200"
                      />
                    )}

                    {chapter.listHeading ? (
                      <p className="max-w-[65ch] pt-2 font-display text-base font-semibold text-white">
                        {chapter.listHeading}
                      </p>
                    ) : null}

                    {chapter.bullets && chapter.bullets.length > 0 ? (
                      <ul className="max-w-[65ch] border-t border-white/10">
                        {chapter.bullets.map((item) => (
                          <li
                            key={item.label}
                            className="border-b border-white/10 py-3.5 text-sm leading-relaxed text-zinc-300 sm:text-base"
                          >
                            <strong className="font-semibold text-white">
                              {item.label}:
                            </strong>{" "}
                            {item.text}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {chapter.note ? (
                      <p className="max-w-[65ch] border-y border-[#4ECDC4]/30 py-4 text-sm leading-relaxed text-zinc-200">
                        {chapter.note}
                      </p>
                    ) : null}

                    {frame ? (
                      <figure className="space-y-3 pt-4">
                        <SurrealPlaceholder
                          motif={frame.motif}
                          imageSrc={frame.imageSrc}
                          figureLabel={frame.figureLabel}
                          title={`${localized.title} — ${frame.figureLabel}`}
                          aspect={frame.aspect}
                          fit={isFramePortrait ? "contain" : "cover"}
                          className={
                            isFramePortrait
                              ? "max-w-[280px] sm:max-w-[300px]"
                              : "w-full"
                          }
                        />
                        <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11px] leading-relaxed text-zinc-400">
                          <span className="tracking-[0.12em] text-[#4ECDC4]/85 uppercase">
                            {frame.figureLabel}
                          </span>
                          <span className="font-sans text-xs text-zinc-400">
                            {frame.caption}
                          </span>
                        </figcaption>
                      </figure>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <div className="mx-auto max-w-7xl px-6 pb-16 sm:px-10 lg:px-14">

      {localizedPrev && localizedNext ? (
        <nav
          aria-label="Adjacent projects"
          className="mt-8 grid grid-cols-1 divide-y divide-white/12 border-t border-white/12 sm:grid-cols-2 sm:divide-x sm:divide-y-0"
        >
          <Link
            href={`/projects/${localizedPrev.slug}`}
            className="group flex flex-col justify-between py-8 sm:pr-8"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase transition-colors duration-200 group-hover:text-[#4ECDC4]">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                strokeWidth={2}
              />
              {copy.previousCase}
            </span>
            <span className="mt-3 font-display text-2xl font-bold text-white transition-colors duration-200 group-hover:text-[#4ECDC4] sm:text-3xl">
              {localizedPrev.title}
            </span>
          </Link>

          <Link
            href={`/projects/${localizedNext.slug}`}
            className="group flex flex-col items-end justify-between py-8 text-right sm:pl-8"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase transition-colors duration-200 group-hover:text-[#4ECDC4]">
              {copy.nextCase}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </span>
            <span className="mt-3 font-display text-2xl font-bold text-white transition-colors duration-200 group-hover:text-[#4ECDC4] sm:text-3xl">
              {localizedNext.title}
            </span>
          </Link>
        </nav>
      ) : null}
        </div>
    </article>
    </>
  );
}
