import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  FEATURES,
  PLATFORM_CAPABILITIES,
  STATS,
  TEMPLATE_BASE,
  neuIn,
  neuOut,
  neuOutLg,
  neuSubtle,
} from "../_data";

export default function NeumorphismFeaturesPage() {
  return (
    <TemplateChrome active="features">
      {/* ── Intro ──────────────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full ${neuIn} mb-8`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-xs font-semibold text-indigo-600 tracking-wide uppercase">
              The full platform tour
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight tracking-tight">
            Every detail,
            <br />
            <span className="text-indigo-600">softly engineered.</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Four foundations carry the whole product: live collaboration,
            analytics you can act on, security that holds up to an audit, and
            sync that survives a dead connection. Here is what sits inside each
            one.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-indigo-600 text-white font-semibold shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff] hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_6px_rgba(79,70,229,0.4)] transition-all duration-200"
            >
              Start for free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/pricing`}
              className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-gray-700 font-semibold ${neuOut} hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] transition-all duration-200`}
            >
              Compare plans
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Detailed feature breakdown ─────────────────────────────────────────── */}
      <section className="pb-8 px-6 md:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className={`p-8 md:p-10 rounded-3xl ${neuOutLg}`}
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex items-center gap-4 md:flex-col md:items-start">
                    <div
                      className={`w-16 h-16 shrink-0 rounded-2xl ${neuIn} flex items-center justify-center`}
                    >
                      <Icon className="w-7 h-7 text-indigo-600" />
                    </div>
                    <span className="text-xs font-semibold text-indigo-600 tracking-widest uppercase md:mt-2">
                      {String(index + 1).padStart(2, "0")} / {feature.shortDesc}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                      {feature.title}
                    </h2>
                    <p className="text-gray-500 leading-relaxed max-w-2xl">
                      {feature.detail}
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {feature.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className={`flex items-start gap-2.5 px-4 py-3 rounded-xl ${neuSubtle}`}
                        >
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-indigo-600" />
                          <span className="text-sm text-gray-600">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`w-full md:w-40 shrink-0 rounded-2xl ${neuIn} px-5 py-6 text-center`}
                  >
                    <p className="text-2xl font-bold text-gray-800">
                      {feature.metric.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-gray-500 uppercase tracking-wide">
                      {feature.metric.label}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center py-8 px-4 rounded-2xl ${neuOut} text-center`}
              >
                <span className="text-3xl font-bold text-gray-800 mb-1">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Also included ──────────────────────────────────────────────────────── */}
      <section className="pb-16 md:pb-24 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3">
              Also included
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              The quiet parts that matter
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {PLATFORM_CAPABILITIES.map((capability) => (
              <div
                key={capability.title}
                className={`p-5 rounded-2xl ${neuSubtle} transition-all duration-200 hover:shadow-[2px_2px_4px_#b8bcc2,-2px_-2px_4px_#ffffff]`}
              >
                <div
                  className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center ${neuIn}`}
                >
                  <Check className="w-4 h-4 text-indigo-600" />
                </div>
                <h3 className="text-sm font-semibold text-gray-800 mb-1.5">
                  {capability.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>

          {/* Closing CTA */}
          <div className={`mt-10 p-8 md:p-10 rounded-3xl ${neuOutLg}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                  Ready to see it with your own workspace?
                </h2>
                <p className="text-sm text-gray-500">
                  Fourteen days, every feature unlocked. No card required.
                </p>
              </div>
              <Link
                href={`${TEMPLATE_BASE}/contact`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-600 text-white font-semibold text-sm shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff] hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_6px_rgba(79,70,229,0.4)] transition-all duration-200"
              >
                Start your free trial
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
