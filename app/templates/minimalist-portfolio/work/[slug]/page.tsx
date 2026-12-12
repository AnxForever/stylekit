import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronLeft } from "lucide-react";

import { TemplateChrome } from "../../_components/template-chrome";
import {
  CONTACT_HREF,
  PORTFOLIO_PROJECTS,
  WORK_HREF,
  getPortfolioProject,
  projectHref,
} from "../../_data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return { title: project.title, description: project.description };
}

export default async function PortfolioProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getPortfolioProject(slug);

  if (!project) {
    notFound();
  }

  const projectIndex = PORTFOLIO_PROJECTS.findIndex((entry) => entry.slug === project.slug);
  const previousProject = projectIndex > 0 ? PORTFOLIO_PROJECTS[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex < PORTFOLIO_PROJECTS.length - 1
      ? PORTFOLIO_PROJECTS[projectIndex + 1]
      : undefined;

  return (
    <TemplateChrome active="work">
      <article>
        {/* ── Header ────────────────────────────────────────────────────────── */}
        <section className="border-b-2 border-black px-4 md:px-8 lg:px-16 pt-12 pb-16 md:pb-20">
          <div className="max-w-6xl mx-auto">
            <Link
              href={WORK_HREF}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-500 hover:text-black transition-colors duration-150"
            >
              <ChevronLeft className="w-4 h-4" />
              All work
            </Link>

            <div className="flex items-start gap-4 mt-12 mb-6">
              <span className={`inline-block w-4 h-4 mt-1 shrink-0 border-2 border-black ${project.color}`} />
              <p className="text-sm font-medium tracking-widest uppercase text-gray-500">
                {project.num} / {project.category} / {project.year}
              </p>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[84px] font-black tracking-tighter leading-[0.93] mb-8 md:mb-10 max-w-4xl">
              {project.title}
            </h1>

            <p className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold border-2 border-black uppercase tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Meta ──────────────────────────────────────────────────────────── */}
        <section className="border-b-2 border-black">
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 divide-y-2 md:divide-y-0 md:divide-x-2 divide-black">
            {[
              { label: "Client", value: project.client },
              { label: "Role", value: project.role },
              { label: "Timeline", value: project.timeline },
              { label: "Tools", value: project.techStack.join(", ") },
            ].map((item) => (
              <div key={item.label} className="px-4 md:px-6 py-6 first:md:pl-0">
                <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">
                  {item.label}
                </p>
                <p className="text-sm leading-relaxed text-gray-700">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Outcomes ──────────────────────────────────────────────────────── */}
        <section className="bg-black text-white border-b-2 border-black px-4 md:px-8 lg:px-16 py-14 md:py-20">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-10">
              Outcomes
            </p>
            <div className="grid sm:grid-cols-3 gap-10">
              {project.outcomes.map((outcome) => (
                <div key={outcome.label} className="border-t-2 border-white/20 pt-5">
                  <div className="text-4xl md:text-5xl font-black text-[#ff3366] leading-none mb-3">
                    {outcome.value}
                  </div>
                  <div className="text-xs text-gray-400 leading-tight">{outcome.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Case study sections ───────────────────────────────────────────── */}
        <section className="px-4 md:px-8 lg:px-16 py-16 md:py-24">
          <div className="max-w-3xl mx-auto space-y-12">
            {project.sections.map((section, index) => (
              <div key={section.heading} className="border-t-2 border-black pt-6">
                <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
                  {`0${index + 1}`} / Case study
                </p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mb-4">
                  {section.heading}
                </h2>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}

            {/* Deliverables */}
            <div className="border-t-2 border-black pt-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
                Deliverables
              </p>
              <ul className="grid sm:grid-cols-2 gap-2">
                {project.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="text-sm text-gray-700 flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:bg-[#ff3366] before:inline-block before:shrink-0"
                  >
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Previous / next ───────────────────────────────────────────────── */}
        <nav
          aria-label="Project navigation"
          className="border-t-2 border-black px-4 md:px-8 lg:px-16 py-6"
        >
          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-4">
            {previousProject ? (
              <Link
                href={projectHref(previousProject.slug)}
                className="group border-2 border-black px-6 py-5 hover:bg-black hover:text-white transition-colors duration-200"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 group-hover:text-gray-400">
                  ← Previous
                </span>
                <span className="mt-3 block text-lg md:text-xl font-bold tracking-tight leading-tight">
                  {previousProject.title}
                </span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject ? (
              <Link
                href={projectHref(nextProject.slug)}
                className="group border-2 border-black px-6 py-5 sm:text-right hover:bg-black hover:text-white transition-colors duration-200"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 group-hover:text-gray-400">
                  Next →
                </span>
                <span className="mt-3 block text-lg md:text-xl font-bold tracking-tight leading-tight">
                  {nextProject.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </nav>

        {/* ── Contact strip ─────────────────────────────────────────────────── */}
        <section className="border-t-2 border-black bg-black text-white px-4 md:px-8 lg:px-16 py-14 md:py-16">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">
                Next
              </p>
              <p className="text-2xl md:text-3xl font-black tracking-tighter leading-tight max-w-xl">
                Have a project like this one? Let&apos;s talk it through.
              </p>
            </div>
            <Link
              href={CONTACT_HREF}
              className="inline-flex items-center gap-2 shrink-0 px-6 py-3 bg-white text-black border-2 border-white text-sm font-semibold hover:bg-[#ff3366] hover:border-[#ff3366] hover:text-white transition-colors duration-200"
            >
              Get in touch
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </article>
    </TemplateChrome>
  );
}
