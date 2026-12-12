import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, ChevronRight, Clock } from "lucide-react";

import { AuthorAvatar } from "../../_components/author-avatar";
import { PostArt } from "../../_components/post-art";
import { NewsletterCard } from "../../_components/newsletter-card";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  POSTS,
  SITE,
  TEMPLATE_BASE,
  getPost,
  getPostHref,
  getRelatedPosts,
} from "../../_data";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post
    ? { title: `${post.title} — ${SITE.name}`, description: post.excerpt }
    : { title: `Article not found — ${SITE.name}` };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post, 2);
  const paragraphs = post.content.split("\n\n");

  return (
    <TemplateChrome active="posts">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid lg:grid-cols-[1fr_320px] gap-10">
          {/* Article */}
          <article className="min-w-0">
            <Link
              href={`${TEMPLATE_BASE}/posts`}
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-emerald-600 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              All articles
            </Link>

            <div className="relative rounded-xl h-56 md:h-64 mb-8 overflow-hidden">
              <PostArt title={post.title} className="absolute inset-0" />
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                {post.category}
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              {post.title}
            </h1>
            <p className="text-gray-500 leading-relaxed mb-6">{post.excerpt}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mb-8 pb-8 border-b border-gray-100">
              <span className="flex items-center gap-1.5">
                <AuthorAvatar name={post.author} size="md" />
                <span className="text-gray-600">{post.author}</span>
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={`${TEMPLATE_BASE}/posts`}
                className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
              >
                Back to articles
              </Link>
              <Link
                href={`${TEMPLATE_BASE}/about`}
                className="inline-flex items-center gap-1 text-sm text-emerald-600 hover:text-emerald-800 transition-colors"
              >
                About the editor
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <h2 className="font-semibold mb-4">Related articles</h2>
              <div className="space-y-4">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={getPostHref(related.slug)}
                    className="block group"
                  >
                    <span className="text-xs text-gray-400">
                      {related.category} / {related.readTime}
                    </span>
                    <span className="mt-1 block text-sm leading-snug group-hover:text-emerald-600 transition-colors">
                      {related.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <h2 className="font-semibold mb-4">All articles</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Browse every note on design systems, CSS, React, and frontend
                performance.
              </p>
              <Link
                href={`${TEMPLATE_BASE}/posts`}
                className="block w-full py-2.5 text-center text-sm font-medium text-gray-900 border border-gray-200 rounded-lg hover:border-emerald-300 hover:text-emerald-600 transition-colors"
              >
                Open the archive
              </Link>
            </div>

            <NewsletterCard />
          </aside>
        </div>
      </div>
    </TemplateChrome>
  );
}
