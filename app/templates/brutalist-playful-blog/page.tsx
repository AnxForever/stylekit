"use client";

export const dynamic = "force-static";

import { useState } from "react";
import { Sparkles, Search, X } from "lucide-react";

import { ArticleCard } from "./_components/article-card";
import { TemplateChrome } from "./_components/template-chrome";
import { articles, BLOG_SITE, categories } from "./_data";

type SubscribeState = "idle" | "loading" | "success";

export default function BrutalistPlayfulBlogTemplate() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subscribeState, setSubscribeState] = useState<SubscribeState>("idle");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" ||
      article.category.toLowerCase() === activeCategory.toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      query === "" ||
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const validateEmail = (value: string): string => {
    if (!value.trim()) return "Email address is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Please enter a valid email address.";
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

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailError) setEmailError("");
  };

  return (
    <TemplateChrome active="home">
      {/* Hero */}
      <section className="py-12 md:py-20 lg:py-28 px-4 md:px-8 lg:px-12 border-b-4 border-black bg-white relative overflow-hidden">
        <div className="absolute top-8 right-8 w-32 h-32 bg-[#ccff00] border-4 border-black rotate-12 hidden lg:block" />
        <div className="absolute bottom-12 left-12 w-20 h-20 bg-black border-4 border-black -rotate-6 hidden lg:block" />

        <div className="max-w-6xl mx-auto relative">
          <div className="inline-block -rotate-2 border-4 border-black bg-black px-4 py-2 mb-6 shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]">
            <span className="text-xs font-black tracking-[0.15em] text-[#ccff00]">
              NO SAFE OPINIONS HERE
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black uppercase leading-[0.85] tracking-[-0.04em]">
            <span className="block">THINK</span>
            <span className="block text-transparent [-webkit-text-stroke:3px_#000]">
              LOUD
            </span>
            <span className="block">
              <span className="bg-[#ccff00] px-2">SHIP</span>{" "}
              <span className="bg-black text-white px-2">WEIRD</span>
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-sm md:text-base leading-relaxed text-gray-700">
            {BLOG_SITE.tagline}
          </p>
        </div>
      </section>

      {/* Search + Category Filter */}
      <section
        id="blog"
        className="py-8 px-4 md:px-8 lg:px-12 border-b-4 border-black bg-white"
      >
        <div className="max-w-6xl mx-auto space-y-4">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full border-4 border-black pl-10 pr-4 py-2.5 font-mono text-sm font-bold focus:outline-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:shadow-[4px_4px_0px_0px_rgba(204,255,0,1)] transition-all bg-white placeholder:text-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center hover:bg-gray-100 rounded-sm"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`border-4 border-black px-4 py-1.5 text-[11px] font-black tracking-[0.14em] transition-all ${
                  activeCategory === cat
                    ? "bg-black text-[#ccff00] shadow-none translate-x-[2px] translate-y-[2px]"
                    : "bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Results count */}
          <p className="text-xs font-black tracking-widest mb-6 text-gray-500">
            {filteredArticles.length} ARTICLE
            {filteredArticles.length !== 1 ? "S" : ""} FOUND
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-20 border-4 border-black border-dashed">
              <p className="text-2xl font-black mb-2">NOTHING FOUND</p>
              <p className="text-sm text-gray-500">
                Try a different search term or category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-6 border-4 border-black bg-black text-white px-6 py-2 text-xs font-black tracking-widest shadow-[4px_4px_0px_0px_rgba(204,255,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                RESET FILTERS
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-12 bg-[#ccff00] border-y-4 border-black">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block -rotate-2 border-4 border-black bg-black px-4 py-2 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Sparkles className="w-5 h-5 inline mr-2 text-[#ccff00]" />
            <span className="text-xs font-black tracking-[0.12em] text-[#ccff00]">
              JOIN THE REBELLION
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-4">
            Opinions Delivered
            <br />
            Weekly. Free.
          </h2>
          <p className="text-sm mb-8 max-w-md mx-auto font-bold">
            Get the best articles, hot takes, and tutorials straight to your
            inbox. No spam. No safe opinions. Unsubscribe anytime.
          </p>

          {subscribeState === "success" ? (
            <div className="border-4 border-black bg-black text-[#ccff00] px-8 py-6 max-w-md mx-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <p className="text-xl font-black mb-1">YOU ARE IN.</p>
              <p className="text-sm font-bold opacity-80">
                Check your inbox for a confirmation email.
              </p>
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleSubscribe()
                    }
                    placeholder="your@email.com"
                    aria-label="Email address"
                    aria-describedby={emailError ? "email-error" : undefined}
                    className={`w-full border-4 border-black px-4 py-3 font-mono text-sm font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all bg-white ${
                      emailError ? "border-red-600" : ""
                    }`}
                  />
                </div>
                <button
                  onClick={handleSubscribe}
                  disabled={subscribeState === "loading"}
                  className="border-4 border-black bg-black text-[#ccff00] px-6 py-3 font-black text-sm tracking-[0.12em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap"
                >
                  {subscribeState === "loading" ? "SENDING..." : "SUBSCRIBE"}
                </button>
              </div>
              {emailError && (
                <p
                  id="email-error"
                  className="mt-2 text-xs font-black text-red-700 text-left"
                >
                  {emailError}
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </TemplateChrome>
  );
}
