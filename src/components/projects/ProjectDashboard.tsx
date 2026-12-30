"use client";

import { useEffect, useState } from "react";
import { AuroraVideo } from "@/components/effects/AuroraVideo";
import { getAllProjects } from "@/data/projects";
import { ProjectThreeShowcase } from "./three-showcase/ProjectThreeShowcase";

export function ProjectDashboard() {
  const projects = getAllProjects();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Mount once during initial idle time (NOT mid-scroll) so scrolling into #works never hitches
    const timer = window.setTimeout(() => {
      setMounted(true);
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="works"
      aria-label="Project showcase"
      className="relative"
    >
      {mounted ? (
        <ProjectThreeShowcase projects={projects}>
          <AuroraVideo />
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
