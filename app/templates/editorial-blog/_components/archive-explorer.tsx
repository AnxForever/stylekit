"use client";

import { useEffect, useState } from "react";

import { ArticleFilters } from "./article-filters";
import { ArticleRow } from "./article-parts";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  CATEGORY_NOTES,
  PUBLICATION,
  type Article,
  type CategoryFilter,
} from "../_data";

function matchesQuery(article: Article, query: string) {
  const q = query.toLowerCase().trim();
  if (q === "") return true;
  return (
    article.title.toLowerCase().includes(q) ||
    article.excerpt.toLowerCase().includes(q) ||
    article.author.toLowerCase().includes(q) ||
    article.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}

export function ArchiveExplorer() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Footer links land here with a desk anchor (for example #technology).
  // Apply that desk so the target section is actually rendered.
  useEffect(() => {
    const applyDeskFromHash = () => {
      const id = window.location.hash.slice(1);
      const category = ARTICLE_CATEGORIES.find(
        (entry) => entry.toLowerCase() === id,
      );
      if (!category) return;

      setActiveCategory(category);
      setSearchQuery("");
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: "start" });
      });
    };

    applyDeskFromHash();
    window.addEventListener("hashchange", applyDeskFromHash);
    return () => window.removeEventListener("hashchange", applyDeskFromHash);
  }, []);

  const sections = ARTICLE_CATEGORIES.map((category) => ({
    category,
    articles: ARTICLES.filter(
      (article) =>
        article.category === category && matchesQuery(article, searchQuery),
    ),
  })).filter(
    (section) => activeCategory === "All" || section.category === activeCategory,
  );

  const visibleSections = sections.filter((section) => section.articles.length > 0);
  const resultCount = visibleSections.reduce(
    (total, section) => total + section.articles.length,
    0,
  );

  return (
    <div>
      {/* ------------------------------------------------------------------ */}
      {/* Archive masthead                                                     */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-6 py-14 md:py-16">
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-8 bg-zinc-900" />
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                  The Archive
                </p>
              </div>
              <h1 className="font-serif italic text-4xl md:text-5xl leading-tight text-zinc-900 mb-5">
                Every issue, back to the first.
              </h1>
              <p className="text-base text-zinc-600 leading-relaxed max-w-2xl">
                The complete index of {PUBLICATION.name} — grouped by desk and
                ordered by date. Browse a category, search the archive, or start
                with the most recent piece.
              </p>
            </div>

            <dl className="md:col-span-4 grid grid-cols-3 gap-4 md:border-l md:border-zinc-200 md:pl-8">
              {[
                [String(ARTICLES.length).padStart(2, "0"), "Articles"],
                [String(ARTICLE_CATEGORIES.length).padStart(2, "0"), "Desks"],
                [String(PUBLICATION.since), "Since"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-[10px] uppercase tracking-widest text-zinc-400">
                    {label}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-zinc-900">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ArticleFilters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        query={searchQuery}
        onQueryChange={setSearchQuery}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Grouped archive                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-zinc-900" />
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
              {resultCount} article{resultCount !== 1 ? "s" : ""}
              {activeCategory === "All" ? " in the archive" : ` in ${activeCategory}`}
            </p>
          </div>
          {searchQuery && (
            <p className="text-xs text-zinc-400">
              filtered by &ldquo;{searchQuery}&rdquo;
            </p>
          )}
        </div>

        {resultCount === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif italic text-xl text-zinc-400 mb-2">
              No articles found
            </p>
            <p className="text-sm text-zinc-400">
              Try adjusting your search or browsing a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-6 text-xs text-zinc-500 underline underline-offset-4 hover:text-zinc-900 transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {visibleSections.map((section) => {
              const newest = section.articles[0];
              const oldest = section.articles[section.articles.length - 1];

              return (
                <section
                  key={section.category}
                  id={section.category.toLowerCase()}
                  aria-labelledby={`archive-${section.category.toLowerCase()}`}
                  className="scroll-mt-28"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-zinc-200 pb-4">
                    <div>
                      <h2
                        id={`archive-${section.category.toLowerCase()}`}
                        className="font-serif italic text-3xl text-zinc-900"
                      >
                        {section.category}
                      </h2>
                      <p className="text-sm text-zinc-500 leading-relaxed mt-2 max-w-xl">
                        {CATEGORY_NOTES[section.category]}
                      </p>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400 whitespace-nowrap">
                      {section.articles.length} article
                      {section.articles.length !== 1 ? "s" : ""} &middot;{" "}
                      {oldest.date} &ndash; {newest.date}
                    </p>
                  </div>

                  <div className="divide-y divide-zinc-100">
                    {section.articles.map((article) => (
                      <ArticleRow key={article.id} article={article} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
