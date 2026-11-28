import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { CategoryBadge, ProjectArt } from "../../_components/project-card";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  PROJECTS,
  TEMPLATE_BASE,
  getAdjacentProjects,
  getProject,
  getProjectHref,
} from "../../_data";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project
    ? {
        title: `${project.title} — Portfolio Gallery`,
        description: project.description,
      }
    : { title: "Project not found — Portfolio Gallery" };
}

export default async function PortfolioGalleryProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previousProject, nextProject } = getAdjacentProjects(project.slug);

  return (
    <TemplateChrome active="work">
      <article>
        <section className="px-4 md:px-8 pt-10 md:pt-14 pb-20 md:pb-28">
          <div className="max-w-5xl mx-auto">
            {/* Back to index */}
            <Link
              href={`${TEMPLATE_BASE}/work`}
              className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Work
            </Link>

            {/* Header color block */}
            <div
              className={`relative mt-8 aspect-[4/3] md:aspect-[16/9] w-full ${project.color} rounded-2xl overflow-hidden`}
            >
              <ProjectArt project={project} />
              <span className="absolute inset-0 flex items-center justify-center text-[8rem] md:text-[12rem] font-black text-white/10 select-none leading-none">
                {project.title[0]}
              </span>
              {/* Project number */}
              <span className="absolute bottom-4 left-6 font-mono text-white/40 text-sm">
                Project {project.id}
              </span>
            </div>

            <div className="mt-10 md:mt-12">
              {/* Title + badge */}
              <div className="flex flex-wrap items-start gap-3 mb-5">
                <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  {project.title}
                </h1>
                <CategoryBadge category={project.category} />
              </div>

              {/* Meta row */}
              <div className="flex flex-wrap gap-6 mb-6 pb-6 border-b border-white/10">
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-widest mb-1">
                    Year
                  </p>
                  <p className="text-sm font-medium text-white">{project.year}</p>
                </div>
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-widest mb-1">
                    Client
                  </p>
                  <p className="text-sm font-medium text-white">{project.client}</p>
                </div>
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-widest mb-1">
                    Role
                  </p>
                  <p className="text-sm font-medium text-white">{project.role}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-10">
                {project.description}
              </p>

              <div className="grid gap-8 sm:grid-cols-2">
                {/* Tech Stack */}
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-widest mb-3">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-white/70 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-widest mb-3">
                    Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Prev / next project */}
            <nav aria-label="Project navigation" className="mt-16 grid gap-4 sm:grid-cols-2">
              {previousProject ? (
                <Link
                  href={getProjectHref(previousProject.slug)}
                  className="group border border-white/10 rounded-xl p-5 transition-colors hover:bg-white/5 hover:border-white/20"
                >
                  <span className="inline-flex items-center gap-2 text-xs text-white/30 uppercase tracking-widest">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous
                  </span>
                  <span className="mt-4 block text-sm md:text-base font-semibold text-white/80 group-hover:text-white transition-colors">
                    {previousProject.title}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )}
              {nextProject ? (
                <Link
                  href={getProjectHref(nextProject.slug)}
                  className="group border border-white/10 rounded-xl p-5 text-right transition-colors hover:bg-white/5 hover:border-white/20"
                >
                  <span className="inline-flex items-center gap-2 text-xs text-white/30 uppercase tracking-widest">
                    Next
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="mt-4 block text-sm md:text-base font-semibold text-white/80 group-hover:text-white transition-colors">
                    {nextProject.title}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )}
            </nav>
          </div>
        </section>
      </article>
    </TemplateChrome>
  );
}
