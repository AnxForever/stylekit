import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostArticle } from "../../_components/post-article";
import { TemplateChrome } from "../../_components/template-chrome";
import { POSTS, getPost, getPostNeighbours } from "../../_data";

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
    ? { title: `${post.title} — Yohaku`, description: post.excerpt }
    : { title: "Post not found — Yohaku" };
}

export default async function YohakuPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { previous, next } = getPostNeighbours(post.slug);

  return (
    <TemplateChrome active="posts">
      <PostArticle post={post} previous={previous} next={next} />
    </TemplateChrome>
  );
}
