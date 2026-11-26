"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { TEMPLATE_BASE_PATH, formatDate, type Post } from "../_data";

// ---------------------------------------------------------------------------
// Reading progress
// ---------------------------------------------------------------------------

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px]">
      <div
        className="h-full transition-[width] duration-150 ease-out"
        style={{
          width: `${progress}%`,
          background: "oklch(0.55 0.15 250)",
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Article
// ---------------------------------------------------------------------------

export function PostArticle({
  post,
  previous,
  next,
}: {
  post: Post;
  previous?: Post;
  next?: Post;
}) {
  const [activeHeading, setActiveHeading] = useState("");
  const contentRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleScroll() {
      if (!contentRef.current) return;
      const headingElements = contentRef.current.querySelectorAll("h2[id]");
      let current = "";
      for (const el of headingElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) {
          current = el.id;
        }
      }
      setActiveHeading(current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post.slug]);

  return (
    <div className="animate-[fadeIn_0.6s_ease-out]">
      <ReadingProgress />

      {/* Article header */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href={`${TEMPLATE_BASE_PATH}/posts`}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--yh-muted)] hover:text-[var(--yh-text)] transition-colors duration-300 mb-8 no-underline"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 hover:-translate-x-0.5"
            >
              <path
                d="M10 12L6 8L10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to posts
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] tracking-wide text-[var(--yh-accent)]">
              {post.category}
            </span>
            <span className="text-[var(--yh-border)]">/</span>
            <span className="text-[11px] text-[var(--yh-muted)]/60">
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-[2.5rem] font-semibold leading-[1.2] tracking-tight text-[var(--yh-text)] mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-[var(--yh-muted)]">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
        </div>
      </section>

      {/* Content + TOC */}
      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex gap-16">
            {/* Main content */}
            <article ref={contentRef} className="flex-1 max-w-3xl">
              {post.content.map((paragraph, idx) => {
                const heading = post.headings[idx];
                return (
                  <div key={idx}>
                    {heading && (
                      <h2
                        id={heading.id}
                        className="text-xl font-semibold text-[var(--yh-text)] mt-12 mb-4 scroll-mt-24"
                      >
                        {heading.text}
                      </h2>
                    )}
                    <p className="text-[15px] leading-[1.8] text-[var(--yh-text)]/85 mb-6">
                      {paragraph}
                    </p>
                  </div>
                );
              })}
            </article>

            {/* TOC sidebar */}
            <aside className="hidden lg:block w-48 shrink-0">
              <div className="sticky top-32">
                <p className="text-[10px] font-medium tracking-widest uppercase text-[var(--yh-muted)]/50 mb-4">
                  On this page
                </p>
                <nav className="space-y-2">
                  {post.headings.map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        document
                          .getElementById(heading.id)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`block text-[13px] leading-snug transition-all duration-300 no-underline ${
                        activeHeading === heading.id
                          ? "text-[var(--yh-accent)] translate-x-0.5"
                          : "text-[var(--yh-muted)] hover:text-[var(--yh-text)]"
                      }`}
                      style={{
                        transitionTimingFunction:
                          "cubic-bezier(0.34, 1.56, 0.64, 1)",
                      }}
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Post nav */}
      <section className="border-t border-[var(--yh-border)] py-12">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex justify-between">
            <div>
              {previous && (
                <Link
                  href={`${TEMPLATE_BASE_PATH}/posts/${previous.slug}`}
                  className="text-left group no-underline"
                >
                  <p className="text-[11px] text-[var(--yh-muted)] mb-1">
                    Previous
                  </p>
                  <p className="text-sm font-medium text-[var(--yh-text)] group-hover:text-[var(--yh-accent)] transition-colors">
                    {previous.title}
                  </p>
                </Link>
              )}
            </div>
            <div>
              {next && (
                <Link
                  href={`${TEMPLATE_BASE_PATH}/posts/${next.slug}`}
                  className="text-right group no-underline"
                >
                  <p className="text-[11px] text-[var(--yh-muted)] mb-1">Next</p>
                  <p className="text-sm font-medium text-[var(--yh-text)] group-hover:text-[var(--yh-accent)] transition-colors">
                    {next.title}
                  </p>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
