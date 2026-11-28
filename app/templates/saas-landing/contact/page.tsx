import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import { ContactForm } from "../_components/contact-form";
import { TemplateChrome } from "../_components/template-chrome";
import { CONTACT_OPTIONS, SITE, TEMPLATE_BASE } from "../_data";
import { mono, serif } from "../_fonts";

const LEGAL_POINTS = ["Privacy requests", "Terms questions", "DPA and SCC reviews", "Subprocessor list"];

export default function SaasContactPage() {
  return (
    <TemplateChrome active="contact">
      {/* ── Page head ───────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 md:px-8 md:pb-20 md:pt-24">
          <p className={`${mono.className} mdn-rise mb-6 flex items-center gap-2.5 text-xs tracking-[0.22em] text-[#FF4D00]`}>
            <span className="mdn-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
            02 / OPEN CHANNEL
          </p>
          <h1
            className={`${serif.className} mdn-rise max-w-3xl text-[2.9rem] leading-[1.02] md:text-[4.4rem]`}
            style={{ animationDelay: "80ms" }}
          >
            Tell us what <em className="text-[#FF4D00]">production</em> owes you.
          </h1>
          <p
            className="mdn-rise mt-6 max-w-lg text-base leading-relaxed text-[#EDEAE0]/60 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Evaluation, procurement, account access, or a single stubborn regression — the same engineers who
            build the instruments answer this inbox.
          </p>
          <p className={`${mono.className} mdn-rise mt-8 text-[11px] tracking-wide text-[#EDEAE0]/35`} style={{ animationDelay: "240ms" }}>
            {SITE.email.toUpperCase()} · MON-FRI · REPLY WITHIN ONE BUSINESS DAY
          </p>
        </div>
      </section>

      {/* ── Options ─────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto grid max-w-6xl gap-px bg-[#EDEAE0]/10 px-5 py-14 sm:grid-cols-3 md:px-8">
          {CONTACT_OPTIONS.map((option) => (
            <article key={option.label} className="bg-[#0B0B0E] p-6">
              <div className="mb-6 flex items-center justify-between">
                <option.icon className="h-5 w-5 text-[#EDEAE0]/70" strokeWidth={1.5} />
                <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#EDEAE0]/25`}>
                  {option.label}
                </span>
              </div>
              <h2 className="mb-2.5 text-base font-medium">{option.title}</h2>
              <p className="text-sm leading-relaxed text-[#EDEAE0]/50">{option.body}</p>
              <p className={`${mono.className} mt-6 text-[10px] tracking-[0.16em] text-[#FF4D00]/80`}>
                {option.meta}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Form ────────────────────────────────────────────────── */}
      <section id="contact-form" className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24">
          <div>
            <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#FF4D00]`}>SEND A SIGNAL</p>
            <h2 className={`${serif.className} text-4xl leading-[1.05] md:text-5xl`}>
              One form. <em>No funnel.</em>
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#EDEAE0]/50">
              Tell us the service, the symptom, and roughly how much telemetry you produce. We will answer with
              a plan, not a demo calendar.
            </p>
            <div className={`${mono.className} mt-10 space-y-3 text-[11px] tracking-[0.12em] text-[#EDEAE0]/40`}>
              <p className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#FF4D00]" strokeWidth={2.5} />
                NO CARD FOR THE FIRST 14 DAYS
              </p>
              <p className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#FF4D00]" strokeWidth={2.5} />
                ENGINEERS ON THE FIRST CALL
              </p>
              <p className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#FF4D00]" strokeWidth={2.5} />
                SECURITY PACKET ON REQUEST
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ── Legal ───────────────────────────────────────────────── */}
      <section id="legal" className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1fr] md:items-start md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#FF4D00]`}>LEGAL & COMPLIANCE</p>
            <h2 className={`${serif.className} text-3xl leading-[1.05] md:text-4xl`}>
              Paperwork, <em>without</em> the theatre.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#EDEAE0]/50">
              Privacy requests, terms questions, DPA reviews, and subprocessor lists all start in the same
              inbox: <span className={`${mono.className} text-[#EDEAE0]/80`}>{SITE.legal}</span>. The form above
              reaches the same team, no ticket queue in between.
            </p>
          </div>
          <ul className="grid gap-px bg-[#EDEAE0]/10 sm:grid-cols-2">
            {LEGAL_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5 bg-[#0B0B0E] px-5 py-4 text-sm text-[#EDEAE0]/65">
                <Check className="h-4 w-4 shrink-0 text-[#FF4D00]" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-16 md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-3 text-xs tracking-[0.22em] text-[#FF4D00]`}>STILL READING</p>
            <h2 className={`${serif.className} text-3xl leading-[1.05] md:text-4xl`}>
              The tour is <em>ten minutes.</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={TEMPLATE_BASE}
              className="group inline-flex items-center gap-2 bg-[#EDEAE0] px-6 py-3.5 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#FF4D00]"
            >
              Back to Meridian
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/pricing`}
              className={`${mono.className} inline-flex items-center gap-2 border-b border-[#EDEAE0]/30 pb-1 text-sm text-[#EDEAE0]/70 transition-colors hover:border-[#FF4D00] hover:text-[#EDEAE0]`}
            >
              Compare plans
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
