import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectDetailClient } from "@/components/projects/ProjectDetailClient";
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
} from "@/data/projects";

interface ProjectDetailPageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} (${project.year})`,
    description: project.summary,
  };
}

function ProjectDetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-7xl px-6 pb-16 pt-24 sm:px-10 sm:pt-28 lg:px-14"
    >
      <div className="h-3 w-32 animate-pulse rounded bg-white/10" />
      <div className="mt-5 h-14 w-3/4 max-w-xl animate-pulse rounded bg-white/15 sm:h-16" />
      <div className="mt-6 h-5 w-full max-w-2xl animate-pulse rounded bg-white/10" />

      <div className="mt-12 grid grid-cols-1 gap-6 rounded-xl border border-white/12 bg-[#111115] p-6 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="space-y-2.5">
            <div className="h-2.5 w-16 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-28 animate-pulse rounded bg-white/15" />
          </div>
        ))}
      </div>

      <div className="mt-12 aspect-[16/10] w-full animate-pulse rounded-xl border border-white/12 bg-[#111115]" />
    </div>
  );
}

async function ProjectDetailContent({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const adjacent = getAdjacentProjects(project.slug);
  const totalLabel = String(getAllProjects().length).padStart(2, "0");

  return (
    <ProjectDetailClient
      project={project}
      adjacent={adjacent}
      totalLabel={totalLabel}
    />
  );
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
