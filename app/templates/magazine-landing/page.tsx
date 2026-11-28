"use client";

export const dynamic = "force-static";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  X,
  Search,
  Clock,
  User,
  ChevronRight,
  Mail,
  CheckCircle,
  Loader2,
} from "lucide-react";

import { CategoryBadge } from "./_components/category-badge";
import { TemplateChrome } from "./_components/template-chrome";
import {
  ARTICLES,
  CATEGORIES,
  EDITOR_QUOTE,
  SITE,
  TEMPLATE_BASE,
  getArticleHref,
  getFeaturedArticles,
  type Article,
  type CategoryFilter,
} from "./_data";

// ─── Sub-components ────────────────────────────────────────────────────────────

function ArticleModal({
  article,
  onClose,
}: {
  article: Article;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm overflow-y-auto py-8 px-4"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Modal header accent */}
        <div className={`h-1.5 w-full ${article.accentColor}`} />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors z-10"
          aria-label="Close article"
        >
          <X className="w-4 h-4 text-zinc-600" />
        </button>

        <div className="p-6 md:p-10">
          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <CategoryBadge category={article.category} />
            <span className="text-xs text-zinc-500 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {article.readTime}
            </span>
            <span className="text-xs text-zinc-500">{article.date}</span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight text-zinc-900 mb-4">
            {article.title}
          </h2>

          {/* Excerpt */}
          <p className="text-base text-zinc-600 font-medium leading-relaxed mb-6 border-l-4 border-red-600 pl-4 italic">
            {article.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-zinc-200">
            <div className={`w-10 h-10 rounded-full ${article.accentColor} flex items-center justify-center flex-shrink-0`}>
              <User className="w-5 h-5 text-white/80" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900">{article.author}</p>
              <p className="text-xs text-zinc-500">{article.authorRole}</p>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-zinc max-w-none">
            {article.content.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-zinc-700 leading-relaxed mb-5 text-[15px] font-sans"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Full story */}
          <Link
            href={getArticleHref(article.slug)}
            onClick={onClose}
            className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 transition-colors"
          >
            Read the full story <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function ArticleCard({
  article,
  onClick,
  variant = "grid",
}: {
  article: Article;
  onClick: () => void;
  variant?: "featured" | "grid";
}) {
  if (variant === "featured") {
    return (
      <button
        onClick={onClick}
        className="group text-left w-full rounded-xl overflow-hidden border border-zinc-200 hover:shadow-lg hover:border-zinc-300 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
      >
        <div className={`${article.accentColor} aspect-[16/9] relative flex items-end`}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="relative p-5 md:p-6">
            <CategoryBadge category={article.category} />
          </div>
        </div>
        <div className="p-5 md:p-6">
          <h2 className="font-serif text-xl md:text-2xl font-bold leading-tight text-zinc-900 mb-3 group-hover:text-red-600 transition-colors">
            {article.title}
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed mb-4 line-clamp-3">
            {article.excerpt}
          </p>
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <span className="font-semibold text-zinc-700">{article.author}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {article.readTime}
            </span>
            <span>·</span>
            <span>{article.date}</span>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="group text-left w-full flex flex-col border border-zinc-200 rounded-xl overflow-hidden hover:shadow-md hover:border-zinc-300 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
    >
      <div className={`${article.accentColor} aspect-[16/10] relative flex-shrink-0`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-black/40" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="mb-2">
          <CategoryBadge category={article.category} small />
        </div>
        <h3 className="font-serif text-base font-bold leading-snug text-zinc-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-3">
          {article.title}
        </h3>
        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 mb-3 flex-1">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-2 text-xs text-zinc-400 mt-auto">
          <span className="font-medium text-zinc-600">{article.author}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {article.readTime}
          </span>
        </div>
      </div>
    </button>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subscribeState, setSubscribeState] = useState<"idle" | "loading" | "success">("idle");

  const validateEmail = (value: string): string => {
    if (!value.trim()) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
    return "";
  };

  const handleSubscribe = () => {
    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      return;
    }
    setEmailError("");
    setSubscribeState("loading");
    setTimeout(() => {
      setSubscribeState("success");
    }, 1500);
  };

  return (
    <section
      id="subscribe"
      className="py-14 md:py-20 px-4 md:px-6 lg:px-8 bg-zinc-50 border-y border-zinc-200"
    >
      <div className="max-w-xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">
          Newsletter
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900 mb-4 leading-tight">
          Journalism worth your inbox
        </h2>
        <p className="text-sm text-zinc-600 mb-8 leading-relaxed">
          Curated analysis across politics, culture, technology, and business — delivered
          every Tuesday and Friday. Join 12,000+ readers.
        </p>

        {subscribeState === "success" ? (
          <div className="flex flex-col items-center gap-3 py-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
            <p className="text-base font-semibold text-zinc-900">You are subscribed.</p>
            <p className="text-sm text-zinc-500">
              Check your inbox for a confirmation email from {SITE.name}.
            </p>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(validateEmail(e.target.value));
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
                    handleSubscribe();
                  }}
                  placeholder="your@email.com"
                  aria-label="Email address"
                  aria-describedby={emailError ? "email-error" : undefined}
                  className={`w-full px-4 py-3 bg-white border rounded-lg text-sm focus:outline-none focus:ring-2 transition-all ${
                    emailError
                      ? "border-red-400 focus:ring-red-200"
                      : "border-zinc-300 focus:ring-red-200 focus:border-red-400"
                  }`}
                />
              </div>
              <button
                onClick={handleSubscribe}
                disabled={subscribeState === "loading"}
                className="flex-shrink-0 px-5 py-3 bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-red-700 disabled:opacity-70 transition-colors flex items-center gap-2"
              >
                {subscribeState === "loading" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Subscribe <Mail className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
            {emailError && (
              <p id="email-error" className="mt-2 text-xs text-red-600 text-left">
                {emailError}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function MagazineLandingTemplate() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);

  const featuredArticles = getFeaturedArticles();

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.author.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const gridArticles = filteredArticles.filter((a) => !a.isFeatured);

  return (
    <>
      <TemplateChrome active="home">
        <h1 className="sr-only">{SITE.name} — latest stories</h1>

        {/* ── Category nav + search ────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-3">
            <nav aria-label="Article categories" className="flex items-center gap-1 overflow-x-auto flex-shrink-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 ${
                    activeCategory === cat
                      ? "bg-red-600 text-white"
                      : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>

            {/* Search */}
            <div
              className={`relative flex items-center border rounded-lg transition-all ${
                searchFocused
                  ? "border-red-400 ring-2 ring-red-100"
                  : "border-zinc-200 bg-zinc-50"
              }`}
            >
              <Search className="w-3.5 h-3.5 text-zinc-400 ml-3 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="bg-transparent py-2 pl-2 pr-4 text-sm w-44 md:w-56 focus:outline-none placeholder:text-zinc-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mr-2 p-0.5 rounded-full hover:bg-zinc-200 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3 h-3 text-zinc-400" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── Featured Hero ────────────────────────────────────────────────── */}
        {!searchQuery && activeCategory === "All" && (
          <section className="py-8 md:py-12 px-4 md:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  Featured
                </h2>
                <div className="flex-1 mx-6 h-px bg-zinc-200" />
                <span className="text-xs text-zinc-400">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {featuredArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onClick={() => setSelectedArticle(article)}
                    variant="featured"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Divider ──────────────────────────────────────────────────────── */}
        {!searchQuery && activeCategory === "All" && (
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="border-t border-zinc-200" />
          </div>
        )}

        {/* ── Article Grid ─────────────────────────────────────────────────── */}
        <section className="py-8 md:py-12 lg:py-14 px-4 md:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                {searchQuery
                  ? `Results for "${searchQuery}"`
                  : activeCategory === "All"
                  ? "Latest"
                  : activeCategory}
              </h2>
              <span className="text-xs text-zinc-400">
                {filteredArticles.length} article{filteredArticles.length !== 1 ? "s" : ""}
              </span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-zinc-400 text-sm">
                  No articles found{searchQuery ? ` for "${searchQuery}"` : ""}.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="mt-4 text-xs font-semibold text-red-600 hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {(searchQuery || activeCategory !== "All"
                  ? filteredArticles
                  : gridArticles
                ).map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onClick={() => setSelectedArticle(article)}
                    variant="grid"
                  />
                ))}
              </div>
            )}

            {/* Issue archive prompt */}
            {filteredArticles.length > 0 && (
              <div className="mt-10 flex justify-center">
                <Link
                  href={`${TEMPLATE_BASE}/issues`}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 border border-red-200 hover:bg-red-50 rounded-lg px-5 py-2.5 transition-colors"
                >
                  Browse the issue archive <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* ── Sidebar Pull Quote ────────────────────────────────────────────── */}
        <section className="py-10 md:py-14 px-4 md:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 items-start border-t border-b border-zinc-200 py-10">
              <div className="md:col-span-2">
                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-4">
                  Editor&apos;s Note
                </p>
                <blockquote className="font-serif text-2xl md:text-3xl font-bold text-zinc-900 leading-snug border-l-4 border-red-600 pl-6">
                  &ldquo;{EDITOR_QUOTE.quote}&rdquo;
                </blockquote>
                <p className="mt-5 text-sm text-zinc-500">
                  — {EDITOR_QUOTE.attribution}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">
                  Most Read This Week
                </p>
                {ARTICLES.slice(0, 4).map((article, i) => (
                  <Link
                    key={article.id}
                    href={getArticleHref(article.slug)}
                    className="group flex items-start gap-3 text-left focus:outline-none"
                  >
                    <span className="font-serif text-3xl font-bold text-zinc-200 leading-none flex-shrink-0 group-hover:text-red-200 transition-colors">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-xs font-semibold leading-snug text-zinc-800 group-hover:text-red-600 transition-colors line-clamp-2">
                        {article.title}
                      </p>
                      <p className="text-[10px] text-zinc-400 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {article.readTime}
                      </p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-300 flex-shrink-0 mt-0.5 group-hover:text-red-400 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Newsletter ────────────────────────────────────────────────────── */}
        <NewsletterSection />
      </TemplateChrome>

      {/* ── Article Modal ──────────────────────────────────────────────────── */}
      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </>
  );
}
