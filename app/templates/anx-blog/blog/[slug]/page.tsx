import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { TemplateChrome } from "../../_components/template-chrome";
import { POST_ITEMS, getPost } from "../../_data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return POST_ITEMS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post
    ? {
        title: `${post.title} — Anx Blog`,
        description: post.excerpt,
      }
    : { title: "Post not found — Anx Blog" };
}

export default async function AnxBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const postIndex = POST_ITEMS.findIndex((entry) => entry.slug === post.slug);
  const previousPost = postIndex > 0 ? POST_ITEMS[postIndex - 1] : undefined;
  const nextPost =
    postIndex < POST_ITEMS.length - 1 ? POST_ITEMS[postIndex + 1] : undefined;

  return (
    <TemplateChrome active="blog">
      <article className="relative overflow-hidden px-4 pb-24 pt-32 md:pt-40">
        <div className="pointer-events-none absolute -right-16 top-32 h-72 w-72 bg-[var(--accent-violet)]/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <Link
            href="/templates/anx-blog/blog"
            className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.16em] uppercase hover:text-[var(--accent-pink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to logs
          </Link>

          <header className="mt-6 border-4 border-black bg-white p-6 shadow-[8px_8px_0_#000] md:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-black bg-[var(--accent-blue)] px-2 py-0.5 text-[9px] font-black tracking-[0.14em] uppercase">
                {post.category}
              </span>
              <span className="text-[10px] font-black tracking-[0.16em] text-zinc-500">
                POST {post.index} / {post.readingTime} READ
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-black uppercase leading-[0.92] tracking-[-0.05em] md:text-6xl">
              {post.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base font-bold leading-relaxed text-zinc-700">
              {post.lede}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t-4 border-black pt-4 text-[10px] font-black tracking-[0.14em]">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-black bg-[var(--accent-green)] px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-10 grid gap-10 md:grid-cols-[180px_minmax(0,1fr)]">
            <aside className="space-y-5 md:sticky md:top-28 md:self-start">
              <div className="border-2 border-black bg-black p-4 font-mono text-[11px] text-[var(--accent-green)]">
                <p className="text-white/40">{"// meta"}</p>
                <p className="mt-2">
                  <time dateTime={post.isoDate}>{post.date}</time>
                </p>
                <p>{post.readingTime} READ</p>
                <p>{post.category.toUpperCase()}</p>
              </div>
              <div className="border-2 border-black bg-[var(--accent-yellow)] p-4">
                <p className="text-[10px] font-black tracking-[0.16em] uppercase">
                  Filed under
                </p>
                <p className="mt-2 text-sm font-black tracking-[-0.01em]">
                  {post.category}
                </p>
              </div>
            </aside>

            <div className="min-w-0">
              {post.sections.map((section, index) => (
                <section key={section.heading} className="mb-10">
                  <h2 className="inline-block border-b-4 border-[var(--accent-pink)] pb-1 text-2xl font-black tracking-[-0.03em] md:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-8 text-zinc-700">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {index === 1 && post.quote ? (
                    <blockquote className="mt-8 border-4 border-black bg-[var(--accent-pink)] p-5 text-lg font-black leading-snug tracking-[-0.02em] text-white shadow-[6px_6px_0_#000]">
                      {post.quote}
                    </blockquote>
                  ) : null}
                </section>
              ))}

              <div className="mt-12 flex flex-col gap-4 border-4 border-black bg-white p-5 shadow-[5px_5px_0_#000] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] font-black tracking-[0.16em] text-zinc-500 uppercase">
                    {"// end of log"}
                  </p>
                  <p className="mt-2 text-xl font-black tracking-[-0.02em]">
                    More notes in the archive.
                  </p>
                </div>
                <Link
                  href="/templates/anx-blog/blog"
                  className="inline-flex shrink-0 items-center gap-2 border-4 border-black bg-black px-4 py-2.5 text-xs font-black tracking-[0.12em] text-white uppercase shadow-[4px_4px_0_#555] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                >
                  All logs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <nav
                aria-label="Post navigation"
                className="mt-10 grid gap-4 border-t-4 border-black pt-6 sm:grid-cols-2"
              >
                {previousPost ? (
                  <Link
                    href={`/templates/anx-blog/blog/${previousPost.slug}`}
                    className="group border-2 border-black bg-white p-4 transition-colors hover:bg-[var(--accent-blue)]/30"
                  >
                    <span className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.14em] uppercase">
                      <ArrowLeft className="h-3 w-3" />
                      Previous post
                    </span>
                    <span className="mt-3 block text-lg font-black leading-tight tracking-[-0.02em]">
                      {previousPost.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {nextPost ? (
                  <Link
                    href={`/templates/anx-blog/blog/${nextPost.slug}`}
                    className="group border-2 border-black bg-white p-4 text-right transition-colors hover:bg-[var(--accent-green)]/40 sm:text-right"
                  >
                    <span className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.14em] uppercase">
                      Next post
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="mt-3 block text-lg font-black leading-tight tracking-[-0.02em]">
                      {nextPost.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </div>
          </div>
        </div>
      </article>
    </TemplateChrome>
  );
}
