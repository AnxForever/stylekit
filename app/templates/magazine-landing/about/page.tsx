import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  CONTACT,
  EDITORIAL_STANCE,
  MASTHEAD,
  SITE,
  TEMPLATE_BASE,
} from "../_data";

export const metadata: Metadata = {
  title: `About — ${SITE.name}`,
  description:
    "The masthead, editorial stance, and contact details for The Broadsheet, an independent magazine of politics, culture, technology, and business.",
};

export default function AboutPage() {
  return (
    <TemplateChrome active="about">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* ── About the publication ────────────────────────────────────────── */}
        <section className="py-10 md:py-14 border-b border-zinc-200">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">
            About
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-zinc-900">
            {SITE.name}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-600">
            {SITE.description}
          </p>

          <dl className="mt-8 grid gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                Founded
              </dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-900">2021</dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                Editor-in-Chief
              </dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-900">
                {SITE.editorInChief}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                Desk
              </dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-900">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-red-600 hover:text-red-700 transition-colors break-all"
                >
                  {CONTACT.email}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        {/* ── Masthead ─────────────────────────────────────────────────────── */}
        <section
          id="masthead"
          aria-labelledby="masthead-heading"
          className="scroll-mt-8 py-10 md:py-14 border-b border-zinc-200"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2
              id="masthead-heading"
              className="text-xs font-bold uppercase tracking-widest text-zinc-400"
            >
              Masthead
            </h2>
            <span className="text-xs text-zinc-400">
              {MASTHEAD.length} editors and correspondents
            </span>
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {MASTHEAD.map((person) => (
              <div key={person.name} className="border-t border-zinc-200 pt-4">
                <p className="font-serif text-lg font-bold text-zinc-900">
                  {person.name}
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-red-600">
                  {person.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                  {person.beat}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Editorial stance ─────────────────────────────────────────────── */}
        <section
          aria-labelledby="stance-heading"
          className="py-10 md:py-14 border-b border-zinc-200"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">
            {EDITORIAL_STANCE.heading}
          </p>
          <h2
            id="stance-heading"
            className="max-w-3xl font-serif text-3xl md:text-4xl font-bold leading-tight text-zinc-900"
          >
            {EDITORIAL_STANCE.lead}
          </h2>

          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div className="space-y-4 text-sm leading-relaxed text-zinc-600">
              {EDITORIAL_STANCE.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="border-l-4 border-red-600 pl-6">
              <p className="font-serif text-xl md:text-2xl font-bold leading-snug text-zinc-900">
                &ldquo;{EDITORIAL_STANCE.quote}&rdquo;
              </p>
              <footer className="mt-4 text-sm text-zinc-500">
                — {SITE.editorInChief}
              </footer>
            </blockquote>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {EDITORIAL_STANCE.principles.map((principle, index) => (
              <li key={principle.title} className="border-t border-zinc-200 pt-4">
                <span className="font-serif text-2xl font-bold text-zinc-200">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-sm font-bold text-zinc-900">
                  {principle.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                  {principle.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Contribute ───────────────────────────────────────────────────── */}
        <section
          id="contribute"
          aria-labelledby="contribute-heading"
          className="scroll-mt-8 py-10 md:py-14 border-b border-zinc-200"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">
            Contribute
          </p>
          <h2
            id="contribute-heading"
            className="font-serif text-3xl md:text-4xl font-bold leading-tight text-zinc-900"
          >
            Pitch the desk
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600">
            {CONTACT.channels[1].description}
          </p>

          <ul className="mt-6 grid gap-4 max-w-3xl">
            {CONTACT.pitchGuidance.map((guidance) => (
              <li
                key={guidance}
                className="flex gap-3 text-sm leading-relaxed text-zinc-600"
              >
                <span className="text-red-600 flex-shrink-0">—</span>
                <span>{guidance}</span>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${CONTACT.channels[1].email}`}
            className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 border border-red-200 hover:bg-red-50 rounded-lg px-5 py-2.5 transition-colors"
          >
            Pitch by email <Mail className="w-3.5 h-3.5" />
          </a>
        </section>

        {/* ── Contact ──────────────────────────────────────────────────────── */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-8 py-10 md:py-14"
        >
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="font-serif text-3xl md:text-4xl font-bold leading-tight text-zinc-900"
              >
                {CONTACT.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {CONTACT.lead}
              </p>

              <div className="mt-6 space-y-5 text-sm text-zinc-600">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    General desk
                  </p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-1 inline-block font-semibold text-zinc-900 hover:text-red-600 transition-colors break-all"
                  >
                    {CONTACT.email}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    Address
                  </p>
                  <address className="mt-1 not-italic leading-relaxed">
                    {CONTACT.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    Hours
                  </p>
                  <p className="mt-1">{CONTACT.hours}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {CONTACT.channels.map((channel) => (
                <div
                  key={channel.label}
                  className="rounded-xl border border-zinc-200 p-5 hover:border-zinc-300 transition-colors"
                >
                  <p className="text-sm font-bold text-zinc-900">{channel.label}</p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    {channel.description}
                  </p>
                  <a
                    href={`mailto:${channel.email}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                    {channel.email}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-10 text-xs text-zinc-400">
            Looking for a specific story?{" "}
            <Link
              href={`${TEMPLATE_BASE}/issues`}
              className="text-zinc-600 hover:text-red-600 transition-colors"
            >
              Browse the issue archive
            </Link>
            .
          </p>
        </section>
      </div>
    </TemplateChrome>
  );
}
