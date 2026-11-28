import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

import {
  ArticleArt,
  ArticleCard,
  AuthorAvatar,
  CategoryBadge,
} from "../../_components/article-parts";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  ARTICLES,
  getAdjacentArticles,
  getArticle,
  getRelatedArticles,
  PUBLICATION,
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

  if (!article) {
    return { title: "Article not found — The Editorial" };
  }

  return {
    title: `${article.title} — The Editorial`,
    description: article.excerpt,
  };
}

export default async function EditorialArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const { previous, next } = getAdjacentArticles(article.slug);
  const relatedArticles = getRelatedArticles(article, 2);

  return (
    <TemplateChrome active="post">
      <article>
        {/* ---------------------------------------------------------------- */}
        {/* Article header                                                    */}
        {/* ---------------------------------------------------------------- */}
        <header className="max-w-3xl mx-auto px-6 pt-12">
          <Link
            href="/templates/editorial-blog/archive"
            className="text-[10px] uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors"
          >
            &larr; Back to Archive
          </Link>

          <div className="flex items-center gap-3 mt-8 mb-5">
            <CategoryBadge category={article.category} />
            <span className="text-[10px] tracking-widest uppercase text-zinc-400">
              {article.readTime}
            </span>
          </div>

          <h1 className="font-serif italic text-4xl md:text-5xl leading-tight text-zinc-900 mb-6">
            {article.title}
          </h1>

          <p className="text-base md:text-lg text-zinc-600 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="flex items-center gap-3 mt-8 pb-8 border-b border-zinc-200">
            <AuthorAvatar initial={article.authorInitial} size="lg" />
            <div>
              <p className="text-sm font-semibold text-zinc-800">
                {article.author}
              </p>
              <p className="text-xs text-zinc-400">
                <time dateTime={article.iso}>{article.date}</time> &middot;{" "}
                {article.readTime}
              </p>
            </div>
          </div>
        </header>

        {/* ---------------------------------------------------------------- */}
        {/* Cover                                                             */}
        {/* ---------------------------------------------------------------- */}
        <div className="max-w-3xl mx-auto px-6 pt-10">
          <div className="border border-zinc-200">
            <ArticleArt article={article} />
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Body                                                              */}
        {/* ---------------------------------------------------------------- */}
        <div className="max-w-3xl mx-auto px-6 py-12">
          <div className="space-y-6 text-zinc-700 leading-relaxed text-[15px]">
            {article.body.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-[17px] leading-relaxed text-zinc-800 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:italic first-letter:leading-[0.8] first-letter:text-zinc-900"
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-zinc-100">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-zinc-500 bg-zinc-50 border border-zinc-200 px-3 py-1 rounded-sm tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 p-6 bg-zinc-50 border border-zinc-200 text-center">
            <p className="font-serif italic text-lg text-zinc-800 mb-1">
              Enjoying this piece?
            </p>
            <p className="text-sm text-zinc-500 mb-4">
              Subscribe to {PUBLICATION.name} for full access to every article.
            </p>
            <Link
              href="/templates/editorial-blog#subscribe"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-zinc-900 text-white text-xs tracking-widest uppercase hover:bg-zinc-700 transition-colors"
            >
              Subscribe to Read More
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Related articles                                                   */}
        {/* ---------------------------------------------------------------- */}
        <section className="border-t border-zinc-200 bg-zinc-50">
          <div className="max-w-5xl mx-auto px-6 py-14">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-8 bg-zinc-900" />
              <h2 className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                Related Reading
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.id} article={related} />
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Article navigation                                                 */}
        {/* ---------------------------------------------------------------- */}
        <nav
          aria-label="Article navigation"
          className="max-w-5xl mx-auto grid gap-4 px-6 py-10 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/templates/editorial-blog/posts/${previous.slug}`}
              className="border border-zinc-200 p-5 transition-colors hover:border-zinc-400"
            >
              <span className="text-[10px] uppercase tracking-widest text-zinc-400">
                &larr; Newer Piece
              </span>
              <span className="mt-3 block font-serif italic text-2xl leading-snug text-zinc-900">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/templates/editorial-blog/posts/${next.slug}`}
              className="border border-zinc-200 p-5 text-right transition-colors hover:border-zinc-400"
            >
              <span className="text-[10px] uppercase tracking-widest text-zinc-400">
                Older Piece &rarr;
              </span>
              <span className="mt-3 block font-serif italic text-2xl leading-snug text-zinc-900">
                {next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </TemplateChrome>
  );
}
