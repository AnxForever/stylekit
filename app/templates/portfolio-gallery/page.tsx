"use client";

import { useState } from "react";
import { ChevronRight, Grid3X3, LayoutList } from "lucide-react";

import { ProjectCard, ProjectRow } from "./_components/project-card";
import { TemplateChrome } from "./_components/template-chrome";
import {
  FILTER_CATEGORIES,
  PROJECTS,
  SITE,
  type FilterCategory,
  type ViewMode,
} from "./_data";

export default function PortfolioGalleryTemplate() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <TemplateChrome active="home">
      {/* ───── Hero ───── */}
      <section className="py-20 md:py-32 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-5">
                {SITE.eyebrow}
              </p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
                Selected
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
                  Works
                </span>
              </h1>
            </div>
            <div className="md:text-right max-w-sm md:pb-2">
              {/* Project count badge */}
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white/60 mb-4">
                <span className="text-violet-400 font-bold">{PROJECTS.length}</span>
                Projects
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
              <p className="text-sm text-white/40 leading-relaxed">
                {SITE.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Filter bar ───── */}
      <section className="px-4 md:px-8 pb-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {FILTER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm rounded-full font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-white text-black"
                    : "bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span
                    className={`ml-1.5 text-xs ${
                      activeCategory === cat ? "text-black/50" : "text-white/30"
                    }`}
                  >
                    {PROJECTS.filter((p) => p.category === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex gap-1 bg-white/5 rounded-lg p-1 border border-white/10 self-start sm:self-auto">
            <button
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === "grid"
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`p-2 rounded-md transition-all duration-200 ${
                viewMode === "list"
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Results count */}
        <div className="max-w-7xl mx-auto mt-4">
          <p className="text-xs text-white/25 font-mono">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </p>
        </div>
      </section>

      {/* ───── Project Grid / List ───── */}
      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          {viewMode === "grid" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              {/* List header */}
              <div className="hidden md:flex items-center gap-6 px-6 py-2 text-xs uppercase tracking-widest text-white/20 font-medium mb-2">
                <div className="w-10 md:w-12 shrink-0" />
                <span className="w-6 shrink-0">#</span>
                <span className="flex-1">Project</span>
                <span className="shrink-0 w-28 text-center">Category</span>
                <span className="w-12 text-right shrink-0">Year</span>
                <span className="w-4 shrink-0" />
              </div>
              <div className="border-t border-white/5 mb-2" />
              {filteredProjects.map((project) => (
                <ProjectRow key={project.id} project={project} />
              ))}
            </div>
          )}

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-24">
              <p className="text-white/20 text-lg">
                No projects in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </TemplateChrome>
  );
}
