"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";

import { PlanCards } from "./_components/plan-cards";
import { PlanToggle } from "./_components/plan-toggle";
import { TemplateChrome } from "./_components/template-chrome";
import {
  FAQS,
  FEATURES,
  LOGOS,
  METRICS,
  STAGES,
  STEPS,
  TEMPLATE_BASE,
  TESTIMONIALS,
} from "./_data";
import { mono } from "./_fonts";

export default function StartupLandingTemplate() {
  const [yearly, setYearly] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <TemplateChrome active="home">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#111110]/10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#111110 1px, transparent 1px), linear-gradient(90deg, #111110 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            opacity: 0.03,
            maskImage: "radial-gradient(ellipse 80% 70% at 72% 34%, black, transparent 78%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 72% 34%, black, transparent 78%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl border-x border-[#111110]/10 md:grid-cols-[1.08fr_0.92fr]">
          {/* Copy */}
          <div className="border-b border-[#111110]/10 px-5 py-14 md:border-b-0 md:border-r md:px-10 md:py-24">
            <div className="fd-rise flex items-center gap-2.5">
              <span className="h-2 w-2 bg-[#1D4ED8]" />
              <span className={`${mono.className} text-[11px] tracking-[0.22em] text-[#111110]/55`}>
                CI / CD PLATFORM
              </span>
            </div>

            <h1
              className="fd-rise mt-6 text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[3rem] md:text-[3.5rem] lg:text-[3.9rem]"
              style={{ animationDelay: "80ms" }}
            >
              Ship on every push.
              <br />
              Wait on <span className="text-[#1D4ED8]">nothing.</span>
            </h1>

            <p
              className="fd-rise mt-6 max-w-xl text-[15px] leading-relaxed text-[#111110]/60 md:text-[17px]"
              style={{ animationDelay: "160ms" }}
            >
              Foundry fans every pipeline across up to 80 runners and reuses a warm cache across all
              your branches — so a full build lands green in seconds, not the twelve-minute wait your
              old CI trained you to expect.
            </p>

            <div
              className="fd-rise mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Link
                href={`${TEMPLATE_BASE}/pricing`}
                className="group inline-flex items-center gap-2 bg-[#111110] px-6 py-3.5 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#1D4ED8]"
              >
                Start building free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how"
                className={`${mono.className} group inline-flex items-center gap-1.5 border-b border-[#111110]/25 pb-1 text-[13px] text-[#111110]/70 transition-colors hover:border-[#1D4ED8] hover:text-[#111110]`}
              >
                Read the docs
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <p
              className={`${mono.className} fd-rise mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] tracking-[0.1em] text-[#111110]/40`}
              style={{ animationDelay: "320ms" }}
            >
              <span>NO CARD REQUIRED</span>
              <span className="text-[#111110]/20">/</span>
              <span>3,000 FREE BUILD MINUTES</span>
              <span className="text-[#111110]/20">/</span>
              <span>SOC 2 TYPE II</span>
            </p>
          </div>

          {/* Terminal — pure-CSS build pipeline */}
          <div className="relative flex items-center px-5 py-14 md:px-10 md:py-24">
            <div className="fd-rise relative w-full" style={{ animationDelay: "200ms" }}>
              <div className="border border-[#111110]/15 bg-[#0C0C0A] text-[#EDECE4] shadow-[0_30px_60px_-32px_rgba(17,17,16,0.55)]">
                {/* title bar */}
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-[#1D4ED8]" />
                    <span className={`${mono.className} text-[11px] tracking-wide text-white/60`}>
                      foundry-ci · build #4021
                    </span>
                  </div>
                  <span className={`${mono.className} text-[11px] text-white/40`}>main</span>
                </div>

                {/* body */}
                <div className={`${mono.className} px-4 py-4 text-[12.5px] leading-relaxed`}>
                  <div className="flex gap-2 text-white/80">
                    <span className="text-[#1D4ED8]">$</span> foundry run --pipeline ci
                  </div>
                  <div className="mt-1 text-white/35">→ 6 stages · 12 runners · cache warm</div>

                  <div className="mt-3 space-y-2">
                    {STAGES.map((stage, i) => (
                      <div
                        key={stage.name}
                        className="fd-rise flex items-center gap-2.5"
                        style={{ animationDelay: `${380 + i * 90}ms` }}
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" strokeWidth={3} />
                        <span className="shrink-0 text-white/80">{stage.name}</span>
                        {stage.note && (
                          <span className="shrink-0 bg-[#1D4ED8]/20 px-1.5 text-[10px] text-[#8AB0FF]">
                            {stage.note}
                          </span>
                        )}
                        <span className="h-px flex-1 border-b border-dotted border-white/15" />
                        <span className="shrink-0 text-white/45">{stage.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-white/80">
                    <Check className="h-3.5 w-3.5 text-[#22C55E]" strokeWidth={3} />
                    <span>pipeline passed</span>
                    <span className="fd-blink ml-0.5 inline-block h-3.5 w-[7px] bg-white/70" />
                  </div>
                </div>

                {/* footer */}
                <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5">
                  <span className={`${mono.className} text-[11px] text-[#22C55E]`}>PASSED · 18.5s</span>
                  <span className={`${mono.className} text-[11px] text-white/40`}>94% CACHE HIT</span>
                </div>
              </div>

              {/* annotation chip */}
              <div className="absolute -bottom-6 -left-3 hidden border border-[#111110]/15 bg-[#FAFAF7] px-4 py-3 shadow-[0_16px_30px_-18px_rgba(17,17,16,0.4)] sm:block">
                <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#111110]/45`}>
                  MEDIAN BUILD
                </p>
                <p className="text-2xl font-bold leading-none">
                  18<span className="text-[#1D4ED8]">s</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Logo strip ────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-8 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <p className={`${mono.className} shrink-0 text-[11px] tracking-[0.2em] text-[#111110]/45`}>
              SHIPPING FASTER AT
            </p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 md:flex md:flex-1 md:items-center md:justify-between">
              {LOGOS.map((logo) => (
                <span
                  key={logo}
                  className="text-[15px] font-semibold tracking-tight text-[#111110]/40 transition-colors hover:text-[#111110]"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────── */}
      <section id="how" className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-24">
          <div className="mb-12 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>01</span>
                <span className="h-px w-8 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                  HOW IT WORKS
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.7rem] md:leading-[1.05]">
                From repo to green check in three moves.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#111110]/55 md:self-end md:pb-2 md:pl-10">
              No YAML rewrite, no migration weekend. Foundry adopts the pipeline you already run and
              makes it fast, one job at a time — you keep shipping the entire way.
            </p>
          </div>

          <div className="border-t border-[#111110]/10">
            {STEPS.map((step) => (
              <div
                key={step.n}
                className="group grid gap-4 border-b border-[#111110]/10 py-8 md:grid-cols-[auto_1fr_1.4fr] md:items-baseline md:gap-10 md:py-10"
              >
                <span
                  className={`${mono.className} text-5xl font-medium text-[#111110]/15 transition-colors group-hover:text-[#1D4ED8] md:text-6xl`}
                >
                  {step.n}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.01em] md:text-2xl">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#111110]/55">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────── */}
      <section id="platform" className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-24">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>02</span>
                <span className="h-px w-8 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                  THE PLATFORM
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.7rem] md:leading-[1.05]">
                Six primitives. One fast build.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#111110]/55 md:self-end md:pb-2 md:pl-10">
              Caching, parallelism, previews, rollback, insights, and secrets — built into the runner,
              not bolted on with plugins and glue scripts you have to maintain.
            </p>
          </div>

          <div className="grid border-l border-t border-[#111110]/10 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.tag}
                className="group border-b border-r border-[#111110]/10 p-7 transition-colors hover:bg-white md:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center border border-[#111110]/15 transition-colors group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8]">
                    <feature.icon
                      className="h-[18px] w-[18px] text-[#111110] transition-colors group-hover:text-white"
                      strokeWidth={1.75}
                    />
                  </span>
                  <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#111110]/30`}>
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mb-2.5 text-lg font-semibold tracking-[-0.01em]">{feature.title}</h3>
                <p className="text-[14px] leading-relaxed text-[#111110]/55">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metrics band ──────────────────────────────────────── */}
      <section id="status" className="border-b border-[#111110]/10 bg-[#0C0C0A] text-[#FAFAF7]">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-10 md:py-20">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.22em] text-white/50`}>
                  MEASURED IN PRODUCTION
                </span>
              </div>
              <h2 className="mt-4 max-w-md text-2xl font-semibold tracking-[-0.01em] md:text-[1.9rem] md:leading-[1.15]">
                Numbers our customers actually see, not the ones on a slide.
              </h2>
            </div>
            <p className={`${mono.className} text-[11px] tracking-wide text-white/35`}>TRAILING 12 MONTHS</p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((metric) => (
              <div key={metric.label} className="bg-[#0C0C0A] p-7 md:p-8">
                <p className={`${mono.className} text-4xl font-medium tracking-tight md:text-5xl`}>
                  {metric.value}
                  <span className="text-[#1D4ED8]">{metric.suffix}</span>
                </p>
                <p className="mt-3 text-[13px] leading-snug text-white/50">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section id="customers" className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-24">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>03</span>
                <span className="h-px w-8 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                  FIELD NOTES
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.7rem] md:leading-[1.05]">
                Teams that stopped waiting on CI.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#111110]/55 md:self-end md:pb-2 md:pl-10">
              A minute saved on every build compounds across a hundred engineers and a thousand merges
              a week. Here is what that felt like on the ground.
            </p>
          </div>

          <div className="grid gap-px border border-[#111110]/10 bg-[#111110]/10 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial) => (
              <figure key={testimonial.name} className="flex flex-col justify-between bg-[#FAFAF7] p-7 md:p-8">
                <blockquote className="text-[17px] leading-[1.5] text-[#111110]/85 md:text-lg">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-[#111110]/10 pt-5">
                  <span
                    className={`${mono.className} grid h-9 w-9 place-items-center bg-[#111110] text-xs font-semibold text-[#FAFAF7]`}
                  >
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className={`${mono.className} text-[11px] text-[#111110]/45`}>{testimonial.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────────── */}
      <section id="pricing" className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-24">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>04</span>
                <span className="h-px w-8 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                  PRICING
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.7rem] md:leading-[1.05]">
                Priced by the build, not the seat.
              </h2>
            </div>

            <PlanToggle yearly={yearly} onChange={setYearly} />
          </div>

          <PlanCards yearly={yearly} />

          <p className={`${mono.className} mt-6 text-[11px] tracking-wide text-[#111110]/40`}>
            ALL PLANS INCLUDE UNLIMITED SEATS · OPEN-FORMAT EXPORT · NO EGRESS FEES
          </p>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section id="faq" className="border-b border-[#111110]/10">
        <div className="mx-auto grid max-w-6xl gap-10 border-x border-[#111110]/10 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:px-10 md:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>05</span>
              <span className="h-px w-8 bg-[#1D4ED8]" />
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                QUESTIONS
              </span>
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.7rem] md:leading-[1.05]">
              Answers, before you ask.
            </h2>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#111110]/55">
              Still curious? The docs go deep on every pipeline primitive, and engineers answer the
              shared inbox within a business day.
            </p>
            <a
              href="#platform"
              className={`${mono.className} group mt-6 inline-flex items-center gap-1.5 border-b border-[#111110]/25 pb-1 text-[13px] text-[#111110]/70 transition-colors hover:border-[#1D4ED8] hover:text-[#111110]`}
            >
              Read the full docs
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="border-t border-[#111110]/10">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="border-b border-[#111110]/10">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[15px] font-semibold md:text-base">{faq.q}</span>
                    <Plus
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#1D4ED8]" : "text-[#111110]/40"
                      }`}
                      strokeWidth={2}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-6 text-[14px] leading-relaxed text-[#111110]/55">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10 bg-[#0C0C0A] text-[#FAFAF7]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-10 md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.22em] text-white/50`}>
                  START BUILDING
                </span>
              </div>
              <h2 className="mt-5 text-4xl font-bold tracking-[-0.02em] md:text-6xl md:leading-[1.02]">
                Your next build is
                <br />
                already <span className="text-[#1D4ED8]">warm.</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <Link
                href={`${TEMPLATE_BASE}/pricing`}
                className="group inline-flex items-center gap-2 bg-[#FAFAF7] px-7 py-4 text-sm font-semibold text-[#0C0C0A] transition-colors hover:bg-[#1D4ED8] hover:text-white"
              >
                Start building free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <span className={`${mono.className} text-[11px] tracking-wide text-white/40`}>
                10 MINUTES TO YOUR FIRST GREEN CHECK
              </span>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
