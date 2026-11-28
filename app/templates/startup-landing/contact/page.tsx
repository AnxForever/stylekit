import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { ContactForm } from "../_components/contact-form";
import { TemplateChrome } from "../_components/template-chrome";
import { CONTACT_OPTIONS, SITE, TEMPLATE_BASE } from "../_data";
import { mono } from "../_fonts";

const LEGAL_POINTS = ["Privacy requests", "Terms questions", "DPA and SCC reviews", "Subprocessor list"];

export default function StartupContactPage() {
  return (
    <TemplateChrome active="contact">
      {/* ── Page head ───────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-14 md:px-10 md:py-20">
          <div className="flex items-center gap-3">
            <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>06</span>
            <span className="h-px w-8 bg-[#1D4ED8]" />
            <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
              OPEN CHANNEL
            </span>
          </div>
          <h1 className="fd-rise mt-5 max-w-3xl text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.03em] md:text-[3.4rem]">
            Tell us what the <span className="text-[#1D4ED8]">pipeline</span> owes you.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#111110]/55 md:text-base">
            Evaluation, migration, procurement, or one stubborn job that refuses to cache. The same
            engineers who build the runner answer this inbox, usually within a business day.
          </p>
          <p className={`${mono.className} mt-7 text-[11px] tracking-wide text-[#111110]/40`}>
            {SITE.email.toUpperCase()} · MON-FRI · REPLY WITHIN ONE BUSINESS DAY
          </p>
        </div>
      </section>

      {/* ── Options ─────────────────────────────────────────────── */}
      <section id="sales" className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-14 md:px-10 md:py-16">
          <div className="grid border-l border-t border-[#111110]/10 sm:grid-cols-3">
            {CONTACT_OPTIONS.map((option) => (
              <article key={option.label} className="border-b border-r border-[#111110]/10 p-7">
                <div className="mb-6 flex items-center justify-between">
                  <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#1D4ED8]`}>
                    {option.label}
                  </span>
                  <span className="h-1.5 w-1.5 bg-[#1D4ED8]" />
                </div>
                <h2 className="text-lg font-semibold tracking-[-0.01em]">{option.title}</h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#111110]/55">{option.body}</p>
                <p className={`${mono.className} mt-6 text-[10px] tracking-[0.16em] text-[#111110]/40`}>
                  {option.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form ────────────────────────────────────────────────── */}
      <section id="request" className="border-b border-[#111110]/10">
        <div className="mx-auto grid max-w-6xl gap-12 border-x border-[#111110]/10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>07</span>
              <span className="h-px w-8 bg-[#1D4ED8]" />
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                SEND THE DETAILS
              </span>
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] md:text-[2.4rem] md:leading-[1.05]">
              One form.
              <br />
              No funnel.
            </h2>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#111110]/55">
              Name the repository, the slowest job, and how many engineers are behind it. You will get a
              plan, not a demo calendar.
            </p>
            <div className={`${mono.className} mt-10 space-y-3 text-[11px] tracking-[0.12em] text-[#111110]/40`}>
              <p className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#1D4ED8]" strokeWidth={2.5} />
                NO CARD FOR THE FIRST 14 DAYS
              </p>
              <p className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#1D4ED8]" strokeWidth={2.5} />
                ENGINEERS ON THE FIRST CALL
              </p>
              <p className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#1D4ED8]" strokeWidth={2.5} />
                MIGRATION PLAN IN 48 HOURS
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ── Legal ───────────────────────────────────────────────── */}
      <section id="legal" className="border-b border-[#111110]/10">
        <div className="mx-auto grid max-w-6xl gap-10 border-x border-[#111110]/10 px-5 py-16 md:grid-cols-[1fr_1fr] md:items-start md:px-10 md:py-20">
          <div>
            <div className="flex items-center gap-3">
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>08</span>
              <span className="h-px w-8 bg-[#1D4ED8]" />
              <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                LEGAL & COMPLIANCE
              </span>
            </div>
            <h2 className="mt-5 text-2xl font-bold tracking-[-0.02em] md:text-[2rem] md:leading-[1.1]">
              Paperwork, without the theatre.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#111110]/55">
              Privacy requests, terms questions, DPA reviews, and subprocessor lists all start in the same
              inbox: <span className={`${mono.className} text-[#111110]/80`}>{SITE.legal}</span>. The form
              above reaches the same team, with no ticket queue in between.
            </p>
          </div>
          <ul className="grid gap-px border border-[#111110]/10 bg-[#111110]/10 sm:grid-cols-2">
            {LEGAL_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 bg-[#FAFAF7] px-5 py-4 text-[14px] text-[#111110]/65"
              >
                <Check className="h-4 w-4 shrink-0 text-[#1D4ED8]" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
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
                  STILL READING
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] md:text-[2.4rem] md:leading-[1.05]">
                The tour is <span className="text-[#1D4ED8]">ten minutes.</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <Link
                href={TEMPLATE_BASE}
                className="group inline-flex items-center gap-2 bg-[#FAFAF7] px-6 py-3.5 text-sm font-semibold text-[#0C0C0A] transition-colors hover:bg-[#1D4ED8] hover:text-white"
              >
                Back to Foundry
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={`${TEMPLATE_BASE}/pricing`}
                className={`${mono.className} inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-[13px] text-white/70 transition-colors hover:border-[#1D4ED8] hover:text-white`}
              >
                Compare plans
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
