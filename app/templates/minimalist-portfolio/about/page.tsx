import type { Metadata } from "next";
import Link from "next/link";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ABOUT_BIO,
  CONTACT_DETAILS,
  CONTACT_HREF,
  PORTFOLIO_SERVICES,
  PORTFOLIO_SITE,
  PORTFOLIO_SKILLS,
  PORTFOLIO_STATS,
  WORK_HREF,
} from "../_data";

export const metadata: Metadata = {
  title: "About",
  description: "Mira Chen: UI/UX designer and front-end developer working across brand, product, and systems.",
};

export default function PortfolioAboutPage() {
  return (
    <TemplateChrome active="about">
      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <section className="border-b-2 border-black px-4 md:px-8 lg:px-16 pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start gap-4 mb-6">
            <span className="inline-block w-4 h-4 bg-[#ff3366] mt-1 shrink-0" />
            <p className="text-sm font-medium tracking-widest uppercase text-gray-500">
              About Me
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[96px] font-black tracking-tighter leading-[0.93] mb-8 md:mb-12">
            Ten years of
            <br />
            designing{" "}
            <span className="relative inline-block">
              less
              <span className="absolute -bottom-2 left-0 w-full h-[6px] bg-[#ff3366]" />
            </span>
            .
          </h1>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <p className="text-base md:text-lg text-gray-500 max-w-lg leading-relaxed">
              {PORTFOLIO_SITE.name} — {PORTFOLIO_SITE.role.toLowerCase()}, front-end developer, and
              occasional type designer. Based in {PORTFOLIO_SITE.location}.
            </p>

            <div className="flex items-center gap-3 border-2 border-[#00d4aa] px-4 py-3 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00d4aa] animate-pulse shrink-0" />
              <span className="text-sm font-medium text-[#00d4aa]">
                {PORTFOLIO_SITE.availability}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bio ─────────────────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 lg:px-16 py-16 md:py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="w-full aspect-[4/3] border-2 border-black bg-black flex items-center justify-center">
            <span className="text-7xl md:text-8xl font-black text-[#ff3366] select-none tracking-tight">
              {PORTFOLIO_SITE.monogram}
            </span>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-6">
              The short version
            </p>
            <div className="space-y-5 text-sm md:text-base text-gray-700 leading-relaxed">
              {ABOUT_BIO.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────────────────── */}
      <section className="border-y-2 border-black px-4 md:px-8 lg:px-16 py-12 md:py-14">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-8">
            By the numbers
          </p>
          <div className="grid grid-cols-3 gap-6">
            {PORTFOLIO_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-6xl font-black text-[#ff3366] leading-none mb-3">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills ──────────────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 lg:px-16 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline justify-between border-b-2 border-black pb-4 mb-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-500">
              Skills
            </p>
            <p className="text-xs text-gray-400">{PORTFOLIO_SKILLS.length} disciplines</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {PORTFOLIO_SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 border-2 border-black text-sm font-medium hover:border-[#ff3366] hover:text-[#ff3366] transition-colors duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────────────────────── */}
      <section className="border-t-2 border-black px-4 md:px-8 lg:px-16 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-10">
            How I can help
          </p>

          <div className="divide-y-2 divide-black border-y-2 border-black">
            {PORTFOLIO_SERVICES.map((service) => (
              <div
                key={service.num}
                className="grid md:grid-cols-[5rem_minmax(0,16rem)_minmax(0,1fr)] gap-3 md:gap-8 py-6 md:py-8"
              >
                <span className="text-xs font-semibold text-gray-400">{service.num}</span>
                <h2 className="text-xl md:text-2xl font-bold tracking-tight leading-tight">
                  {service.title}
                </h2>
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  {service.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="scroll-mt-20 bg-black text-white border-y-2 border-black px-4 md:px-8 lg:px-16 py-16 md:py-24"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-6">
              Contact
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] mb-8">
              Say hello
              <br />
              <span className="text-[#ff3366]">first.</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-sm">
              The fastest route is the form on the home page. If you prefer a direct line, the
              details are here.
            </p>

            <div className="mt-10">
              <Link
                href={CONTACT_HREF}
                className="inline-flex px-6 py-3 bg-white text-black border-2 border-white text-sm font-semibold hover:bg-[#ff3366] hover:border-[#ff3366] hover:text-white transition-colors duration-200"
              >
                Open the contact form
              </Link>
            </div>
          </div>

          <div>
            <dl className="space-y-5 border-t-2 border-white/20 pt-6">
              {CONTACT_DETAILS.map((detail) => (
                <div key={detail.label} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
                  <dt className="text-xs font-semibold tracking-widest uppercase text-gray-500">
                    {detail.label}
                  </dt>
                  <dd className="text-sm font-medium text-white">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="hover:text-[#ff3366] transition-colors duration-150"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 border-t-2 border-white/20 pt-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-4">
                Elsewhere
              </p>
              <ul className="space-y-2">
                {PORTFOLIO_SITE.socials.map((social) => (
                  <li key={social.label} className="text-sm text-gray-400">
                    <span className="text-white">{social.label}</span>{" "}
                    <span className="text-gray-500">{social.handle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <Link
                href={WORK_HREF}
                className="text-sm font-medium text-gray-400 underline hover:text-white transition-colors duration-150"
              >
                Browse the selected work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
