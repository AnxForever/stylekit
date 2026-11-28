export const dynamic = "force-static";

import Link from "next/link";

import { ContactForm } from "./_components/contact-form";
import { ProjectAccordion } from "./_components/project-accordion";
import { TemplateChrome } from "./_components/template-chrome";
import {
  ABOUT_BIO,
  CONTACT_HREF,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SITE,
  PORTFOLIO_SKILLS,
  PORTFOLIO_STATS,
  WORK_HREF,
} from "./_data";

export default function MinimalistPortfolioTemplate() {
  return (
    <TemplateChrome active="home">
      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section className="border-b-2 border-black px-4 md:px-8 lg:px-16 pt-16 pb-20 md:pt-24 md:pb-28 lg:pt-32 lg:pb-36">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start gap-4 mb-6">
            {/* Accent square */}
            <span className="inline-block w-4 h-4 bg-[#ff3366] mt-1 shrink-0" />
            <p className="text-sm font-medium tracking-widest uppercase text-gray-500">
              {PORTFOLIO_SITE.role}
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[96px] font-black tracking-tighter leading-[0.93] mb-8 md:mb-12">
            Design that speaks
            <br />
            <span className="relative inline-block">
              before
              {/* Accent underline */}
              <span className="absolute -bottom-2 left-0 w-full h-[6px] bg-[#ff3366]" />
            </span>{" "}
            you do.
          </h1>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <p className="text-base md:text-lg text-gray-500 max-w-lg leading-relaxed">
              I&apos;m Mira Chen — UI/UX designer and front-end developer with 10 years of
              experience translating complex problems into elegant, purposeful interfaces.
              Good design is invisible; my work makes sure users never have to think twice.
            </p>

            <div className="flex items-center gap-4 shrink-0">
              <Link
                href={WORK_HREF}
                className="px-6 py-3 bg-black text-white border-2 border-black text-sm font-semibold hover:bg-[#ff3366] hover:border-[#ff3366] transition-colors duration-200"
              >
                View Work
              </Link>
              <Link
                href={CONTACT_HREF}
                className="px-6 py-3 bg-white text-black border-2 border-black text-sm font-semibold hover:bg-black hover:text-white transition-colors duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Work ────────────────────────────────────────────────────────────── */}
      <section id="work" className="scroll-mt-20 px-4 md:px-8 lg:px-16 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline justify-between mb-10 border-b-2 border-black pb-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-500">
              Selected Work
            </p>
            <p className="text-xs text-gray-400">{PORTFOLIO_PROJECTS.length} projects</p>
          </div>

          <ProjectAccordion />
        </div>
      </section>

      {/* ── About ───────────────────────────────────────────────────────────── */}
      <section id="about" className="scroll-mt-20 bg-black text-white border-y-2 border-black px-4 md:px-8 lg:px-16 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-12">
            About Me
          </p>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: photo + bio */}
            <div>
              {/* Photo placeholder */}
              <div className="w-full aspect-[4/3] bg-white/5 border-2 border-white/20 flex items-center justify-center mb-8">
                <span className="text-6xl font-black text-[#ff3366] select-none tracking-tight">
                  {PORTFOLIO_SITE.monogram}
                </span>
              </div>

              <div className="space-y-5 text-gray-300 text-sm md:text-base leading-relaxed">
                {ABOUT_BIO.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Right: skills + stats */}
            <div>
              <div className="mb-10">
                <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-5">
                  Skills
                </p>
                <div className="flex flex-wrap gap-3">
                  {PORTFOLIO_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 border-2 border-white/30 text-sm font-medium text-white hover:border-[#ff3366] hover:text-[#ff3366] transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="border-t-2 border-white/20 pt-8">
                <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-6">
                  By the numbers
                </p>
                <div className="grid grid-cols-3 gap-6">
                  {PORTFOLIO_STATS.map((stat) => (
                    <div key={stat.label}>
                      <div className="text-4xl md:text-5xl font-black text-[#ff3366] leading-none mb-2">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-500 leading-tight">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Available badge */}
              <div className="mt-10 flex items-center gap-3 border-2 border-[#00d4aa] px-4 py-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00d4aa] animate-pulse shrink-0" />
                <span className="text-sm font-medium text-[#00d4aa]">
                  {PORTFOLIO_SITE.availability}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-20 px-4 md:px-8 lg:px-16 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: heading */}
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-6">
                Contact
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] mb-8">
                Let&apos;s work
                <br />
                <span className="text-[#ff3366]">together.</span>
              </h2>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-sm">
                Have a project in mind? I&apos;d love to hear about it. Fill in the form and I&apos;ll
                get back to you within 24 hours.
              </p>

              <div className="mt-10 space-y-3">
                <a
                  href={`mailto:${PORTFOLIO_SITE.email}`}
                  className="block text-sm font-medium hover:text-[#ff3366] transition-colors duration-150"
                >
                  {PORTFOLIO_SITE.email}
                </a>
                <a
                  href={PORTFOLIO_SITE.phoneHref}
                  className="block text-sm font-medium hover:text-[#ff3366] transition-colors duration-150"
                >
                  {PORTFOLIO_SITE.phone}
                </a>
              </div>
            </div>

            {/* Right: form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
