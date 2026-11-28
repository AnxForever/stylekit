import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { ContactForm } from "../_components/contact-form";
import { TemplateChrome } from "../_components/template-chrome";
import { CONTACT_OPTIONS, CONTACT_PROMISES, GLASS_SOFT, ROUTES, SITE } from "../_data";
import { display, mono } from "../_fonts";

export const metadata: Metadata = {
  title: "Contact — Nocturne",
  description:
    "Reach the Nocturne support inbox, a mastering engineer, or the label team. The demo form keeps its answers in the browser.",
};

export default function GlassContactPage() {
  return (
    <TemplateChrome active="contact">
      {/* ── Page head ───────────────────────────────────────── */}
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-20 md:pt-20">
          <p className={`${mono.className} noc-rise mb-6 flex items-center gap-2.5 text-xs tracking-[0.22em] text-[#7DE3E0]`}>
            <span className="noc-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#7DE3E0]" />
            CONTACT / 03
          </p>
          <h1
            className={`${display.className} noc-rise max-w-2xl text-[3rem] font-medium leading-[0.98] tracking-tight md:text-[4.4rem]`}
            style={{ animationDelay: "80ms" }}
          >
            Tell us what you <em className="text-[#7DE3E0]">heard.</em>
          </h1>
          <p
            className="noc-rise mt-7 max-w-xl text-base leading-relaxed text-[#E7F2F0]/60 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            A trial that refuses to start, a stem that will not sit still, or a catalog that needs to move
            all at once. The people who build the engine answer this inbox.
          </p>
          <p className={`${mono.className} noc-rise mt-8 text-[11px] tracking-wide text-[#E7F2F0]/35`} style={{ animationDelay: "240ms" }}>
            {SITE.email.toUpperCase()} · {SITE.hours} · REPLY WITHIN ONE BUSINESS DAY
          </p>
        </div>
      </section>

      {/* ── Who answers ─────────────────────────────────────── */}
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:grid-cols-3 md:px-8">
          {CONTACT_OPTIONS.map((option) => (
            <article key={option.label} className={`rounded-2xl ${GLASS_SOFT} p-6`}>
              <div className="mb-6 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-white/15 to-white/[0.02]">
                  <option.icon className="h-5 w-5 text-[#7DE3E0]" strokeWidth={1.75} />
                </span>
                <span className={`${mono.className} text-[10px] tracking-[0.18em] text-[#E7F2F0]/25`}>
                  {option.label}
                </span>
              </div>
              <h2 className="mb-2.5 text-base font-semibold">{option.title}</h2>
              <p className="text-sm leading-relaxed text-[#E7F2F0]/55">{option.body}</p>
              <p className={`${mono.className} mt-6 text-[10px] tracking-[0.16em] text-[#7DE3E0]/70`}>
                {option.meta}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Form ────────────────────────────────────────────── */}
      <section id="contact-form" className="border-b border-white/[0.06]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24">
          <div>
            <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#7DE3E0]`}>SEND A NOTE</p>
            <h2 className={`${display.className} text-4xl font-medium leading-[1.02] md:text-5xl`}>
              One form. <em className="text-[#7DE3E0]">No funnel.</em>
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#E7F2F0]/50">
              Name the track, the room profile, and what you expected to hear instead. A short note is
              enough to start.
            </p>
            <div className={`${mono.className} mt-10 space-y-3 text-[11px] tracking-[0.12em] text-[#E7F2F0]/40`}>
              {CONTACT_PROMISES.map((promise) => (
                <p key={promise} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#7DE3E0]" strokeWidth={2.5} />
                  {promise.toUpperCase()}
                </p>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ── Details ─────────────────────────────────────────── */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8 md:py-20">
        <div>
          <p className={`${mono.className} mb-3 text-[10px] tracking-[0.2em] text-[#E7F2F0]/35`}>THE STUDIO</p>
          <p className="text-sm leading-relaxed text-[#E7F2F0]/70">{SITE.location}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#E7F2F0]/45">{SITE.hours}</p>
        </div>
        <div>
          <p className={`${mono.className} mb-3 text-[10px] tracking-[0.2em] text-[#E7F2F0]/35`}>INBOXES</p>
          <p className="text-sm leading-relaxed text-[#E7F2F0]/70">{SITE.email}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#E7F2F0]/45">{SITE.inbox}</p>
        </div>
        <div>
          <p className={`${mono.className} mb-3 text-[10px] tracking-[0.2em] text-[#E7F2F0]/35`}>NEXT</p>
          <p className="text-sm leading-relaxed text-[#E7F2F0]/45">
            Comparing plans is usually faster than writing to us.
          </p>
          <Link
            href={ROUTES.pricing}
            className={`${mono.className} mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#7DE3E0] transition-colors hover:text-[#E7F2F0]`}
          >
            SEE THE PLANS
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </TemplateChrome>
  );
}
