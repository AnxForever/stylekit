import Link from "next/link";
import type { Metadata } from "next";

import { ArticleCard } from "../_components/article-card";
import { TemplateChrome } from "../_components/template-chrome";
import { articles, BLOG_SITE, categories } from "../_data";

export const metadata: Metadata = {
  title: "All Posts — Brutal Blog",
  description:
    "Every article from Brutal Blog: hot takes, honest opinions, and technical writing for developers and designers who are tired of playing it safe.",
};

export default function PostsIndexPage() {
  return (
    <TemplateChrome active="posts">
      {/* Index Header */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-12 border-b-4 border-black bg-white relative overflow-hidden">
        <div className="absolute top-10 right-10 w-24 h-24 bg-[#ccff00] border-4 border-black rotate-12 hidden lg:block" />

        <div className="max-w-6xl mx-auto relative">
          <div className="inline-block -rotate-2 border-4 border-black bg-black px-4 py-2 mb-6 shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]">
            <span className="text-xs font-black tracking-[0.15em] text-[#ccff00]">
              THE WHOLE ARCHIVE / {articles.length} POSTS
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.85] tracking-[-0.04em]">
            <span className="block">ALL THE</span>
            <span className="block text-transparent [-webkit-text-stroke:3px_#000]">
              TAKES
            </span>
            <span className="block">
              <span className="bg-[#ccff00] px-2">NO</span>{" "}
              <span className="bg-black text-white px-2">FILTER</span>
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-sm md:text-base leading-relaxed text-gray-700">
            {articles.length} arguments about code, design, and the web, ordered
            newest first. Start at the top, or jump straight to the fight you
            care about.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories
              .filter((category) => category !== "All")
              .map((category) => {
                const count = articles.filter(
                  (article) => article.category === category
                ).length;
                return (
                  <span
                    key={category}
                    className="border-4 border-black bg-white px-3 py-1.5 text-[10px] font-black tracking-[0.14em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  >
                    {category.toUpperCase()} ({count})
                  </span>
                );
              })}
          </div>
        </div>
      </section>

      {/* Post Grid */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-xs font-black tracking-widest text-gray-500">
              NEWEST FIRST
            </p>
            <Link
              href={BLOG_SITE.basePath}
              className="text-xs font-black tracking-widest underline decoration-4 underline-offset-4 hover:bg-[#ccff00] px-1"
            >
              BACK TO THE HOME PAGE
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
