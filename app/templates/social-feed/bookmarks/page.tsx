"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";

import { PostCard } from "../_components/post-card";
import { TemplateChrome } from "../_components/template-chrome";
import { currentProfile, initialPosts, type Post } from "../_data";

export default function BookmarksPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const bookmarkedPosts = posts.filter((post) => post.bookmarked);

  const toggleLike = (id: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const toggleBookmark = (id: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, bookmarked: !post.bookmarked } : post
      )
    );
  };

  const toggleRepost = (id: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              reposted: !post.reposted,
              reposts: post.reposted ? post.reposts - 1 : post.reposts + 1,
            }
          : post
      )
    );
  };

  return (
    <TemplateChrome active="bookmarks">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3">
        <h1 className="text-xl font-bold">Bookmarks</h1>
        <p className="text-sm text-gray-500">{currentProfile.handle}</p>
      </div>
      {bookmarkedPosts.length === 0 ? (
        <div className="px-4 py-16 text-center">
          <Bookmark className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium text-lg">Save posts for later</p>
          <p className="text-gray-400 text-sm mt-1 max-w-xs mx-auto">
            Bookmark posts to easily find them again. Only you can see your bookmarks.
          </p>
        </div>
      ) : (
        <div>
          {bookmarkedPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onToggleLike={toggleLike}
              onToggleBookmark={toggleBookmark}
              onToggleRepost={toggleRepost}
            />
          ))}
        </div>
      )}
    </TemplateChrome>
  );
}
