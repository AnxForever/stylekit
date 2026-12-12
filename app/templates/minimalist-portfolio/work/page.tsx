import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  CONTACT_HREF,
  PORTFOLIO_PROJECTS,
  projectHref,
} from "../_data";

export const metadata: Metadata = {
  title: "Work",
  description: "The full project index: brand identity, product design, typography, and motion work.",
};

const YEARS = Array.from(new Set(PORTFOLIO_PROJECTS.map((project) => project.year)));

export default function PortfolioWorkPage() {
  return (
    <TemplateChrome active="work">
      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <section className="border-b-2 border-black px-4 md:px-8 lg:px-16 pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start gap-4 mb-6">
            <span className="inline-block w-4 h-4 bg-[#ff3366] mt-1 shrink-0" />
            <p className="text-sm font-medium tracking-widest uppercase text-gray-500">
              Selected Work
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[96px] font-black tracking-tighter leading-[0.93] mb-8 md:mb-12">
            Every project,
            <br />
            <span className="relative inline-block">
              in order
              <span className="absolute -bottom-2 left-0 w-full h-[6px] bg-[#ff3366]" />
            </span>
            .
          </h1>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <p className="text-base md:text-lg text-gray-500 max-w-lg leading-relaxed">
              Brand systems, product interfaces, type specimens, and motion work. Open any entry
              for the brief, the role I played, and what the project changed.
            </p>
            <p className="text-xs text-gray-400 tracking-widest uppercase shrink-0">
              {PORTFOLIO_PROJECTS.length} projects
            </p>
          </div>
        </div>
      </section>

      {/* ── Index ───────────────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 lg:px-16 py-14 md:py-20">
        <div className="max-w-6xl mx-auto space-y-14">
          {YEARS.map((year) => {
            const yearProjects = PORTFOLIO_PROJECTS.filter(
              (project) => project.year === year
            );

            return (
              <div key={year}>
                <div className="flex items-baseline justify-between border-b-2 border-black pb-4 mb-2">
                  <p className="text-xs font-semibold tracking-widest uppercase text-gray-500">
                    {year}
                  </p>
                  <p className="text-xs text-gray-400">
                    {yearProjects.length} {yearProjects.length === 1 ? "project" : "projects"}
                  </p>
                </div>

                <div className="divide-y divide-black/10">
                  {yearProjects.map((project) => (
                    <Link
                      key={project.id}
                      href={projectHref(project.slug)}
                      className="group flex items-center gap-4 md:gap-6 py-5 md:py-6 px-2 -mx-2 hover:bg-black hover:text-white transition-colors duration-200"
                    >
                      <span className="text-xs font-semibold text-gray-400 group-hover:text-gray-500 w-7 shrink-0">
                        {project.num}
                      </span>

                      <span
                        className={`shrink-0 w-6 h-6 border-2 border-black group-hover:border-white ${project.color} transition-all duration-200`}
                      />

                      <div className="flex-1 min-w-0">
                        <span className="block text-lg md:text-2xl font-bold tracking-tight leading-tight truncate">
                          {project.title}
                        </span>
                        <span className="block text-xs text-gray-500 group-hover:text-gray-400 mt-0.5">
                          {project.category}
                        </span>
                      </div>

                      <span className="hidden sm:block text-xs font-semibold uppercase tracking-wide text-gray-400 group-hover:text-gray-500 shrink-0">
                        {project.tags[0]}
                      </span>

                      <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Contact strip ───────────────────────────────────────────────────── */}
      <section className="border-t-2 border-black px-4 md:px-8 lg:px-16 py-12 md:py-16">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-lg md:text-2xl font-bold tracking-tight max-w-md">
            Working on something in this territory? I take on a small number of projects each
            quarter.
          </p>
          <Link
            href={CONTACT_HREF}
            className="shrink-0 px-6 py-3 bg-black text-white border-2 border-black text-sm font-semibold hover:bg-[#ff3366] hover:border-[#ff3366] transition-colors duration-200"
          >
            Start a project
          </Link>
        </div>
      </section>
    </TemplateChrome>
  );
}
