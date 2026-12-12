import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { ContactForm } from "../_components/contact-form";
import { ABOUT, AGENTS, SERVICES, STATS, STUDIO, archivo, initials, mono, serifItalic } from "../_data";

export const metadata: Metadata = {
  title: "About - HAUS Architectural Brokerage",
  description: "The firm behind the register: three partners, one studio in Sausalito, and a practice built around reading the drawings.",
};

export default function AboutPage() {
  return (
    <TemplateChrome active="about">
      {/* ── Story ───────────────────────────────────────────────── */}
      <section id="story" className="relative z-10 border-b border-[#1A1712]/12">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
          <p className={`${mono.className} mb-6 flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#B4552D]`}>
            <span className="inline-block h-2 w-2 bg-[#B4552D]" />
            {ABOUT.eyebrow}
          </p>
          <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
            <div>
              <h1 className={`${archivo.className} text-[2.5rem] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-[#1A1712] md:text-[3.6rem]`}>
                A brokerage
                <br />
                built around
                <br />
                the <span className={`${serifItalic.className} font-normal normal-case text-[#B4552D]`}>drawing.</span>
              </h1>
              <p className={`${serifItalic.className} mt-7 max-w-md text-lg leading-relaxed text-[#1A1712]/70`}>{ABOUT.lede}</p>
            </div>
            <div className="space-y-5">
              {ABOUT.story.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-[15px] leading-8 text-[#1A1712]/65">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-px border border-[#1A1712]/12 bg-[#1A1712]/12 md:grid-cols-3">
            {ABOUT.principles.map((principle) => (
              <div key={principle.no} className="flex flex-col bg-[#F7F6F3] p-7">
                <span className={`${mono.className} text-2xl text-[#B4552D]`}>{principle.no}</span>
                <h2 className="mt-5 text-lg font-semibold">{principle.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#1A1712]/60">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────────── */}
      <section id="services" className="relative z-10 border-b border-[#1A1712]/12 bg-[#F2EFE8]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8 md:py-24">
          <div>
            <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>WHAT WE DO</p>
            <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.6rem]`}>
              Four ways we <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>work</span>.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-[#1A1712]/65">
              Representation, listing, valuation, and the quiet introductions that never reach the open market. One
              partner owns each engagement from brief to keys.
            </p>
            <Link
              href="/templates/real-estate/about#contact"
              className={`${mono.className} mt-8 inline-flex items-center gap-2 border-b border-[#1A1712]/30 pb-1 text-[13px] tracking-[0.12em] text-[#1A1712]/70 transition-colors hover:border-[#B4552D] hover:text-[#B4552D]`}
            >
              START A CONVERSATION
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#1A1712]/12 border-y border-[#1A1712]/12">
            {SERVICES.map((service) => (
              <div key={service.no} className="flex gap-6 py-7">
                <span className={`${mono.className} shrink-0 text-2xl text-[#B4552D]`}>{service.no}</span>
                <div>
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#1A1712]/60">{service.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats band ──────────────────────────────────────────── */}
      <section className="relative z-10 bg-[#1A1712] text-[#F7F6F3]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <p className={`${mono.className} mb-10 text-[11px] tracking-[0.24em] text-[#C9754E]`}>BY THE NUMBERS</p>
          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.value} className="border-l border-[#F7F6F3]/15 pl-5 pr-4">
                <p className={`${mono.className} text-4xl tracking-tight text-[#C9754E] md:text-5xl`}>{stat.value}</p>
                <p className="mt-3 text-[13px] leading-snug text-[#F7F6F3]/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Agents ──────────────────────────────────────────────── */}
      <section id="agents" className="relative z-10 border-b border-[#1A1712]/12">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>THE AGENTS</p>
              <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.6rem]`}>
                People who read the <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>drawings</span>.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#1A1712]/55">
              Small by design. Three partners, each anchored in one region, each with a decade of closings behind them.
            </p>
          </div>

          <div className="grid gap-px border border-[#1A1712]/12 bg-[#1A1712]/12 md:grid-cols-3">
            {AGENTS.map((agent) => (
              <div key={agent.name} className="flex flex-col bg-[#F7F6F3] p-7">
                <div className="flex items-center gap-4">
                  <span className={`${archivo.className} grid h-14 w-14 place-items-center border border-[#1A1712]/20 text-lg font-semibold tracking-tight text-[#1A1712]`}>
                    {initials(agent.name)}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-tight">{agent.name}</h3>
                    <p className={`${mono.className} mt-1 text-[11px] tracking-[0.12em] text-[#1A1712]/50`}>{agent.role}</p>
                  </div>
                </div>
                <p className={`${serifItalic.className} mt-5 text-[15px] leading-relaxed text-[#1A1712]/70`}>{agent.note}</p>
                <div className="mt-auto flex items-center gap-4 pt-6">
                  <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#1A1712]/40`}>{agent.area.toUpperCase()}</span>
                  <a href={agent.phoneHref} aria-label={`Call ${agent.name}`} className="ml-auto text-[#1A1712]/50 transition-colors hover:text-[#B4552D]">
                    <Phone className="h-4 w-4" />
                  </a>
                  <a href={`mailto:${agent.email}`} aria-label={`Email ${agent.name}`} className="text-[#1A1712]/50 transition-colors hover:text-[#B4552D]">
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────────────── */}
      <section id="contact" className="relative z-10">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8 md:py-24">
          <div>
            <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>THE STUDIO</p>
            <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.6rem]`}>
              Come by the <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>chandlery</span>.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-[#1A1712]/65">{STUDIO.note}</p>

            <div className="mt-8 border border-[#1A1712]/15 bg-[#FBFAF7] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B4552D]" />
                <address className={`${mono.className} not-italic text-[12px] leading-relaxed text-[#1A1712]/70`}>
                  {STUDIO.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <p className={`${mono.className} mt-5 text-[11px] leading-relaxed tracking-[0.1em] text-[#1A1712]/45`}>{STUDIO.hours}</p>
              <div className="mt-5 space-y-2 border-t border-[#1A1712]/12 pt-5">
                <a href={STUDIO.phoneHref} className={`${mono.className} flex items-center gap-2 text-[12px] text-[#1A1712]/60 transition-colors hover:text-[#B4552D]`}>
                  <Phone className="h-3.5 w-3.5" />
                  {STUDIO.phone}
                </a>
                <a href={`mailto:${STUDIO.email}`} className={`${mono.className} flex items-center gap-2 text-[12px] text-[#1A1712]/60 transition-colors hover:text-[#B4552D]`}>
                  <Mail className="h-3.5 w-3.5" />
                  {STUDIO.email}
                </a>
              </div>
            </div>
          </div>

          <div>
            <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>WRITE TO US</p>
            <ContactForm subject="the HAUS studio" />
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
