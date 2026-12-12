import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { ABOUT_STORY, METRICS, MILESTONES, TEAM, TEMPLATE_BASE } from "../_data";
import { mono } from "../_fonts";

export default function StartupAboutPage() {
  return (
    <TemplateChrome active="about">
      {/* ── Story ───────────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10">
        <div className="mx-auto grid max-w-6xl gap-10 border-x border-[#111110]/10 px-5 py-16 md:grid-cols-[0.95fr_1.05fr] md:items-end md:px-10 md:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>01</span>
              <span className="h-px w-8 bg-[#1D4ED8]" />
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                {ABOUT_STORY.kicker}
              </span>
            </div>
            <h1 className="fd-rise mt-5 text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.03em] md:text-[3.4rem]">
              {ABOUT_STORY.title}
              <br />
              <span className="text-[#1D4ED8]">{ABOUT_STORY.titleAccent}</span>
            </h1>
          </div>
          <div className="space-y-5 md:pb-2 md:pl-10">
            {ABOUT_STORY.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-relaxed text-[#111110]/55 md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Numbers ─────────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10 bg-[#0C0C0A] text-[#FAFAF7]">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-10 md:py-16">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 bg-[#1D4ED8]" />
            <span className={`${mono.className} text-[11px] tracking-[0.22em] text-white/50`}>
              WHERE IT LANDED
            </span>
          </div>
          <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((metric) => (
              <div key={metric.label} className="bg-[#0C0C0A] p-7">
                <p className={`${mono.className} text-3xl font-medium tracking-tight md:text-4xl`}>
                  {metric.value}
                  <span className="text-[#1D4ED8]">{metric.suffix}</span>
                </p>
                <p className="mt-3 text-[13px] leading-snug text-white/50">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Milestones ──────────────────────────────────────────── */}
      <section id="milestones" className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-24">
          <div className="mb-12 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>02</span>
                <span className="h-px w-8 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                  MILESTONES
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.7rem] md:leading-[1.05]">
                Seven years of removing waits.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#111110]/55 md:self-end md:pb-2 md:pl-10">
              No funding announcements and no rebrands. Each entry is a thing that stopped making teams
              wait, in the order it shipped.
            </p>
          </div>

          <div className="border-t border-[#111110]/10">
            {MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="group grid gap-4 border-b border-[#111110]/10 py-8 md:grid-cols-[auto_1fr_1.4fr] md:items-baseline md:gap-10 md:py-9"
              >
                <span
                  className={`${mono.className} text-4xl font-medium text-[#111110]/15 transition-colors group-hover:text-[#1D4ED8] md:text-5xl`}
                >
                  {milestone.year}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.01em] md:text-2xl">{milestone.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#111110]/55">{milestone.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ────────────────────────────────────────────────── */}
      <section id="team" className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-24">
          <div className="mb-12 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>03</span>
                <span className="h-px w-8 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                  THE TEAM
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.7rem] md:leading-[1.05]">
                Small on purpose.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#111110]/55 md:self-end md:pb-2 md:pl-10">
              Twenty-nine people, one shared inbox, and no support tier that routes you somewhere else.
              The engineers who built the runner answer the form on the contact page.
            </p>
          </div>

          <div className="grid border-l border-t border-[#111110]/10 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="group border-b border-r border-[#111110]/10 p-7 transition-colors hover:bg-white md:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span
                    className={`${mono.className} grid h-11 w-11 place-items-center bg-[#111110] text-xs font-semibold text-[#FAFAF7] transition-colors group-hover:bg-[#1D4ED8]`}
                  >
                    {member.initials}
                  </span>
                  <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#111110]/30`}>
                    FOUNDRY
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.01em]">{member.name}</h3>
                <p className={`${mono.className} mt-1 text-[11px] text-[#111110]/45`}>{member.role}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-[#111110]/55">{member.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10 bg-[#0C0C0A] text-[#FAFAF7]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.22em] text-white/50`}>
                  WORK WITH US
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] md:text-[2.4rem] md:leading-[1.05]">
                Bring the pipeline.
                <br />
                We will bring the <span className="text-[#1D4ED8]">clock.</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <Link
                href={`${TEMPLATE_BASE}/contact#request`}
                className="group inline-flex items-center gap-2 bg-[#FAFAF7] px-6 py-3.5 text-sm font-semibold text-[#0C0C0A] transition-colors hover:bg-[#1D4ED8] hover:text-white"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={`${TEMPLATE_BASE}/pricing`}
                className={`${mono.className} inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-[13px] text-white/70 transition-colors hover:border-[#1D4ED8] hover:text-white`}
              >
                See pricing
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
