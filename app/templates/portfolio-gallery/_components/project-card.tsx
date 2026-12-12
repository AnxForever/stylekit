import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  CATEGORY_COLORS,
  getProjectHref,
  type Category,
  type Project,
} from "../_data";

/** Category-keyed CSS art layered over each project's gradient. */
export function ProjectArt({ project }: { project: Pick<Project, "id" | "category"> }) {
  const seed = Number.parseInt(project.id, 10) % 3;
  const drift = seed === 0 ? "left-[18%]" : seed === 1 ? "left-[34%]" : "left-[50%]";
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {project.category === "Design" && (
        <>
          <span className={`absolute top-[22%] ${drift} h-[38%] w-[28%] rounded-full bg-white/15`} />
          <span className="absolute top-[36%] left-[40%] h-[36%] w-[26%] rounded-full bg-black/20" />
          <span className="absolute inset-x-[12%] top-1/2 h-px bg-white/30" />
          <span className="absolute inset-y-[16%] left-1/2 w-px bg-white/20" />
        </>
      )}
      {project.category === "Development" && (
        <div className="absolute inset-x-[16%] inset-y-[20%] rounded-lg border border-white/25 bg-black/25">
          <div className="flex items-center gap-1.5 border-b border-white/15 px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          </div>
          <div className="space-y-2 p-3">
            <span className="block h-1.5 w-3/4 rounded bg-white/30" />
            <span className={`block h-1.5 rounded bg-white/20 ${seed === 0 ? "w-1/2" : "w-2/3"}`} />
            <span className="block h-1.5 w-1/3 rounded bg-white/40" />
          </div>
        </div>
      )}
      {project.category === "Branding" && (
        <>
          <span className="absolute left-1/2 top-[24%] aspect-square h-[32%] -translate-x-1/2 rounded-full border-2 border-white/40" />
          <span className="absolute left-1/2 top-[63%] h-1 w-[26%] -translate-x-1/2 bg-white/40" />
          <span className="absolute left-1/2 top-[71%] h-1 w-[16%] -translate-x-1/2 bg-white/25" />
        </>
      )}
      {project.category === "Motion" && (
        <>
          <span className="absolute left-[28%] top-[28%] aspect-square h-[42%] rounded-full border-2 border-dashed border-white/30" />
          <span className="absolute left-[36%] top-[22%] aspect-square h-[42%] rounded-full border border-white/20" />
          <span className="absolute left-[16%] top-[60%] h-0.5 w-[52%] -rotate-12 bg-gradient-to-r from-white/50 to-transparent" />
        </>
      )}
    </div>
  );
}

export function CategoryBadge({ category }: { category: Category }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs rounded-md font-medium ${CATEGORY_COLORS[category]}`}
    >
      {category}
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={getProjectHref(project.slug)}
      className="group block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-2xl"
    >
      {/* Color block */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
        <div
          className={`absolute inset-0 ${project.color} transition-transform duration-500 group-hover:scale-105`}
        />
        <ProjectArt project={project} />
        {/* Large initial */}
        <span className="absolute inset-0 flex items-center justify-center text-[7rem] font-black text-white/10 select-none leading-none">
          {project.title[0]}
        </span>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex items-center gap-2 text-white font-semibold text-sm bg-white/10 border border-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            View Project
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
        {/* Project number */}
        <span className="absolute top-4 left-4 text-xs font-mono text-white/40">
          {project.id}
        </span>
        {/* Year chip */}
        <span className="absolute top-4 right-4 text-xs font-mono bg-black/30 backdrop-blur-sm text-white/60 px-2 py-0.5 rounded-full border border-white/10">
          {project.year}
        </span>
      </div>

      {/* Card footer */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors leading-snug">
            {project.title}
          </h3>
          <div className="mt-1.5">
            <CategoryBadge category={project.category} />
          </div>
        </div>
        <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors mt-0.5 shrink-0" />
      </div>
    </Link>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={getProjectHref(project.slug)}
      className="group w-full flex items-center gap-4 md:gap-6 px-4 md:px-6 py-4 rounded-xl hover:bg-white/5 transition-colors text-left border border-transparent hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      {/* Color swatch */}
      <div
        className={`relative w-10 h-10 md:w-12 md:h-12 rounded-lg shrink-0 overflow-hidden ${project.color}`}
      >
        <ProjectArt project={project} />
      </div>

      {/* Number */}
      <span className="hidden md:block font-mono text-xs text-white/30 w-6 shrink-0">
        {project.id}
      </span>

      {/* Title */}
      <span className="flex-1 text-sm md:text-base font-medium text-white/80 group-hover:text-white transition-colors truncate">
        {project.title}
      </span>

      {/* Category */}
      <div className="hidden sm:block shrink-0">
        <CategoryBadge category={project.category} />
      </div>

      {/* Year */}
      <span className="text-xs font-mono text-white/30 shrink-0 hidden md:block">
        {project.year}
      </span>

      {/* Arrow */}
      <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all group-hover:translate-x-1 duration-200 shrink-0" />
    </Link>
  );
}
