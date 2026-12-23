"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import BlurText from "@/components/effects/BlurText";
import { SurrealPlaceholder } from "@/components/ui/SurrealPlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProject } from "@/data/projectTranslations";
import type { AdjacentProjects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

interface ProjectDetailClientProps {
  readonly project: Project;
  readonly adjacent?: AdjacentProjects;
  readonly totalLabel: string;
}

const DETAIL_COPY = {
  en: {
    backToIndex: "Back to Index",
    casePrefix: "CASE",
    year: "Year",
    role: "Role",
    techTools: "Tech / Tools",
    exploreLive: "Explore Live",
    viewOnGithub: "View on GitHub",
    chapterPrefix: "CHAPTER",
    previousCase: "Previous Case",
    nextCase: "Next Case",
  },
  id: {
    backToIndex: "Kembali ke Beranda",
    casePrefix: "KASUS",
    year: "Tahun",
    role: "Peran",
    techTools: "Teknologi & Alat",
    exploreLive: "Lihat Situs",
    viewOnGithub: "Lihat di GitHub",
    chapterPrefix: "BAB",
    previousCase: "Karya Sebelumnya",
    nextCase: "Karya Berikutnya",
  },
} as const;

export function ProjectDetailClient({
  project,
  adjacent,
  totalLabel,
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

  return (
    <article className="mx-auto max-w-7xl px-6 pb-16 pt-24 sm:px-10 sm:pt-28 lg:px-14">
      <div className="flex items-center justify-between border-b border-white/12 pb-6">
        <Link
          href="/#works"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111115] px-3.5 py-2 font-mono text-xs font-medium tracking-wider text-zinc-200 uppercase transition-colors duration-200 hover:border-[#4ECDC4] hover:text-[#4ECDC4]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          {copy.backToIndex}
        </Link>

        <span className="rounded-md border border-white/12 bg-[#111115] px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-zinc-200 uppercase">
          {copy.casePrefix} {localized.indexLabel} / {totalLabel}
        </span>
      </div>

      <header className="reveal-editorial pt-12 sm:pt-16">
        <BlurText
          key={`${localized.slug}-${locale}-eyebrow`}
          text={`${localized.category} // ${localized.year}`}
          effect="blur"
          animateBy="words"
          direction="top"
          trigger="load"
          delay={50}
          stepDuration={0.3}
          blur={6}
          distance={14}
          className="font-mono text-xs font-medium tracking-[0.18em] text-[#4ECDC4] uppercase"
        />
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
          {localized.title}
        </h1>
        <BlurText
          key={`${localized.slug}-${locale}-subtitle`}
          text={localized.subtitle}
          effect="blur"
          animateBy="words"
          direction="top"
          trigger="load"
          delay={25}
          stepDuration={0.32}
          blur={8}
          distance={18}
          className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg"
        />

        {localized.meta ? (
          <BlurText
            key={`${localized.slug}-${locale}-meta`}
            text={localized.meta}
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="load"
            delay={30}
            stepDuration={0.3}
            blur={6}
            distance={12}
            className="mt-4 inline-flex flex-wrap items-center gap-y-1 rounded-full border border-[#4ECDC4]/30 bg-[#4ECDC4]/10 px-4 py-1.5 font-mono text-xs text-[#99F6E4]"
          />
        ) : null}

        <dl className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-white/12 bg-[#111115] p-6 md:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              {copy.year}
            </dt>
            <dd className="mt-2 font-mono text-sm font-semibold text-white">
              {localized.year}
            </dd>
            {localized.liveUrl ? (
              <dd className="mt-3">
                <a
                  href={localized.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#4ECDC4] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#030304] uppercase transition-colors hover:bg-white"
                >
                  {localized.liveUrl.includes("github.com")
                    ? copy.viewOnGithub
                    : copy.exploreLive}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
              </dd>
            ) : null}
          </div>
          <div>
            <dt className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              {copy.role}
            </dt>
            <dd className="mt-2 text-sm font-medium text-white">
              {localized.role}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              {copy.techTools}
            </dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {localized.techTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-zinc-200 uppercase"
                >
                  {tool}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      <div className="reveal-editorial reveal-delay-1 mt-10">
        <SurrealPlaceholder
          motif={localized.heroMotif}
          imageSrc={localized.heroImageSrc}
          figureLabel={localized.heroFigureLabel}
          title={localized.title}
          aspect="wide"
          priority
        />
      </div>

      <section aria-label="Case study chapters" className="mt-16 space-y-12">
        {localized.chapters.map((chapter, index) => {
          const frame = localized.gallery[index];
          return (
            <div
              key={chapter.id}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-white/12 bg-[#111115] p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#4ECDC4] uppercase">
                  {copy.chapterPrefix} {chapter.index}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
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
                        className="max-w-2xl text-base leading-relaxed text-zinc-200"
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
                    className="max-w-2xl text-base leading-relaxed text-zinc-200"
                  />
                )}

                {chapter.listHeading ? (
                  <BlurText
                    key={`${localized.slug}-${chapter.id}-${locale}-list-heading`}
                    text={chapter.listHeading}
                    effect="blur"
                    animateBy="words"
                    direction="top"
                    delay={30}
                    stepDuration={0.3}
                    blur={6}
                    distance={14}
                    className="max-w-2xl pt-2 font-display text-base font-semibold text-[#4ECDC4]"
                  />
                ) : null}

                {chapter.bullets && chapter.bullets.length > 0 ? (
                  <ul className="max-w-2xl space-y-3 border-l border-[#4ECDC4]/30 pl-4">
                    {chapter.bullets.map((item) => (
                      <li
                        key={item.label}
                        className="text-sm leading-relaxed text-zinc-300 sm:text-base"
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
                  <div className="max-w-2xl rounded-xl border border-[#4ECDC4]/35 bg-[#4ECDC4]/[0.07] p-4 text-sm leading-relaxed text-[#CCFBF1]">
                    <BlurText
                      key={`${localized.slug}-${chapter.id}-${locale}-note`}
                      text={chapter.note}
                      effect="blur"
                      animateBy="words"
                      direction="top"
                      delay={18}
                      stepDuration={0.32}
                      blur={6}
                      distance={14}
                    />
                  </div>
                ) : null}

                {frame ? (
                  <figure className="space-y-3 pt-2">
                    <SurrealPlaceholder
                      motif={frame.motif}
                      imageSrc={frame.imageSrc}
                      figureLabel={frame.figureLabel}
                      title={`${localized.title} — ${frame.figureLabel}`}
                      aspect={frame.aspect}
                      className={frame.aspect === "portrait" ? "max-w-md" : "w-full"}
                    />
                    <figcaption>
                      <BlurText
                        key={`${localized.slug}-${frame.id}-${locale}-caption`}
                        text={frame.caption}
                        effect="blur"
                        animateBy="words"
                        direction="top"
                        delay={25}
                        stepDuration={0.3}
                        blur={6}
                        distance={12}
                        className="font-mono text-xs text-zinc-400"
                      />
                    </figcaption>
                  </figure>
                ) : null}
              </div>
            </div>
          );
        })}
      </section>

      {localizedPrev && localizedNext ? (
        <nav
          aria-label="Adjacent projects"
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${localizedPrev.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-white/12 bg-[#111115] p-6 transition-colors duration-200 hover:border-[#4ECDC4]/55 hover:bg-[#16161B]"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase group-hover:text-[#4ECDC4]">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                strokeWidth={2}
              />
              {copy.previousCase} ({localizedPrev.indexLabel})
            </span>
            <span className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              {localizedPrev.title}
            </span>
          </Link>

          <Link
            href={`/projects/${localizedNext.slug}`}
            className="group flex flex-col items-end justify-between rounded-xl border border-white/12 bg-[#111115] p-6 text-right transition-colors duration-200 hover:border-[#4ECDC4]/55 hover:bg-[#16161B]"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase group-hover:text-[#4ECDC4]">
              {copy.nextCase} ({localizedNext.indexLabel})
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </span>
            <span className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              {localizedNext.title}
            </span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
