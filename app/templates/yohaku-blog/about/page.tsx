import type { Metadata } from "next";
import Link from "next/link";

import { TemplateChrome } from "../_components/template-chrome";
import { ABOUT, TEMPLATE_BASE_PATH } from "../_data";

export const metadata: Metadata = {
  title: "About — Yohaku",
  description:
    "A developer who cares about the spaces between things. Writing about design engineering, typography, and the craft of building for the web.",
};

export default function YohakuAboutPage() {
  return (
    <TemplateChrome active="about">
      <div className="animate-[fadeIn_0.6s_ease-out]">
        {/* Intro */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-3xl px-6">
            <p className="text-[11px] tracking-widest uppercase text-[var(--yh-muted)]">
              {ABOUT.eyebrow}
            </p>
            <h1 className="mt-4 mb-4 text-4xl md:text-5xl font-semibold leading-[1.15] tracking-tight text-[var(--yh-text)]">
              {ABOUT.title}
            </h1>
            <p className="text-lg md:text-xl text-[var(--yh-muted)] leading-relaxed max-w-xl">
              {ABOUT.intro}
            </p>
          </div>
        </section>

        {/* Body */}
        <section className="pb-16">
          <div className="mx-auto max-w-3xl px-6">
            <div className="max-w-2xl space-y-6 border-t border-[var(--yh-border)] pt-10">
              {ABOUT.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] leading-[1.8] text-[var(--yh-text)]/85"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="pb-16">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-xs font-medium tracking-widest uppercase text-[var(--yh-muted)] mb-8">
              Details
            </h2>
            <dl className="divide-y divide-[var(--yh-border)] border-t border-[var(--yh-border)]">
              {ABOUT.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
                >
                  <dt className="text-[11px] tracking-wide uppercase text-[var(--yh-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[var(--yh-text)]/85">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Principles */}
        <section className="pb-16">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-xs font-medium tracking-widest uppercase text-[var(--yh-muted)] mb-8">
              Principles
            </h2>
            <div className="space-y-6">
              {ABOUT.principles.map((principle) => (
                <div
                  key={principle.title}
                  className="border-l-2 border-[var(--yh-border)] pl-4 py-1 transition-all duration-500 hover:border-[var(--yh-accent)] hover:pl-5"
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  <h3 className="text-sm font-medium text-[var(--yh-text)]">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--yh-muted)] leading-relaxed">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="pb-20">
          <div className="mx-auto max-w-3xl px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--yh-border)] pt-8">
              <p className="text-sm text-[var(--yh-muted)]">
                New writing arrives quietly, a few times a month.
              </p>
              <Link
                href={`${TEMPLATE_BASE_PATH}/posts`}
                className="text-sm text-[var(--yh-accent)] hover:underline underline-offset-4 transition-colors no-underline"
              >
                Read the posts
              </Link>
            </div>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
