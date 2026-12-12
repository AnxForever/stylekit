import type { Metadata } from "next";
import Link from "next/link";

import { TemplateChrome } from "../_components/template-chrome";
import { POSTS, TEMPLATE_BASE_PATH, formatDate, groupByYear } from "../_data";

export const metadata: Metadata = {
  title: "Posts — Yohaku",
  description:
    "Every article on design engineering, typography, motion, and the craft of building for the web.",
};

export default function YohakuPostsPage() {
  const grouped = groupByYear(POSTS);
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));

  return (
    <TemplateChrome active="posts">
      <div className="animate-[fadeIn_0.6s_ease-out]">
        <section className="pt-32 pb-8 md:pt-40">
          <div className="mx-auto max-w-3xl px-6">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--yh-text)] mb-2">
              Posts
            </h1>
            <p className="text-sm text-[var(--yh-muted)]">
              {POSTS.length} articles on design, code, and craft.
            </p>
          </div>
        </section>

        <section className="pb-16">
          <div className="mx-auto max-w-3xl px-6">
            {years.map((year) => (
              <div key={year} className="mb-12 last:mb-0">
                <h2 className="text-sm font-medium text-[var(--yh-muted)]/50 mb-4 tracking-wide">
                  {year}
                </h2>
                <div className="space-y-0 divide-y divide-[var(--yh-border)]">
                  {grouped[year]?.map((post, idx) => (
                    <Link
                      key={post.slug}
                      href={`${TEMPLATE_BASE_PATH}/posts/${post.slug}`}
                      className="group block w-full text-left py-5 first:pt-0 last:pb-0 transition-all duration-500 hover:pl-2 no-underline"
                      style={{
                        animationDelay: `${idx * 80}ms`,
                        transitionTimingFunction:
                          "cubic-bezier(0.34, 1.56, 0.64, 1)",
                      }}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-medium text-[var(--yh-text)] group-hover:text-[var(--yh-accent)] transition-colors duration-300 truncate">
                            {post.title}
                          </h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[11px] text-[var(--yh-muted)]">
                              {post.category}
                            </span>
                            <span className="text-[var(--yh-border)]">/</span>
                            <span className="text-[11px] text-[var(--yh-muted)]/60">
                              {post.readTime}
                            </span>
                          </div>
                        </div>
                        <time className="shrink-0 text-xs text-[var(--yh-muted)]/60 tabular-nums">
                          {formatDate(post.date)}
                        </time>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
