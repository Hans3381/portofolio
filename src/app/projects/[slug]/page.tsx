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
    <div aria-hidden="true">
      <div className="relative flex min-h-[100svh] w-full flex-col justify-between bg-[#030304]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-24 sm:px-10 sm:pt-28 lg:px-14">
          <div className="h-3 w-28 animate-pulse bg-white/10" />
        </div>
        <div className="mx-auto w-full max-w-7xl px-6 pb-12 sm:px-10 sm:pb-16 lg:px-14">
          <div className="h-16 w-3/4 max-w-2xl animate-pulse bg-white/15 sm:h-20" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-16 sm:px-10 lg:px-14">
        <div className="border-b border-white/12">
          <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-12">
            <div className="space-y-2 md:col-span-3">
              <div className="h-2.5 w-10 animate-pulse bg-white/10" />
              <div className="h-4 w-16 animate-pulse bg-white/15" />
            </div>
            <div className="space-y-2 md:col-span-9">
              <div className="h-2.5 w-12 animate-pulse bg-white/10" />
              <div className="h-4 w-48 animate-pulse bg-white/15" />
            </div>
          </div>
          <div className="border-t border-white/10 py-8">
            <div className="h-8 w-full animate-pulse bg-white/10" />
          </div>
        </div>
      </div>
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

  return (
    <ProjectDetailClient
      project={project}
      adjacent={adjacent}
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
