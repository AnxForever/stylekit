export const dynamic = "force-static";

import Link from "next/link";
import { Activity, ArrowRight, ArrowUpRight } from "lucide-react";

import { FaqSection } from "./_components/faq-section";
import { MetricsBand } from "./_components/metrics-band";
import { PricingSection } from "./_components/pricing-section";
import { TemplateChrome } from "./_components/template-chrome";
import { FEATURES, LOGOS, LOG_LINES, SPARK, TEMPLATE_BASE, TESTIMONIALS } from "./_data";
import { mono, serif } from "./_fonts";

export default function SaasLandingTemplate() {
  return (
    <TemplateChrome active="home">
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:px-8 md:pb-28 md:pt-24">
          <div>
            <p className={`${mono.className} mdn-rise mb-6 flex items-center gap-2.5 text-xs tracking-[0.22em] text-[#FF4D00]`}>
              <span className="mdn-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
              OBSERVABILITY, INSTRUMENT-GRADE
            </p>
            <h1
              className={`${serif.className} mdn-rise text-[2.9rem] leading-[1.02] md:text-[4.4rem]`}
              style={{ animationDelay: "80ms" }}
            >
              Your production,
              <br />
              <em className="text-[#FF4D00]">measured</em> like it
              <br />
              matters.
            </h1>
            <p
              className="mdn-rise mt-7 max-w-md text-base leading-relaxed text-[#EDEAE0]/60 md:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              Meridian traces every request, audits every deploy, and rolls back the bad ones
              before your customers ever feel them.
            </p>
            <div className="mdn-rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "240ms" }}>
              <Link
                href={`${TEMPLATE_BASE}/pricing`}
                className="group inline-flex items-center gap-2 bg-[#FF4D00] px-6 py-3.5 text-sm font-semibold text-[#0B0B0E] transition-transform hover:-translate-y-0.5"
              >
                Start measuring
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={`${TEMPLATE_BASE}#platform`}
                className={`${mono.className} inline-flex items-center gap-2 border-b border-[#EDEAE0]/30 pb-1 text-sm text-[#EDEAE0]/70 transition-colors hover:border-[#FF4D00] hover:text-[#EDEAE0]`}
              >
                Read the tour
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className={`${mono.className} mdn-rise mt-8 text-[11px] tracking-wide text-[#EDEAE0]/35`} style={{ animationDelay: "320ms" }}>
              FREE FOR 3 SERVICES · NO CARD · OTLP-NATIVE
            </p>
          </div>

          {/* Status panel — pure CSS product art */}
          <div id="status" className="mdn-rise relative" style={{ animationDelay: "200ms" }}>
            <div aria-hidden className="absolute -inset-6 bg-[#FF4D00]/10 blur-3xl" />
            <div className="relative border border-[#EDEAE0]/15 bg-[#101014] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-[#EDEAE0]/10 px-4 py-3">
                <span className={`${mono.className} text-[11px] tracking-[0.18em] text-[#EDEAE0]/50`}>
                  PROD-EU-1 · LIVE
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="mdn-pulse h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                  <span className={`${mono.className} text-[11px] text-[#4ADE80]`}>HEALTHY</span>
                </span>
              </div>
              {/* Sparkline */}
              <div className="border-b border-[#EDEAE0]/10 px-4 py-4">
                <div className="mb-2 flex items-baseline justify-between">
                  <span className={`${mono.className} text-[11px] text-[#EDEAE0]/40`}>p99 latency</span>
                  <span className={`${mono.className} text-lg text-[#EDEAE0]`}>
                    138<span className="text-[#EDEAE0]/40">ms</span>
                  </span>
                </div>
                <div className="flex h-14 items-end gap-1">
                  {SPARK.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i === 6 ? "#FF4D00" : "rgba(237,234,224,0.22)",
                      }}
                    />
                  ))}
                </div>
              </div>
              {/* Log stream */}
              <div className="px-4 py-3">
                {LOG_LINES.map((line, i) => (
                  <div
                    key={i}
                    className={`${mono.className} mdn-rise flex gap-3 py-1.5 text-[11.5px] leading-snug`}
                    style={{ animationDelay: `${400 + i * 120}ms` }}
                  >
                    <span className="shrink-0 text-[#EDEAE0]/30">{line.time}</span>
                    <span
                      className={`shrink-0 ${line.level === "warn" ? "text-[#FF4D00]" : "text-[#4ADE80]"}`}
                    >
                      {line.level === "warn" ? "WARN" : "  OK"}
                    </span>
                    <span className="text-[#EDEAE0]/70">{line.text}</span>
                  </div>
                ))}
              </div>
              {/* Panel footer */}
              <div className="flex items-center justify-between border-t border-[#EDEAE0]/10 px-4 py-2.5">
                <span className={`${mono.className} text-[10px] tracking-[0.16em] text-[#EDEAE0]/30`}>
                  41 REGIONS REPORTING
                </span>
                <Activity className="h-3.5 w-3.5 text-[#EDEAE0]/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Logo marquee ────────────────────────────────────────── */}
      <section className="relative z-10 overflow-hidden border-b border-[#EDEAE0]/10 py-7">
        <div className="mdn-marquee flex w-max items-center gap-16 pr-16">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <span
              key={i}
              className={`${serif.className} whitespace-nowrap text-xl italic text-[#EDEAE0]/30`}
            >
              {logo}
            </span>
          ))}
        </div>
      </section>

      {/* ── Features bento ──────────────────────────────────────── */}
      <section id="platform" className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#FF4D00]`}>THE INSTRUMENTS</p>
              <h2 className={`${serif.className} max-w-xl text-4xl leading-[1.05] md:text-5xl`}>
                Six instruments. <em>One</em> timeline.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#EDEAE0]/50">
              Traces, deploys, alerts, probes, queries, and audit — reconciled to a single clock so
              cause and effect stop playing hide and seek.
            </p>
          </div>

          <div className="grid gap-px bg-[#EDEAE0]/10 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.tag}
                id={feature.id}
                className="group relative bg-[#0B0B0E] p-7 transition-colors hover:bg-[#101014]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <feature.icon className="h-5 w-5 text-[#EDEAE0]/70 transition-colors group-hover:text-[#FF4D00]" strokeWidth={1.5} />
                  <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#EDEAE0]/25`}>
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mb-2.5 text-lg font-medium">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-[#EDEAE0]/50">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metrics band ────────────────────────────────────────── */}
      <MetricsBand />

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section id="customers" className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <p className={`${mono.className} mb-14 text-xs tracking-[0.22em] text-[#FF4D00]`}>FIELD REPORTS</p>
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <figure key={testimonial.name} className="flex flex-col justify-between">
                <blockquote className={`${serif.className} text-xl leading-[1.35] text-[#EDEAE0]/90 md:text-[1.35rem]`}>
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 border-t border-[#EDEAE0]/15 pt-4">
                  <p className="text-sm font-medium">{testimonial.name}</p>
                  <p className={`${mono.className} mt-1 text-[11px] tracking-wide text-[#EDEAE0]/40`}>
                    {testimonial.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ─────────────────────────────────────────────── */}
      <PricingSection />

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <FaqSection />

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="relative z-10 overflow-hidden border-b border-[#EDEAE0]/10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(ellipse 60% 80% at 50% 120%, rgba(255,77,0,0.22), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center md:px-8 md:py-32">
          <p className={`${mono.className} mb-6 text-xs tracking-[0.22em] text-[#FF4D00]`}>BEGIN CALIBRATION</p>
          <h2 className={`${serif.className} mx-auto max-w-2xl text-4xl leading-[1.05] md:text-6xl`}>
            Stop guessing. <em className="text-[#FF4D00]">Start measuring.</em>
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className="group inline-flex items-center gap-2 bg-[#EDEAE0] px-7 py-4 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#FF4D00]"
            >
              Create free account
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <span className={`${mono.className} text-[11px] tracking-wide text-[#EDEAE0]/35`}>
              10 MIN TO FIRST TRACE
            </span>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
