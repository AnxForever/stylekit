"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, Search, Tag, X, ChevronRight } from "lucide-react";

import { AuthorAvatar } from "./author-avatar";
import { NewsletterCard } from "./newsletter-card";
import { PostArt } from "./post-art";
import {
  ALL_TAGS,
  CATEGORIES,
  POPULAR_POSTS,
  POSTS,
  getPostHref,
} from "../_data";

export function ArticleIndex({
  heading,
  showFeatured = true,
}: {
  heading: string;
  showFeatured?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTag, setActiveTag] = useState<string>("");

  const filteredPosts = POSTS.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = activeTag === "" || post.tags.includes(activeTag);
    return matchesCategory && matchesSearch && matchesTag;
  });

  const featuredPost = showFeatured
    ? (filteredPosts.find((post) => post.featured) ?? null)
    : null;
  const listPosts = showFeatured
    ? filteredPosts.filter((post) => !post.featured)
    : filteredPosts;

  function handleCategoryClick(name: string) {
    setActiveCategory(name);
    setActiveTag("");
  }

  function handleTagClick(tag: string) {
    if (activeTag === tag) {
      setActiveTag("");
    } else {
      setActiveTag(tag);
      setActiveCategory("All");
    }
  }

  function clearFilters() {
    setActiveCategory("All");
    setSearchQuery("");
    setActiveTag("");
  }

  const activeFilterLabel = (() => {
    if (activeTag) return `Tag: ${activeTag}`;
    if (activeCategory !== "All") return `Category: ${activeCategory}`;
    if (searchQuery) return `Search: "${searchQuery}"`;
    return null;
  })();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
      <div className="grid lg:grid-cols-[1fr_320px] gap-10">
        {/* Articles */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">{heading}</h1>
            {activeFilterLabel && (
              <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full">
                <span>{activeFilterLabel}</span>
                <button
                  onClick={clearFilters}
                  className="hover:text-emerald-900 transition-colors"
                  aria-label="Clear filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-gray-400" />
              </div>
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                No articles found
              </h2>
              <p className="text-sm text-gray-400 max-w-xs">
                Try adjusting your search or filter to find what you are
                looking for.
              </p>
              <button
                onClick={clearFilters}
                className="mt-6 px-4 py-2 text-sm text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              {/* Result count */}
              <p className="text-sm text-gray-400 mb-6">
                Showing{" "}
                <span className="font-medium text-gray-700">
                  {filteredPosts.length}
                </span>{" "}
                {filteredPosts.length === 1 ? "article" : "articles"}
              </p>

              {/* Featured Post */}
              {featuredPost && (
                <Link
                  href={getPostHref(featuredPost.slug)}
                  className="block w-full mb-10 group text-left"
                >
                  <div className="relative rounded-xl h-56 mb-5 overflow-hidden">
                    <PostArt
                      title={featuredPost.title}
                      className="absolute inset-0"
                    />
                    <span className="absolute bottom-4 right-4 text-xs text-white/70 bg-black/20 px-2.5 py-1 rounded-full backdrop-blur-sm">
                      Click to read
                    </span>
                  </div>
                  <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full mb-3">
                    Featured
                  </span>
                  <h2 className="text-2xl font-bold mb-2 group-hover:text-emerald-600 transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-500 mb-4 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <AuthorAvatar name={featuredPost.author} />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-500">
                      <ChevronRight className="w-3.5 h-3.5" />
                      Read article
                    </span>
                  </div>
                </Link>
              )}

              {/* Post List */}
              <div className="space-y-6">
                {listPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={getPostHref(post.slug)}
                    className="block w-full text-left group bg-white rounded-xl p-6 border border-gray-100 hover:border-emerald-200 hover:shadow-sm transition-all"
                  >
                    <div className="flex gap-5">
                      <PostArt
                        title={post.title}
                        className="hidden sm:block w-32 h-28 rounded-lg shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                            {post.category}
                          </span>
                          <span className="text-xs text-gray-400">
                            {post.readTime}
                          </span>
                        </div>
                        <h2 className="text-lg font-semibold mb-2 group-hover:text-emerald-600 transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-sm text-gray-500 leading-relaxed mb-4">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            <span className="flex items-center gap-1.5">
                              <AuthorAvatar name={post.author} />
                              {post.author}
                            </span>
                            <span>{post.date}</span>
                          </div>
                          <div className="flex gap-1.5">
                            {post.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Search */}
          <div className="bg-white rounded-xl p-5 border border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveCategory("All");
                  setActiveTag("");
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-100 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-xl p-5 border border-gray-100">
            <h2 className="font-semibold mb-4">Categories</h2>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => handleCategoryClick(cat.name)}
                  aria-pressed={activeCategory === cat.name && activeTag === ""}
                  className={`w-full flex items-center justify-between py-2 px-3 rounded-lg text-sm transition-colors ${
                    activeCategory === cat.name && activeTag === ""
                      ? "bg-emerald-50 text-emerald-700 font-medium"
                      : "hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      activeCategory === cat.name && activeTag === ""
                        ? "bg-emerald-100 text-emerald-600"
                        : "text-gray-400"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Popular Posts */}
          <div className="bg-white rounded-xl p-5 border border-gray-100">
            <h2 className="font-semibold mb-4">Popular</h2>
            <div className="space-y-3">
              {POPULAR_POSTS.map((post, i) => (
                <Link
                  key={post.slug}
                  href={getPostHref(post.slug)}
                  className="flex gap-3 group w-full text-left"
                >
                  <span className="text-lg font-bold text-gray-200 group-hover:text-emerald-400 transition-colors shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm group-hover:text-emerald-600 transition-colors leading-snug">
                    {post.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl p-5 border border-gray-100">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {ALL_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  aria-pressed={activeTag === tag}
                  className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                    activeTag === tag
                      ? "bg-emerald-500 text-white border-emerald-500"
                      : "bg-gray-50 border-gray-100 hover:border-gray-300 hover:bg-white text-gray-700"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {activeTag && (
              <button
                onClick={() => setActiveTag("")}
                className="mt-3 text-xs text-emerald-600 hover:text-emerald-800 transition-colors"
              >
                Clear tag filter
              </button>
            )}
          </div>

          {/* Newsletter */}
          <NewsletterCard />
        </aside>
      </div>
    </div>
  );
}
