import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";

import { CategoryBadge } from "../../_components/category-badge";
import { IssueCover } from "../../_components/issue-cover";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  ISSUES,
  SITE,
  TEMPLATE_BASE,
  getArticleHref,
  getIssue,
  getIssueArticles,
  getIssueHref,
} from "../../_data";

export function generateStaticParams() {
  return ISSUES.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssue(slug);
  return issue
    ? { title: `${issue.number} — ${issue.title} — ${SITE.name}`, description: issue.summary }
    : { title: `Issue not found — ${SITE.name}` };
}

export default async function IssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) notFound();

  const articles = getIssueArticles(issue);
  const issueIndex = ISSUES.findIndex((entry) => entry.slug === issue.slug);
  const newerIssue = issueIndex > 0 ? ISSUES[issueIndex - 1] : undefined;
  const olderIssue =
    issueIndex < ISSUES.length - 1 ? ISSUES[issueIndex + 1] : undefined;

  return (
    <TemplateChrome active="issues">
      <article className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <Link
          href={`${TEMPLATE_BASE}/issues`}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All issues
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start">
          {/* Cover and issue briefs */}
          <div className="md:sticky md:top-8">
            <div className="overflow-hidden rounded-xl border border-zinc-200">
              <IssueCover issue={issue} className="aspect-[4/5]" />
            </div>

            <div className="mt-6 rounded-xl border border-zinc-200 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">
                Also in this issue
              </p>
              <ul className="space-y-4">
                {issue.briefs.map((brief) => (
                  <li key={brief.title}>
                    <p className="text-sm font-semibold leading-snug text-zinc-900">
                      {brief.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                      {brief.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Issue body */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest rounded px-2 py-0.5">
                {issue.kicker}
              </span>
              <span className="text-xs text-zinc-500">
                {issue.number}&nbsp;·&nbsp;{issue.date}
              </span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight tracking-tight text-zinc-900">
              {issue.title}
            </h1>

            <p className="mt-5 max-w-2xl text-sm text-zinc-600 leading-relaxed">
              {issue.summary}
            </p>

            {/* Editorial note */}
            <section aria-labelledby="issue-editorial-note" className="mt-10">
              <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-4">
                Editorial note
              </p>
              <div className="border-l-4 border-red-600 pl-6">
                {issue.editorialNote.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-serif text-lg md:text-xl font-medium leading-relaxed text-zinc-800 mb-4 last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-4 text-sm text-zinc-500">
                — {SITE.editorInChief}, Editor-in-Chief
              </p>
            </section>

            {/* Featured articles */}
            <section aria-labelledby="issue-features" className="mt-12">
              <div className="flex items-center justify-between mb-2">
                <h2
                  id="issue-features"
                  className="text-xs font-bold uppercase tracking-widest text-zinc-400"
                >
                  In this issue
                </h2>
                <span className="text-xs text-zinc-400">
                  {articles.length} feature{articles.length !== 1 ? "s" : ""}
                </span>
              </div>

              <ol className="border-t border-zinc-200 divide-y divide-zinc-200">
                {articles.map((article, index) => (
                  <li key={article.id} className="py-6">
                    <Link
                      href={getArticleHref(article.slug)}
                      className="group grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)]"
                    >
                      <span className="font-serif text-3xl font-bold leading-none text-zinc-200 group-hover:text-red-200 transition-colors">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <CategoryBadge category={article.category} small />
                          <span className="flex items-center gap-1 text-xs text-zinc-500">
                            <Clock className="w-3 h-3" /> {article.readTime}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-bold leading-tight text-zinc-900 group-hover:text-red-600 transition-colors">
                          {article.title}
                        </h3>
                        <p className="mt-2 text-sm text-zinc-600 leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                        <p className="mt-3 text-xs text-zinc-500">
                          {article.author}&nbsp;·&nbsp;{article.authorRole}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>

            {/* Issue navigation */}
            <nav
              aria-label="Issue navigation"
              className="mt-12 grid gap-4 border-t border-zinc-200 pt-6 sm:grid-cols-2"
            >
              {newerIssue ? (
                <Link
                  href={getIssueHref(newerIssue.slug)}
                  className="group block"
                >
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-zinc-400">
                    <ArrowLeft className="w-3 h-3" /> Newer issue
                  </span>
                  <span className="mt-2 block font-serif text-xl font-bold leading-snug text-zinc-900 group-hover:text-red-600 transition-colors">
                    {newerIssue.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {olderIssue ? (
                <Link
                  href={getIssueHref(olderIssue.slug)}
                  className="group block sm:text-right"
                >
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-zinc-400 sm:justify-end">
                    Older issue <ArrowRight className="w-3 h-3" />
                  </span>
                  <span className="mt-2 block font-serif text-xl font-bold leading-snug text-zinc-900 group-hover:text-red-600 transition-colors">
                    {olderIssue.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </div>
        </div>
      </article>
    </TemplateChrome>
  );
}
