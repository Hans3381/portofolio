import { describe, expect, it } from "vitest";
import { getLocalizedProject } from "@/data/projectTranslations";
import {
  filterProjectsByCategory,
  getAdjacentProjects,
  getAllProjects,
  getCategoryCounts,
  getProjectBySlug,
  PROJECT_CATEGORIES,
} from "@/data/projects";

describe("portfolio data & helpers", () => {
  it("provides unique slugs and required placeholder structures for every project", () => {
    const projects = getAllProjects();
    expect(projects.length).toBeGreaterThanOrEqual(1);

    const slugs = new Set(projects.map((project) => project.slug));
    expect(slugs.size).toBe(projects.length);

    for (const project of projects) {
      expect(project.chapters.length).toBe(3);
      expect(project.gallery.length).toBeGreaterThanOrEqual(1);
      expect(project.techTools.length).toBeGreaterThanOrEqual(1);
      expect(project.heroFigureLabel.length).toBeGreaterThan(0);
    }
  });

  it("resolves projects by slug and returns undefined for missing slugs", () => {
    const first = getAllProjects()[0];
    expect(first).toBeDefined();
    if (!first) return;

    expect(getProjectBySlug(first.slug)?.title).toBe(first.title);
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();
  });

  it("filters projects by category and computes accurate category counts", () => {
    const all = filterProjectsByCategory("All");
    const counts = getCategoryCounts();

    expect(counts.All).toBe(all.length);

    let sum = 0;
    for (const category of PROJECT_CATEGORIES) {
      const subset = filterProjectsByCategory(category);
      expect(subset.length).toBe(counts[category]);
      expect(subset.every((item) => item.category === category)).toBe(true);
      sum += subset.length;
    }
    expect(sum).toBe(all.length);
  });

  it("wraps adjacent project navigation cleanly at boundaries", () => {
    const projects = getAllProjects();
    const first = projects[0];
    const last = projects[projects.length - 1];
    expect(first).toBeDefined();
    expect(last).toBeDefined();
    if (!first || !last) return;

    const firstAdjacent = getAdjacentProjects(first.slug);
    expect(firstAdjacent?.previous.slug).toBe(last.slug);
    expect(firstAdjacent?.next.slug).toBe(projects[1]?.slug);

    const lastAdjacent = getAdjacentProjects(last.slug);
    expect(lastAdjacent?.next.slug).toBe(first.slug);
    expect(getAdjacentProjects("unknown")).toBeUndefined();
  });

  it("provides Indonesian translations matching chapter counts for every project", () => {
    for (const project of getAllProjects()) {
      const en = getLocalizedProject(project, "en");
      const id = getLocalizedProject(project, "id");
      expect(en.title).toBe(project.title);
      expect(id.chapters.length).toBe(project.chapters.length);
      expect(id.gallery.length).toBe(project.gallery.length);
      expect(id.subtitle).not.toBe(en.subtitle);
    }
  });
});
