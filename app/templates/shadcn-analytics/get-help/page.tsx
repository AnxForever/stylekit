"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, LifeBuoy, MessageCircleQuestion } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_ROUTES,
  PAGE_SUMMARIES,
  helpFaqs,
  supportLinks,
} from "../_data";

export default function ShadcnAnalyticsGetHelpPage() {
  const [openId, setOpenId] = useState<number | null>(helpFaqs[0].id);

  function toggle(id: number) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <TemplateChrome active="get-help">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Get Help</h2>
          <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES["get-help"]}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          {/* FAQ accordion */}
          <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm xl:col-span-2">
            <div className="flex items-center gap-2 border-b border-zinc-200 p-5 dark:border-zinc-800">
              <MessageCircleQuestion className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Frequently asked questions</h3>
            </div>
            <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {helpFaqs.map((faq) => {
                const open = faq.id === openId;
                return (
                  <li key={faq.id}>
                    <h4>
                      <button
                        type="button"
                        onClick={() => toggle(faq.id)}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${faq.id}`}
                        className="flex w-full items-start justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {faq.category}
                          </span>
                          <span className="mt-1 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {faq.question}
                          </span>
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform ${open ? "rotate-180" : ""}`}
                        />
                      </button>
                    </h4>
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-label={faq.question}
                      hidden={!open}
                      className="px-5 pb-4"
                    >
                      <p className="max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">{faq.answer}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-zinc-200 px-5 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              {helpFaqs.length} answers, expanded one at a time.
            </div>
          </section>

          {/* Support links */}
          <aside className="flex flex-col gap-4">
            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5">
              <div className="flex items-center gap-2">
                <LifeBuoy className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Go straight there</h3>
              </div>
              <ul className="mt-4 flex flex-col gap-2">
                {supportLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-start justify-between gap-3 rounded-lg border border-zinc-200 p-3 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
                    >
                      <span>
                        <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{link.label}</span>
                        <span className="mt-0.5 block text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                          {link.description}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-5">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Before you ask</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-4 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                <li>Check the freshness column in the data library for the source behind the number.</li>
                <li>Confirm the date range in the analytics header matches what you expect.</li>
                <li>Open search and look up the module, document, project, or dataset by name.</li>
              </ol>
              <Link
                href={ANALYTICS_ROUTES.search}
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
              >
                Open search
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </TemplateChrome>
  );
}
