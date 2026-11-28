import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  CLIENTS,
  CONTACT,
  ELSEWHERE,
  SERVICES,
  SITE,
  STUDIO_BIO,
  STUDIO_FACTS,
  STUDIO_INTRO,
  TEMPLATE_BASE,
  getProjectHref,
} from "../_data";

export default function PortfolioGalleryAboutPage() {
  return (
    <TemplateChrome active="about">
      {/* ───── Hero ───── */}
      <section className="py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-5">
            Portfolio — Studio
          </p>
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
              Built for the
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
                long view.
              </span>
            </h1>
            <p className="max-w-sm text-sm md:text-base text-white/40 leading-relaxed md:pb-2">
              {STUDIO_INTRO}
            </p>
          </div>
        </div>
      </section>

      {/* ───── Studio ───── */}
      <section className="px-4 md:px-8 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-[0.35fr_0.65fr]">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em]">
            The Studio
          </p>
          <div className="max-w-2xl space-y-5 text-sm md:text-base text-white/60 leading-relaxed">
            {STUDIO_BIO.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Facts ───── */}
      <section className="px-4 md:px-8 pb-20 md:pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-6 md:grid-cols-4">
          {STUDIO_FACTS.map((fact) => (
            <div key={fact.label} className="border-t border-white/10 pt-4">
              <p className="text-xs text-white/30 uppercase tracking-widest mb-2">
                {fact.label}
              </p>
              <p className="text-sm font-medium text-white">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── Clients ───── */}
      <section id="clients" className="px-4 md:px-8 pb-20 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
              Clients
            </h2>
            <span className="text-xs font-mono text-white/25">
              {CLIENTS.length} engagements
            </span>
          </div>
          <div className="mt-6 border-t border-white/10">
            {CLIENTS.map((client) => (
              <Link
                key={client.name}
                href={getProjectHref(client.projectSlug)}
                className="group flex items-center justify-between gap-4 border-b border-white/10 py-4 text-white/70 hover:text-white transition-colors"
              >
                <span className="text-sm md:text-base font-medium">
                  {client.name}
                </span>
                <span className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:block text-xs text-white/25">
                    {client.sector}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Services ───── */}
      <section id="services" className="px-4 md:px-8 pb-20 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
            Services
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((service, index) => (
              <div
                key={service.title}
                className="border border-white/10 rounded-2xl p-6"
              >
                <p className="font-mono text-xs text-white/25">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-white/50 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Contact ───── */}
      <section id="contact" className="px-4 md:px-8 pb-20 scroll-mt-28">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-white/5 to-transparent p-8 md:p-12">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em]">
            {CONTACT.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl md:text-5xl font-black tracking-tight">
            {CONTACT.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm md:text-base text-white/50 leading-relaxed">
            {CONTACT.description}
          </p>
          <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-widest mb-2">
                Email
              </p>
              <p className="font-mono text-sm md:text-lg text-white">
                {SITE.email}
              </p>
              <p className="mt-2 text-xs text-white/30">
                {CONTACT.responseTime}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`${TEMPLATE_BASE}/work`}
                className="inline-flex items-center gap-2 bg-white text-black text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-white/90 transition-colors"
              >
                View the work
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href={TEMPLATE_BASE}
                className="inline-flex items-center gap-2 border border-white/15 text-white/70 text-sm font-semibold rounded-full px-5 py-2.5 hover:text-white hover:border-white/30 transition-colors"
              >
                Back home
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Elsewhere ───── */}
      <section id="elsewhere" className="px-4 md:px-8 pb-24 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
            Elsewhere
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/40 leading-relaxed">
            Process shots, long-form case studies, and studio notes live on
            these channels.
          </p>
          <div className="mt-6 border-t border-white/10">
            {ELSEWHERE.map((channel) => (
              <div
                key={channel.id}
                id={`elsewhere-${channel.id}`}
                className="scroll-mt-28 flex items-center justify-between gap-4 border-b border-white/10 py-5"
              >
                <div>
                  <p className="text-sm md:text-base font-semibold text-white">
                    {channel.label}
                  </p>
                  <p className="mt-1 text-xs text-white/35">{channel.note}</p>
                </div>
                <span className="font-mono text-xs text-white/40 shrink-0">
                  {channel.handle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
