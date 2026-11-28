import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Heart,
  MessageCircle,
} from "lucide-react";

import { TemplateChrome } from "../../_components/template-chrome";
import {
  BLOG_SITE,
  articles,
  getArticle,
  getArticleNeighbours,
} from "../../_data";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article
    ? { title: `${article.title} — Brutal Blog`, description: article.excerpt }
    : { title: "Post not found — Brutal Blog" };
}

function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <strong key={`${keyPrefix}-${index}`} className="font-black text-black">
        {part}
      </strong>
    ) : (
      <span key={`${keyPrefix}-${index}`}>{part}</span>
    )
  );
}

function ArticleBody({ content }: { content: string }) {
  return (
    <div className="max-w-none space-y-4 text-sm md:text-base leading-relaxed text-gray-800">
      {content.split("\n\n").map((block, blockIndex) => {
        const key = `block-${blockIndex}`;

        if (/^\*\*[^*]+\*\*$/.test(block.trim())) {
          return (
            <h2
              key={key}
              className="text-xl md:text-2xl font-black text-black mt-6 border-l-4 border-black pl-3 leading-tight"
            >
              {block.trim().replace(/\*\*/g, "")}
            </h2>
          );
        }

        const lines = block.split("\n");
        const firstBullet = lines.findIndex((line) => line.startsWith("- "));

        if (firstBullet === 0) {
          return (
            <ul key={key} className="space-y-1 pl-4">
              {lines
                .filter((line) => line.startsWith("- "))
                .map((item, itemIndex) => (
                  <li
                    key={`${key}-item-${itemIndex}`}
                    className="flex items-start gap-2"
                  >
                    <span className="font-black mt-0.5">-</span>
                    <span>{renderInline(item.slice(2), `${key}-${itemIndex}`)}</span>
                  </li>
                ))}
            </ul>
          );
        }

        if (firstBullet > 0) {
          return (
            <div key={key}>
              {lines.slice(0, firstBullet).map((line, lineIndex) => (
                <p key={`${key}-lead-${lineIndex}`}>
                  {renderInline(line, `${key}-lead-${lineIndex}`)}
                </p>
              ))}
              <ul className="mt-2 space-y-1 pl-4">
                {lines
                  .slice(firstBullet)
                  .filter((line) => line.startsWith("- "))
                  .map((item, itemIndex) => (
                    <li
                      key={`${key}-item-${itemIndex}`}
                      className="flex items-start gap-2"
                    >
                      <span className="font-black mt-0.5">-</span>
                      <span>
                        {renderInline(item.slice(2), `${key}-${itemIndex}`)}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          );
        }

        return <p key={key}>{renderInline(block, key)}</p>;
      })}
    </div>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const { newer, older } = getArticleNeighbours(article.slug);

  return (
    <TemplateChrome active="posts">
      <article className="px-4 md:px-8 lg:px-12 py-10 md:py-16">
        <div className="max-w-3xl mx-auto">
          <Link
            href={`${BLOG_SITE.basePath}/posts`}
            className="inline-flex items-center gap-2 text-xs font-black tracking-[0.14em] underline decoration-4 underline-offset-4 hover:bg-[#ccff00] px-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            ALL POSTS
          </Link>

          {/* Article Header */}
          <header className="mt-8 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div
              className="px-5 py-3 border-b-4 border-black flex items-center justify-between gap-3"
              style={{ backgroundColor: article.accentColor }}
            >
              <span className="text-[10px] font-black tracking-[0.15em] uppercase bg-black text-white px-2 py-1">
                {article.category}
              </span>
              <span className="text-[10px] font-black">{article.date}</span>
            </div>

            <div className="p-6 md:p-10">
              <h1 className="text-3xl md:text-5xl font-black leading-[0.95] tracking-[-0.02em] mb-5">
                {article.title}
              </h1>
              <p className="text-sm md:text-base leading-relaxed text-gray-600">
                {article.excerpt}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-black text-gray-500">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.readTime} read
                </span>
                <span className="flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.likes}
                </span>
                <span className="flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.comments}
                </span>
              </div>
            </div>
          </header>

          {/* Article Body */}
          <div className="mt-10 border-4 border-black bg-white p-6 md:p-10">
            <ArticleBody content={article.content} />

            <div className="mt-10 pt-6 border-t-4 border-black flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-black text-gray-500 tracking-widest">
                BY {article.author.toUpperCase()}
              </span>
              <Link
                href={`${BLOG_SITE.basePath}/about`}
                className="border-4 border-black bg-black text-[#ccff00] px-6 py-2 text-xs font-black tracking-[0.12em] shadow-[4px_4px_0px_0px_rgba(204,255,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                WHO WROTE THIS?
              </Link>
            </div>
          </div>

          {/* Previous / Next */}
          <nav
            aria-label="Post navigation"
            className="mt-10 grid gap-6 sm:grid-cols-2"
          >
            {newer ? (
              <Link
                href={`${BLOG_SITE.basePath}/posts/${newer.slug}`}
                className="group border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
              >
                <span className="flex items-center gap-1.5 text-[10px] font-black tracking-[0.14em] text-gray-500">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  NEWER POST
                </span>
                <span className="mt-4 block text-lg md:text-xl font-black leading-tight group-hover:underline decoration-4 underline-offset-4">
                  {newer.title}
                </span>
              </Link>
            ) : (
              <span />
            )}

            {older ? (
              <Link
                href={`${BLOG_SITE.basePath}/posts/${older.slug}`}
                className="group border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all sm:text-right"
              >
                <span className="flex items-center gap-1.5 text-[10px] font-black tracking-[0.14em] text-gray-500 sm:justify-end">
                  OLDER POST
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="mt-4 block text-lg md:text-xl font-black leading-tight group-hover:underline decoration-4 underline-offset-4">
                  {older.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </article>
    </TemplateChrome>
  );
}
