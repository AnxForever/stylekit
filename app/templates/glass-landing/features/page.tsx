import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Waves } from "lucide-react";

import { Soundstage } from "../_components/soundstage";
import { TemplateChrome } from "../_components/template-chrome";
import { ENGINE_POINTS, FEATURES, GLASS_SOFT, METRICS, ROUTES, SPACE_PROFILES } from "../_data";
import { display, mono } from "../_fonts";

export const metadata: Metadata = {
  title: "Engine — Nocturne",
  description:
    "Every part of the Nocturne spatial engine in detail: head-tracking, live mastering, stem placement, lossless renders, room profiles, and offline playback.",
};

export default function GlassFeaturesPage() {
  return (
    <TemplateChrome active="features">
      {/* ── Page head ───────────────────────────────────────── */}
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-20 md:pt-20">
          <p className={`${mono.className} noc-rise mb-6 flex items-center gap-2 text-xs tracking-[0.22em] text-[#7DE3E0]`}>
            <Waves className="h-4 w-4" />
            THE ENGINE / 01
          </p>
          <h1
            className={`${display.className} noc-rise max-w-3xl text-[3rem] font-medium leading-[0.98] tracking-tight md:text-[4.4rem]`}
            style={{ animationDelay: "80ms" }}
          >
            Six pieces, tuned for <em className="text-[#7DE3E0]">careful ears.</em>
          </h1>
          <p
            className="noc-rise mt-7 max-w-xl text-base leading-relaxed text-[#E7F2F0]/60 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            One engine, split into the parts that matter — so spatial audio finally sounds like a place
            you are in, not an effect switched on over the top. Here is what each piece actually does,
            and what it sounds like when it is working.
          </p>
          <div className="noc-rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "240ms" }}>
            <Link
              href={ROUTES.pricing}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-6 py-3.5 text-sm font-semibold text-[#04191A] shadow-[0_14px_44px_-12px_rgba(125,227,224,0.65)] transition-transform hover:-translate-y-0.5"
            >
              See the plans
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-[#E7F2F0] backdrop-blur-md transition-colors hover:bg-white/10"
            >
              Ask an engineer
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feature detail ──────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="space-y-4">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.title}
              className={`group rounded-2xl ${GLASS_SOFT} p-6 transition-colors duration-300 hover:border-white/20 md:p-8`}
            >
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-white/15 to-white/[0.02] transition-transform duration-300 group-hover:scale-105">
                    <feature.icon className="h-5 w-5 text-[#7DE3E0]" strokeWidth={1.75} />
                  </span>
                  <span className={`${mono.className} text-[10px] tracking-[0.18em] text-[#E7F2F0]/40`}>
                    {feature.label}
                  </span>
                </div>
                <span className={`${mono.className} text-[10px] tracking-[0.18em] text-[#E7F2F0]/25`}>
                  {String(index + 1).padStart(2, "0")} / 06
                </span>
              </div>

              <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
                <div>
                  <h2 className={`${display.className} text-3xl font-medium leading-[1.05] md:text-4xl`}>
                    {feature.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#E7F2F0]/70">{feature.body}</p>
                </div>
                <div className="border-t border-white/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <p className="text-sm leading-relaxed text-[#E7F2F0]/55">{feature.detail}</p>
                  <ul className="mt-5 space-y-2.5">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#E7F2F0]/75">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7DE3E0]" strokeWidth={2.5} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Soundstage and rooms ────────────────────────────── */}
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

          <Soundstage />
        </div>

        <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h3 className={`${display.className} max-w-md text-3xl font-medium leading-[1.05] md:text-4xl`}>
              Four rooms, borrowed <em className="text-[#7DE3E0]">honestly.</em>
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-[#E7F2F0]/50">
              Each profile is a measured impulse response, captured in the room it names. Pairs with any
              pair of headphones, no surround rig involved.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SPACE_PROFILES.map((room, index) => (
              <article key={room.name} className={`rounded-2xl ${GLASS_SOFT} p-6`}>
                <span className={`${mono.className} text-[10px] tracking-[0.18em] text-[#7DE3E0]/70`}>
                  ROOM {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-4 text-base font-semibold leading-snug">{room.name}</h4>
                <p className="mt-3 text-sm leading-relaxed text-[#E7F2F0]/55">{room.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metrics ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="mb-10">
          <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#7DE3E0]`}>MEASURED</p>
          <h2 className={`${display.className} max-w-lg text-4xl font-medium leading-[1.02] md:text-5xl`}>
            Numbers, before <em className="text-[#7DE3E0]">adjectives.</em>
          </h2>
        </div>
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

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-16 md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-3 text-xs tracking-[0.22em] text-[#7DE3E0]`}>NEXT</p>
            <h2 className={`${display.className} max-w-md text-3xl font-medium leading-[1.05] md:text-4xl`}>
              Take it into <em className="text-[#7DE3E0]">a session.</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={ROUTES.pricing}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-6 py-3.5 text-sm font-semibold text-[#04191A] shadow-[0_14px_44px_-12px_rgba(125,227,224,0.65)] transition-transform hover:-translate-y-0.5"
            >
              Compare plans
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={ROUTES.contact}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-[#E7F2F0] backdrop-blur-md transition-colors hover:bg-white/10"
            >
              Contact the studio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
