"use client";

export const dynamic = "force-static";

import { useState } from "react";
import { Image as ImageIcon, Smile } from "lucide-react";

import { Avatar } from "./_components/avatar";
import { PostCard } from "./_components/post-card";
import { TemplateChrome } from "./_components/template-chrome";
import { currentProfile, initialPosts, type Post } from "./_data";

export default function SocialFeedTemplate() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [newPost, setNewPost] = useState("");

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

  const handleNewPost = () => {
    if (!newPost.trim()) return;
    const post: Post = {
      id: Date.now(),
      author: currentProfile.name,
      handle: currentProfile.handle,
      avatar: currentProfile.avatar,
      time: "now",
      content: newPost.trim(),
      likes: 0,
      comments: 0,
      reposts: 0,
      liked: false,
      bookmarked: false,
      reposted: false,
    };
    setPosts((prev) => [post, ...prev]);
    setNewPost("");
  };

  return (
    <TemplateChrome active="home">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3">
        <h1 className="text-xl font-bold">Home</h1>
      </div>
      <div className="border-b border-gray-200 p-4">
        <div className="flex gap-3">
          <Avatar initials={currentProfile.avatar} className="w-10 h-10 text-sm" />
          <div className="flex-1">
            <textarea
              value={newPost}
              onChange={(event) => setNewPost(event.target.value)}
              placeholder="What is happening?"
              aria-label="Compose a post"
              className="w-full resize-none border-none outline-none text-lg placeholder:text-gray-400 min-h-[60px] bg-transparent"
              rows={2}
            />
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex gap-1">
                {[ImageIcon, Smile].map((Icon, index) => (
                  <button
                    key={index}
                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
              <button
                onClick={handleNewPost}
                disabled={!newPost.trim()}
                className="px-5 py-2 bg-blue-500 text-white font-bold text-sm rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>
      <div>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onToggleLike={toggleLike}
            onToggleBookmark={toggleBookmark}
            onToggleRepost={toggleRepost}
          />
        ))}
      </div>
    </TemplateChrome>
  );
}
