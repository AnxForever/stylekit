import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, User } from "lucide-react";

import { CategoryBadge } from "../../_components/category-badge";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  ARTICLES,
  SITE,
  TEMPLATE_BASE,
  getArticle,
  getArticleHref,
  getIssueArticles,
  getIssueForArticle,
  getIssueHref,
} from "../../_data";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article
    ? { title: `${article.title} — ${SITE.name}`, description: article.excerpt }
    : { title: `Story not found — ${SITE.name}` };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const issue = getIssueForArticle(article.slug);
  const alsoInIssue = issue
    ? getIssueArticles(issue).filter((entry) => entry.slug !== article.slug)
    : [];

  return (
    <TemplateChrome active="issues">
      <article className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <Link
          href={`${TEMPLATE_BASE}/issues`}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All issues
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <CategoryBadge category={article.category} />
            <span className="flex items-center gap-1 text-xs text-zinc-500">
              <Clock className="w-3 h-3" /> {article.readTime}
            </span>
            <span className="text-xs text-zinc-500">{article.date}</span>
            {issue ? (
              <Link
                href={getIssueHref(issue.slug)}
                className="text-xs font-semibold text-red-600 hover:underline"
              >
                {issue.number}
              </Link>
            ) : null}
          </div>

          <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight tracking-tight text-zinc-900">
            {article.title}
          </h1>

          <p className="mt-6 border-l-4 border-red-600 pl-4 text-base md:text-lg font-medium italic leading-relaxed text-zinc-600">
            {article.excerpt}
          </p>

          <div className="mt-8 flex items-center gap-3 pb-8 border-b border-zinc-200">
            <div
              className={`w-11 h-11 rounded-full ${article.accentColor} flex items-center justify-center flex-shrink-0`}
            >
              <User className="w-5 h-5 text-white/80" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900">{article.author}</p>
              <p className="text-xs text-zinc-500">{article.authorRole}</p>
            </div>
          </div>
        </header>

        <div className="pt-8">
          {article.content.split("\n\n").map((paragraph, index) => (
            <p
              key={index}
              className="mb-5 text-[15px] leading-relaxed text-zinc-700"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <footer className="mt-10 border-t border-zinc-200 pt-6">
          {issue ? (
            <>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">
                From {issue.number} · {issue.title}
              </p>
              <ul className="space-y-3">
                {alsoInIssue.map((entry) => (
                  <li key={entry.id}>
                    <Link
                      href={getArticleHref(entry.slug)}
                      className="group flex items-start gap-3"
                    >
                      <ArrowRight className="w-3.5 h-3.5 mt-1 text-zinc-300 group-hover:text-red-400 transition-colors flex-shrink-0" />
                      <span>
                        <span className="block font-serif text-base font-bold leading-snug text-zinc-900 group-hover:text-red-600 transition-colors">
                          {entry.title}
                        </span>
                        <span className="mt-1 block text-xs text-zinc-500">
                          {entry.author} · {entry.readTime}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={getIssueHref(issue.slug)}
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 transition-colors"
              >
                Read the full issue <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          ) : (
            <Link
              href={TEMPLATE_BASE}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 transition-colors"
            >
              Back to the latest stories <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </footer>
      </article>
    </TemplateChrome>
  );
}
