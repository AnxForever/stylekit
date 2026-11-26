import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { authorInitials } from "../_components/author-avatar";
import { NewsletterCard } from "../_components/newsletter-card";
import { TemplateChrome } from "../_components/template-chrome";
import {
  AUTHOR,
  POPULAR_POSTS,
  POSTS,
  SITE,
  TEMPLATE_BASE,
  getPostHref,
} from "../_data";

export default function BlogAboutPage() {
  const recentPosts = POSTS.slice(0, 3);

  return (
    <TemplateChrome active="about">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid lg:grid-cols-[1fr_320px] gap-10">
          {/* Main column */}
          <div>
            <h1 className="text-3xl font-bold mb-3">About {SITE.name}</h1>
            <p className="text-gray-500 leading-relaxed mb-8 max-w-2xl">
              {SITE.description}
            </p>

            {/* Author profile */}
            <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <span
                  aria-hidden="true"
                  className="w-16 h-16 rounded-full bg-emerald-600 text-white text-xl font-semibold inline-flex items-center justify-center tracking-wide select-none shrink-0"
                >
                  {authorInitials(AUTHOR.name)}
                </span>
                <div>
                  <h2 className="text-xl font-bold">{AUTHOR.name}</h2>
                  <p className="text-sm text-gray-500">
                    {AUTHOR.role} / {AUTHOR.location}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                {AUTHOR.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-100">
                {AUTHOR.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Focus */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 mt-6">
              <h2 className="font-semibold mb-4">What this blog covers</h2>
              <div className="flex flex-wrap gap-2">
                {AUTHOR.focuses.map((focus) => (
                  <span
                    key={focus}
                    className="px-3 py-1.5 text-xs rounded-full bg-gray-50 border border-gray-100 text-gray-700"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>

            {/* Recent articles */}
            <div className="mt-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Recent articles</h2>
                <Link
                  href={`${TEMPLATE_BASE}/posts`}
                  className="inline-flex items-center gap-1 text-sm text-emerald-600 hover:text-emerald-800 transition-colors"
                >
                  All articles
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {recentPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={getPostHref(post.slug)}
                    className="block bg-white rounded-xl p-5 border border-gray-100 hover:border-emerald-200 hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-400">
                        {post.date} / {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold group-hover:text-emerald-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mt-2">
                      {post.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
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

            <div id="newsletter">
              <NewsletterCard />
            </div>
          </aside>
        </div>
      </div>
    </TemplateChrome>
  );
}
