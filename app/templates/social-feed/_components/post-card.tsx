import Link from "next/link";
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Share,
} from "lucide-react";

import { Avatar } from "./avatar";
import { formatCount, profileHref, type Post } from "../_data";

function PostImage({ kind }: { kind: NonNullable<Post["image"]> }) {
  if (kind === "editor") {
    // Code editor screenshot: window chrome + syntax-colored line bars
    return (
      <div className="mb-3 rounded-2xl overflow-hidden border border-gray-200 bg-slate-900 h-48">
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 border-b border-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span className="ml-3 h-2 w-24 rounded-full bg-slate-600" />
        </div>
        <div className="p-4 space-y-2.5 font-mono">
          <div className="flex gap-2">
            <span className="h-2 w-10 rounded-full bg-violet-400" />
            <span className="h-2 w-24 rounded-full bg-sky-400" />
            <span className="h-2 w-8 rounded-full bg-slate-600" />
          </div>
          <div className="flex gap-2 pl-5">
            <span className="h-2 w-16 rounded-full bg-emerald-400" />
            <span className="h-2 w-6 rounded-full bg-slate-600" />
            <span className="h-2 w-20 rounded-full bg-amber-300" />
          </div>
          <div className="flex gap-2 pl-5">
            <span className="h-2 w-12 rounded-full bg-sky-400" />
            <span className="h-2 w-28 rounded-full bg-slate-600" />
          </div>
          <div className="flex gap-2 pl-10">
            <span className="h-2 w-20 rounded-full bg-rose-400" />
            <span className="h-2 w-10 rounded-full bg-emerald-400" />
          </div>
          <div className="flex gap-2 pl-5">
            <span className="h-2 w-8 rounded-full bg-violet-400" />
          </div>
          <div className="mt-3 inline-flex items-center gap-2 rounded-md bg-slate-800 border border-emerald-500/40 px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-bold text-emerald-300 tracking-wide">
              &quot;strict&quot;: true
            </span>
          </div>
        </div>
      </div>
    );
  }
  // Sunrise: banded sky, glowing sun disc, ridge silhouettes over water
  return (
    <div className="mb-3 rounded-2xl overflow-hidden border border-gray-200 h-48 relative bg-gradient-to-b from-indigo-300 via-orange-200 to-amber-100">
      <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-amber-200/60 blur-md" />
      <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-b from-yellow-200 to-orange-400" />
      <div
        className="absolute inset-x-0 bottom-16 h-10 bg-orange-900/30"
        style={{ clipPath: "polygon(0 100%, 0 60%, 18% 25%, 34% 70%, 52% 15%, 70% 55%, 86% 30%, 100% 65%, 100% 100%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-12 h-12 bg-orange-950/50"
        style={{ clipPath: "polygon(0 100%, 0 45%, 15% 75%, 30% 30%, 48% 65%, 65% 20%, 82% 60%, 100% 40%, 100% 100%)" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-orange-300 to-amber-500/80">
        <div className="absolute left-1/2 -translate-x-1/2 top-1 w-20 h-1 rounded-full bg-yellow-100/80" />
        <div className="absolute left-1/2 -translate-x-1/2 top-4 w-32 h-1 rounded-full bg-yellow-100/50" />
        <div className="absolute left-1/2 -translate-x-1/2 top-7 w-44 h-1 rounded-full bg-yellow-100/30" />
      </div>
    </div>
  );
}

export function PostCard({
  post,
  onToggleLike,
  onToggleBookmark,
  onToggleRepost,
}: {
  post: Post;
  onToggleLike: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onToggleRepost: (id: number) => void;
}) {
  const authorHref = profileHref(post.handle);

  return (
    <article className="border-b border-gray-200 p-4 hover:bg-gray-50/50 transition-colors">
      <div className="flex gap-3">
        <Link href={authorHref} aria-label={`View ${post.author}'s profile`}>
          <Avatar initials={post.avatar} className="w-10 h-10 text-sm" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-0.5">
            <Link
              href={authorHref}
              className="flex items-center gap-1 min-w-0 hover:underline"
            >
              <span className="font-bold text-[15px] truncate">{post.author}</span>
              <span className="text-gray-500 text-sm truncate">{post.handle}</span>
            </Link>
            <span className="text-gray-400 text-sm shrink-0">&middot; {post.time}</span>
            <button
              aria-label="More options"
              className="ml-auto p-1 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[15px] text-gray-900 leading-relaxed mb-3 whitespace-pre-wrap">
            {post.content}
          </p>
          {post.image && <PostImage kind={post.image} />}
          <div className="flex items-center justify-between max-w-md text-gray-500">
            <button className="flex items-center gap-1.5 group">
              <span className="p-2 rounded-full group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </span>
              <span className="text-xs group-hover:text-blue-500">
                {formatCount(post.comments)}
              </span>
            </button>
            <button
              onClick={() => onToggleRepost(post.id)}
              className="flex items-center gap-1.5 group"
            >
              <span
                className={`p-2 rounded-full transition-colors ${
                  post.reposted
                    ? "text-green-500"
                    : "group-hover:bg-green-50 group-hover:text-green-500"
                }`}
              >
                <Repeat2 className="w-4 h-4" />
              </span>
              <span
                className={`text-xs ${
                  post.reposted ? "text-green-500" : "group-hover:text-green-500"
                }`}
              >
                {formatCount(post.reposts)}
              </span>
            </button>
            <button
              onClick={() => onToggleLike(post.id)}
              className="flex items-center gap-1.5 group"
            >
              <span
                className={`p-2 rounded-full transition-colors ${
                  post.liked
                    ? "text-pink-500"
                    : "group-hover:bg-pink-50 group-hover:text-pink-500"
                }`}
              >
                <Heart className="w-4 h-4" fill={post.liked ? "currentColor" : "none"} />
              </span>
              <span
                className={`text-xs ${
                  post.liked ? "text-pink-500" : "group-hover:text-pink-500"
                }`}
              >
                {formatCount(post.likes)}
              </span>
            </button>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onToggleBookmark(post.id)}
                className={`p-2 rounded-full transition-colors ${
                  post.bookmarked
                    ? "text-blue-500"
                    : "hover:bg-blue-50 hover:text-blue-500"
                }`}
              >
                <Bookmark className="w-4 h-4" fill={post.bookmarked ? "currentColor" : "none"} />
              </button>
              <button className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-500 transition-colors">
                <Share className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
