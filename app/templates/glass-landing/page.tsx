import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Quote, Sparkles, Waves } from "lucide-react";

import { FaqList } from "./_components/faq-list";
import { HeroPlayer } from "./_components/hero-player";
import { PricingBlock } from "./_components/pricing-plans";
import { Soundstage } from "./_components/soundstage";
import { TemplateChrome } from "./_components/template-chrome";
import { ENGINE_POINTS, FEATURES, GLASS_SOFT, METRICS, PRESS, ROUTES, TESTIMONIALS } from "./_data";
import { display, mono } from "./_fonts";

export default function GlassLandingPage() {
  return (
    <TemplateChrome active="home">
      {/* ── Hero ────────────────────────────────────────────── */}
      <section id="top" className="mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-14 md:grid-cols-[1.02fr_0.98fr] md:items-center md:px-8 md:pb-28 md:pt-20">
        <div>
          <p
            className={`${mono.className} noc-rise mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] tracking-[0.18em] text-[#7DE3E0]`}
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
            SPATIAL AUDIO, MASTERED LIVE
          </p>
          <h1 className={`${display.className} noc-rise text-[3.1rem] font-medium leading-[0.98] tracking-tight md:text-[4.6rem]`} style={{ animationDelay: "80ms" }}>
            Your music,
            <br />
            <em className="text-[#7DE3E0]">unfurled</em>
            <br />
            into space.
          </h1>
          <p
            className="noc-rise mt-7 max-w-md text-base leading-relaxed text-[#E7F2F0]/60 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Nocturne renders every stem into a room you can walk through — head-tracked, lossless, and
            mastered as it plays. Put on any headphones and step inside the mix.
          </p>
          <div className="noc-rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "240ms" }}>
            <Link
              href={ROUTES.pricing}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-6 py-3.5 text-sm font-semibold text-[#04191A] shadow-[0_14px_44px_-12px_rgba(125,227,224,0.65)] transition-transform hover:-translate-y-0.5"
            >
              Start listening
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={ROUTES.features}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-[#E7F2F0] backdrop-blur-md transition-colors hover:bg-white/10"
            >
              Hear a demo
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <p className={`${mono.className} noc-rise mt-8 text-[11px] tracking-wide text-[#E7F2F0]/35`} style={{ animationDelay: "320ms" }}>
            FREE FOREVER FOR LISTENERS · NO CARD · ANY HEADPHONES
          </p>
        </div>

        {/* Hero player — pure CSS product art */}
        <HeroPlayer />
      </section>

      {/* ── Press marquee ───────────────────────────────────── */}
      <section className="overflow-hidden border-y border-white/[0.06] py-7">
        <p className={`${mono.className} mb-5 text-center text-[10px] tracking-[0.24em] text-[#E7F2F0]/30`}>
          HEARD ABOUT IN
        </p>
        <div className="noc-marquee flex w-max items-center gap-14 pr-14">
          {[...PRESS, ...PRESS].map((name, i) => (
            <span key={i} className={`${display.className} whitespace-nowrap text-xl italic text-[#E7F2F0]/30`}>
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────── */}
      <section id="engine" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={`${mono.className} mb-4 flex items-center gap-2 text-xs tracking-[0.22em] text-[#7DE3E0]`}>
              <Waves className="h-4 w-4" />
              THE ENGINE
            </p>
            <h2 className={`${display.className} max-w-xl text-4xl font-medium leading-[1.02] md:text-5xl`}>
              Six pieces, tuned for <em className="text-[#7DE3E0]">careful ears.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#E7F2F0]/50">
            One engine, split into the parts that matter — so spatial audio finally sounds like a place
            you are in, not an effect switched on over the top.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Link
              key={feature.title}
              href={ROUTES.features}
              className={`group rounded-2xl ${GLASS_SOFT} p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20`}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-white/15 to-white/[0.02] transition-transform duration-300 group-hover:scale-110">
                  <feature.icon className="h-5 w-5 text-[#7DE3E0]" strokeWidth={1.75} />
                </span>
                <span className={`${mono.className} text-[10px] tracking-[0.18em] text-[#E7F2F0]/30`}>
                  {feature.label}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-[#E7F2F0]/55">{feature.body}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Spatial showcase ────────────────────────────────── */}
      <section id="spaces" className="border-y border-white/[0.06]">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-28">
          <div>
            <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#7DE3E0]`}>THE SOUNDSTAGE</p>
            <h2 className={`${display.className} text-4xl font-medium leading-[1.02] md:text-5xl`}>
              A room you can <em className="text-[#7DE3E0]">stand inside.</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#E7F2F0]/60">
              Nocturne places every source on a real stage around the listener. The rings show a live
              mix — five instruments positioned in space, sweeping past your ears as the track plays.
              Move, and the geometry moves with you.
            </p>
            <ul className="mt-8 space-y-3">
              {ENGINE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#E7F2F0]/75">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#7DE3E0]/30 bg-[#7DE3E0]/10">
                    <Check className="h-3 w-3 text-[#7DE3E0]" strokeWidth={2.5} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* CSS-drawn soundstage */}
          <Soundstage />
        </div>
      </section>

      {/* ── Metrics ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className={`grid gap-px overflow-hidden rounded-2xl ${GLASS_SOFT} sm:grid-cols-2 lg:grid-cols-4`}>
          {METRICS.map((metric) => (
            <div key={metric.value} className="bg-white/[0.01] p-7">
              <p className={`${display.className} text-4xl font-medium tracking-tight text-[#7DE3E0] md:text-5xl`}>
                {metric.value}
              </p>
              <p className="mt-3 text-[13px] leading-snug text-[#E7F2F0]/55">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <p className={`${mono.className} mb-12 text-xs tracking-[0.22em] text-[#7DE3E0]`}>FROM THE STUDIOS</p>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <figure key={testimonial.name} className={`flex flex-col rounded-2xl ${GLASS_SOFT} p-7`}>
              <Quote className="h-6 w-6 text-[#7DE3E0]/50" fill="currentColor" strokeWidth={0} />
              <blockquote className={`${display.className} mt-4 flex-1 text-xl italic leading-[1.35] text-[#E7F2F0]/90`}>
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold">{testimonial.name}</p>
                <p className={`${mono.className} mt-1 text-[11px] tracking-wide text-[#E7F2F0]/40`}>
                  {testimonial.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Pricing ─────────────────────────────────────────── */}
      <section id="pricing" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <PricingBlock ctaHref={ROUTES.pricing} />
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section id="faq" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-28">
        <div>
          <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#7DE3E0]`}>QUESTIONS</p>
          <h2 className={`${display.className} text-4xl font-medium leading-[1.02] md:text-5xl`}>
            Asked, <em className="text-[#7DE3E0]">answered.</em>
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#E7F2F0]/50">
            Anything else and a real engineer answers the shared inbox within a business day.
          </p>
        </div>
        <FaqList />
      </section>

      {/* ── Final CTA ───────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 80% at 50% 120%, rgba(125,227,224,0.3), transparent 62%)," +
              "radial-gradient(ellipse 50% 60% at 20% 0%, rgba(16,185,129,0.18), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center md:px-8 md:py-32">
          <p className={`${mono.className} mb-6 text-xs tracking-[0.22em] text-[#7DE3E0]`}>PRESS PLAY</p>
          <h2 className={`${display.className} mx-auto max-w-2xl text-4xl font-medium leading-[1.02] md:text-6xl`}>
            Put on your headphones.
            <br />
            <em className="text-[#7DE3E0]">Step inside the mix.</em>
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={ROUTES.pricing}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-7 py-4 text-sm font-semibold text-[#04191A] shadow-[0_16px_50px_-14px_rgba(125,227,224,0.7)] transition-transform hover:-translate-y-0.5"
            >
              Open Nocturne free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <span className={`${mono.className} text-[11px] tracking-wide text-[#E7F2F0]/35`}>
              LISTENER PLAN, FREE FOREVER
            </span>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
