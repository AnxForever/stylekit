import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { POST_ITEMS } from "../_data";

export const dynamic = "force-static";

export default function AnxBlogIndexPage() {
  const newestPost = POST_ITEMS[0];
  const oldestPost = POST_ITEMS[POST_ITEMS.length - 1];

  return (
    <TemplateChrome active="blog">
      <section className="relative overflow-hidden px-4 pb-24 pt-32 md:pb-28 md:pt-40">
        <div className="pointer-events-none absolute -left-16 top-40 h-72 w-72 bg-[var(--accent-blue)]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 top-24 h-64 w-64 bg-[var(--accent-green)]/25 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-[1fr_320px] md:items-end">
            <div>
              <span className="inline-block -rotate-2 border-2 border-black bg-[var(--accent-blue)] px-3 py-1 text-[10px] font-black tracking-[0.15em]">
                LOGS / INDEX
              </span>
              <h1 className="mt-4 text-[56px] font-black uppercase leading-[0.84] tracking-[-0.06em] md:text-[110px]">
                LATEST
                <br />
                <span className="bg-gradient-to-r from-[var(--accent-green)] to-[var(--accent-blue)] bg-clip-text text-transparent">
                  LOGS
                </span>
              </h1>
              <p className="mt-4 font-mono text-sm text-zinc-600">
                {"// technical notes + process"}
              </p>
            </div>

            <div className="-rotate-2 border-4 border-black bg-black p-5 font-mono text-sm text-[var(--accent-green)] shadow-[8px_8px_0_#7aff00]">
              <p>{"// archive"}</p>
              <p>{String(POST_ITEMS.length).padStart(2, "0")} POSTS</p>
              <p>
                {oldestPost.isoDate.slice(0, 4)} — {newestPost.isoDate.slice(0, 4)}
              </p>
              <p className="text-white/40">{"/* nothing deleted */"}</p>
            </div>
          </div>

          <div className="mt-14 space-y-5">
            {POST_ITEMS.map((post) => (
              <Link
                key={post.slug}
                href={`/templates/anx-blog/blog/${post.slug}`}
                className="group block border-4 border-black bg-white p-5 shadow-[6px_6px_0_#000] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none md:p-6"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-start gap-4 md:gap-6">
                    <span className="min-w-10 text-3xl font-black tracking-[-0.06em] text-zinc-300 md:text-4xl">
                      {post.index}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="border-2 border-black bg-[var(--accent-blue)] px-2 py-0.5 text-[9px] font-black tracking-[0.14em] uppercase">
                          {post.category}
                        </span>
                        <span className="text-[10px] font-black tracking-[0.14em] text-zinc-500">
                          {post.readingTime} READ
                        </span>
                      </div>
                      <h2 className="mt-3 text-2xl font-black leading-tight tracking-[-0.03em] md:text-3xl">
                        {post.title}
                      </h2>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
                        {post.excerpt}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border-2 border-black bg-zinc-100 px-2 py-1 text-[10px] font-black tracking-[0.14em]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 text-xs font-black tracking-[0.14em] text-zinc-600 md:flex-col md:items-end">
                    <time dateTime={post.isoDate}>{post.date}</time>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-4 border-4 border-black bg-[var(--accent-yellow)] p-6 shadow-[6px_6px_0_#000] md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] font-black tracking-[0.16em] uppercase">
                {"// want the rest of the story?"}
              </p>
              <p className="mt-2 text-2xl font-black tracking-[-0.03em]">
                Meet the person behind the logs.
              </p>
            </div>
            <Link
              href="/templates/anx-blog/about"
              className="inline-flex shrink-0 items-center gap-2 border-4 border-black bg-black px-5 py-3 text-xs font-black tracking-[0.12em] text-white uppercase shadow-[4px_4px_0_#555] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              About ANX
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
