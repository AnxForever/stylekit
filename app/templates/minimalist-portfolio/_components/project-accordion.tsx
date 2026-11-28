"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";

import { PORTFOLIO_PROJECTS, WORK_HREF, projectHref } from "../_data";

export function ProjectAccordion() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  function toggleProject(id: string) {
    setExpandedProject((prev) => (prev === id ? null : id));
  }

  return (
    <div className="divide-y-2 divide-black border-b-2 border-black">
      {PORTFOLIO_PROJECTS.map((project) => {
        const isOpen = expandedProject === project.id;
        return (
          <div key={project.id}>
            {/* Row button */}
            <button
              type="button"
              onClick={() => toggleProject(project.id)}
              className="group w-full text-left flex items-center gap-4 md:gap-6 py-5 md:py-6 hover:bg-black hover:text-white transition-colors duration-200 px-2 -mx-2"
              aria-expanded={isOpen}
            >
              {/* Number */}
              <span className="text-xs font-semibold text-gray-400 group-hover:text-gray-500 w-7 shrink-0">
                {project.num}
              </span>

              {/* Color swatch */}
              <span
                className={`shrink-0 w-6 h-6 border-2 border-black group-hover:border-white ${project.color} transition-all duration-200`}
              />

              {/* Title + category */}
              <div className="flex-1 min-w-0">
                <span className="block text-lg md:text-2xl font-bold tracking-tight leading-tight truncate">
                  {project.title}
                </span>
                <span className="block text-xs text-gray-500 group-hover:text-gray-400 mt-0.5">
                  {project.category}
                </span>
              </div>

              {/* Year */}
              <span className="hidden sm:block text-sm text-gray-500 group-hover:text-gray-400 shrink-0">
                {project.year}
              </span>

              {/* Chevron */}
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {/* Expandable panel */}
            <div
              className={`overflow-hidden transition-all duration-400 ease-in-out ${
                isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
              }`}
              style={{ transitionProperty: "max-height, opacity" }}
            >
              <div className="py-8 px-2 border-t border-black/10">
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Description */}
                  <div className="md:col-span-2">
                    <p className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-3">
                      About the project
                    </p>
                    <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-5">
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

                  {/* Right column */}
                  <div className="flex flex-col gap-6">
                    {/* Tech stack */}
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-3">
                        Tools &amp; Tech
                      </p>
                      <div className="flex flex-col gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-sm text-gray-700 flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:bg-[#ff3366] before:inline-block before:shrink-0"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA links */}
                    <div className="flex flex-col gap-3 mt-auto">
                      <Link
                        href={projectHref(project.slug)}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-black text-white border-2 border-black text-sm font-semibold hover:bg-[#ff3366] hover:border-[#ff3366] transition-colors duration-200"
                      >
                        <BookOpen className="w-4 h-4" />
                        Case Study
                      </Link>
                      <Link
                        href={WORK_HREF}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-black border-2 border-black text-sm font-semibold hover:bg-black hover:text-white transition-colors duration-200"
                      >
                        <ArrowRight className="w-4 h-4" />
                        All Work
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
