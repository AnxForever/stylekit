import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { IssueCover } from "../_components/issue-cover";
import { TemplateChrome } from "../_components/template-chrome";
import {
  ISSUES,
  SITE,
  TEMPLATE_BASE,
  getArticleHref,
  getIssueArticles,
  getIssueHref,
} from "../_data";

export const metadata: Metadata = {
  title: `Issues — ${SITE.name}`,
  description:
    "Every issue of The Broadsheet: the current edition and the full archive of reported features on politics, culture, technology, and business.",
};

export default function IssuesPage() {
  const [latest, ...archive] = ISSUES;
  const latestArticles = getIssueArticles(latest);

  return (
    <TemplateChrome active="issues">
      {/* ── Page header ──────────────────────────────────────────────────── */}
      <section className="border-b border-zinc-200 py-10 md:py-14 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">
            The archive
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-zinc-900">
            Issues
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-zinc-600 leading-relaxed">
            We publish a new edition every week. Each one gathers the reporting we
            have finished, the arguments we are still having, and the notes that did
            not fit anywhere else.
          </p>
          <p className="mt-6 text-xs uppercase tracking-widest text-zinc-400">
            {ISSUES.length} editions&nbsp;·&nbsp;February 2026
          </p>
        </div>
      </section>

      {/* ── Current issue ────────────────────────────────────────────────── */}
      <section className="py-10 md:py-14 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-start">
            <Link
              href={getIssueHref(latest.slug)}
              className="block w-full max-w-sm rounded-xl overflow-hidden border border-zinc-200 hover:shadow-lg hover:border-zinc-300 transition-all duration-300"
            >
              <IssueCover issue={latest} className="aspect-[4/5]" />
            </Link>

            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest rounded px-2 py-0.5">
                  Current issue
                </span>
                <span className="text-xs text-zinc-500">
                  {latest.number}&nbsp;·&nbsp;{latest.date}
                </span>
              </div>

              <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight text-zinc-900">
                <Link
                  href={getIssueHref(latest.slug)}
                  className="hover:text-red-600 transition-colors"
                >
                  {latest.title}
                </Link>
              </h2>

              <p className="mt-4 max-w-xl text-sm text-zinc-600 leading-relaxed">
                {latest.summary}
              </p>

              <div className="mt-6 border-t border-zinc-200 divide-y divide-zinc-200">
                {latestArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={getArticleHref(article.slug)}
                    className="group flex items-baseline justify-between gap-4 py-3"
                  >
                    <span className="font-serif text-base font-bold leading-snug text-zinc-900 group-hover:text-red-600 transition-colors">
                      {article.title}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-zinc-400 whitespace-nowrap">
                      <Clock className="w-3 h-3" /> {article.readTime}
                    </span>
                  </Link>
                ))}
              </div>

              <Link
                href={getIssueHref(latest.slug)}
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 transition-colors"
              >
                Read the issue <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Earlier issues ───────────────────────────────────────────────── */}
      <section className="border-t border-zinc-200 py-10 md:py-14 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
              Earlier issues
            </h2>
            <span className="text-xs text-zinc-400">
              {archive.length} issue{archive.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {archive.map((issue) => {
              const articles = getIssueArticles(issue);
              return (
                <Link
                  key={issue.slug}
                  href={getIssueHref(issue.slug)}
                  className="group block"
                >
                  <IssueCover
                    issue={issue}
                    className="aspect-[4/5] rounded-xl border border-zinc-200 group-hover:border-zinc-300 transition-colors"
                  />
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-lg font-bold leading-snug text-zinc-900 group-hover:text-red-600 transition-colors">
                      {issue.title}
                    </h3>
                    <span className="text-xs text-zinc-400 whitespace-nowrap">
                      {issue.number}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    {issue.date}&nbsp;·&nbsp;{articles.length} feature
                    {articles.length !== 1 ? "s" : ""}
                  </p>
                </Link>
              );
            })}
          </div>

          <p className="mt-10 text-xs text-zinc-400">
            Looking for something specific?{" "}
            <Link
              href={TEMPLATE_BASE}
              className="text-zinc-600 hover:text-red-600 transition-colors"
            >
              Start from the latest stories
            </Link>
            .
          </p>
        </div>
      </section>
    </TemplateChrome>
  );
}
