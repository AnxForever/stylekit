"use client";

export const dynamic = "force-static";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";

import {
  ArticleArt,
  ArticleCard,
  AuthorAvatar,
  CategoryBadge,
} from "./_components/article-parts";
import { ArticleFilters } from "./_components/article-filters";
import { NewsletterSignup } from "./_components/newsletter-signup";
import { TemplateChrome } from "./_components/template-chrome";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  type CategoryFilter,
} from "./_data";

export default function EditorialBlogPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // ---------------------------------------------------------------------------
  // Filter logic
  // ---------------------------------------------------------------------------

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === "" ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.tags.some((tag) => tag.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  const featuredArticle = ARTICLES.find((article) => article.featured);

  // When filtering, show all filtered articles in the grid
  const showFeaturedHero =
    activeCategory === "All" && searchQuery === "" && featuredArticle;
  const articleGridItems = showFeaturedHero
    ? filteredArticles.filter((article) => !article.featured)
    : filteredArticles;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <TemplateChrome active="home">
      <ArticleFilters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        query={searchQuery}
        onQueryChange={setSearchQuery}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Featured Article Hero                                                */}
      {/* ------------------------------------------------------------------ */}
      {showFeaturedHero && featuredArticle && (
        <section className="border-b border-zinc-200">
          <div className="max-w-5xl mx-auto px-6 py-16 md:py-20">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8">
                <div className="flex items-center gap-3 mb-5">
                  <CategoryBadge category={featuredArticle.category} />
                  <span className="text-[10px] tracking-widest uppercase text-zinc-400">
                    Featured
                  </span>
                </div>

                <h1 className="font-serif italic text-4xl md:text-5xl xl:text-6xl leading-tight text-zinc-900 mb-6">
                  {featuredArticle.title}
                </h1>

                <p className="text-base md:text-lg text-zinc-600 leading-relaxed mb-8 max-w-2xl">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex items-center gap-4 mb-8">
                  <AuthorAvatar
                    initial={featuredArticle.authorInitial}
                    size="lg"
                  />
                  <div>
                    <p className="text-sm font-semibold text-zinc-800">
                      {featuredArticle.author}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {featuredArticle.date} &middot; {featuredArticle.readTime}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/templates/editorial-blog/posts/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white text-xs tracking-widest uppercase hover:bg-zinc-700 transition-colors"
                >
                  Read Article
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="md:col-span-4 hidden md:flex flex-col gap-3">
                <div className="border border-zinc-200">
                  <ArticleArt article={featuredArticle} tall />
                </div>
                <div className="h-px bg-zinc-900 w-16 mb-2 mt-3" />
                <div className="flex flex-wrap gap-2">
                  {featuredArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-zinc-500 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-sm tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-zinc-100">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400 mb-2">
                    In this issue
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {ARTICLES.length} articles across {ARTICLE_CATEGORIES.length}{" "}
                    categories — design, technology, business, and culture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Article Grid                                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        {!showFeaturedHero && (
          <h1 className="sr-only">Articles from The Editorial</h1>
        )}

        {/* Section label */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-zinc-900" />
            <h2 className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
              {showFeaturedHero
                ? "Latest Articles"
                : activeCategory === "All"
                  ? "All Articles"
                  : activeCategory}
            </h2>
          </div>
          {searchQuery && (
            <p className="text-xs text-zinc-400">
              {filteredArticles.length} result
              {filteredArticles.length !== 1 ? "s" : ""} for &ldquo;
              {searchQuery}&rdquo;
            </p>
          )}
        </div>

        {articleGridItems.length === 0 ? (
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
          <div className="grid sm:grid-cols-2 gap-6">
            {articleGridItems.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>

      <NewsletterSignup />
    </TemplateChrome>
  );
}
