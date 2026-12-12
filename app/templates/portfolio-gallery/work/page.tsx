"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

import { ProjectCard } from "../_components/project-card";
import { TemplateChrome } from "../_components/template-chrome";
import {
  FILTER_CATEGORIES,
  PROJECTS,
  type FilterCategory,
} from "../_data";

export default function PortfolioGalleryWorkPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <TemplateChrome active="work">
      {/* ───── Hero ───── */}
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-5">
                Portfolio — Full Index
              </p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
                All
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
                  Work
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
                The complete archive: identity systems, product interfaces,
                full-stack builds, and motion work from 2023 to today.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Filter bar ───── */}
      <section className="px-4 md:px-8 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {FILTER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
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

          {/* Results count */}
          <div className="mt-4">
            <p className="text-xs text-white/25 font-mono">
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
          </div>
        </div>
      </section>

      {/* ───── Project Grid ───── */}
      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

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
