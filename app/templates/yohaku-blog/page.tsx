import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { POSTS, TEMPLATE_BASE_PATH, THOUGHTS, formatDate } from "./_data";

export const dynamic = "force-static";

export default function YohakuBlogHomePage() {
  const recentPosts = POSTS.slice(0, 3);

  return (
    <TemplateChrome active="home">
      <div className="animate-[fadeIn_0.6s_ease-out]">
        {/* Hero */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="mx-auto max-w-3xl px-6">
            <h1
              className="text-4xl md:text-5xl font-semibold leading-[1.15] tracking-tight text-[var(--yh-text)] mb-4"
              style={{
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              Hi, I&apos;m Yohaku
            </h1>
            <p className="text-lg md:text-xl text-[var(--yh-muted)] leading-relaxed max-w-xl">
              A developer who cares about the spaces between things.
              Writing about design engineering, typography, and the craft of building for the web.
            </p>
          </div>
        </section>

        {/* Activity / Recent */}
        <section className="pb-16">
          <div className="mx-auto max-w-3xl px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xs font-medium tracking-widest uppercase text-[var(--yh-muted)]">
                Recent Writing
              </h2>
              <Link
                href={`${TEMPLATE_BASE_PATH}/posts`}
                className="text-xs text-[var(--yh-accent)] hover:underline underline-offset-4 transition-colors no-underline"
              >
                View all
              </Link>
            </div>

            <div className="space-y-0 divide-y divide-[var(--yh-border)]">
              {recentPosts.map((post, idx) => (
                <Link
                  key={post.slug}
                  href={`${TEMPLATE_BASE_PATH}/posts/${post.slug}`}
                  className="group block w-full text-left py-6 first:pt-0 transition-all duration-500 hover:pl-2 no-underline"
                  style={{
                    animationDelay: `${idx * 100}ms`,
                    transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-[var(--yh-muted)] mb-1.5 tracking-wide">
                        {post.category}
                      </p>
                      <h3 className="text-base md:text-lg font-medium text-[var(--yh-text)] group-hover:text-[var(--yh-accent)] transition-colors duration-300 leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--yh-muted)] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                    <time className="shrink-0 text-xs text-[var(--yh-muted)]/70 pt-0.5">
                      {formatDate(post.date)}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Thinking / Short thoughts */}
        <section className="pb-16">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-xs font-medium tracking-widest uppercase text-[var(--yh-muted)] mb-8">
              Thinking
            </h2>
            <div className="space-y-6">
              {THOUGHTS.map((thought, idx) => (
                <div
                  key={idx}
                  className="border-l-2 border-[var(--yh-border)] pl-4 py-1 transition-all duration-500 hover:border-[var(--yh-accent)] hover:pl-5"
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  <p className="text-sm text-[var(--yh-text)] leading-relaxed">
                    {thought.text}
                  </p>
                  <time className="text-[11px] text-[var(--yh-muted)]/60 mt-1 block">
                    {thought.time}
                  </time>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
