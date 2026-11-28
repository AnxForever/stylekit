"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, TrendingUp, X } from "lucide-react";

import { Avatar } from "../_components/avatar";
import { TemplateChrome, useSocialShell } from "../_components/template-chrome";
import { profileHref, suggestedUsers, trendId, trendingTopics } from "../_data";

function ExploreContent() {
  const { followedUsers, toggleFollow } = useSocialShell();
  const [exploreSearch, setExploreSearch] = useState("");

  const filteredTrending = useMemo(() => {
    if (!exploreSearch.trim()) return trendingTopics;
    const query = exploreSearch.toLowerCase();
    return trendingTopics.filter(
      (topic) =>
        topic.tag.toLowerCase().includes(query) ||
        topic.category.toLowerCase().includes(query)
    );
  }, [exploreSearch]);

  const filteredSuggestedUsers = useMemo(() => {
    if (!exploreSearch.trim()) return suggestedUsers;
    const query = exploreSearch.toLowerCase();
    return suggestedUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(query) || user.bio.toLowerCase().includes(query)
    );
  }, [exploreSearch]);

  return (
    <>
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3">
        <h1 className="text-xl font-bold mb-3">Explore</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={exploreSearch}
            onChange={(event) => setExploreSearch(event.target.value)}
            placeholder="Search topics, people, and more"
            aria-label="Search topics and people"
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-full text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all"
          />
          {exploreSearch && (
            <button
              onClick={() => setExploreSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-gray-200 rounded-full"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
      </div>

      <div className="border-b border-gray-200">
        <h2 className="text-lg font-bold px-4 pt-4 pb-2">Trending topics</h2>
        {filteredTrending.length === 0 ? (
          <div className="px-4 py-8 text-center text-gray-500">
            No trending topics match your search.
          </div>
        ) : (
          filteredTrending.map((topic) => (
            <button
              key={topic.tag}
              id={trendId(topic.tag)}
              type="button"
              onClick={() => setExploreSearch(topic.tag)}
              className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors scroll-mt-24"
            >
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-0.5">
                <TrendingUp className="w-3 h-3" />
                {topic.category}
              </div>
              <div className="font-bold text-[15px]">{topic.tag}</div>
              <div className="text-xs text-gray-500">{topic.posts} posts</div>
            </button>
          ))
        )}
      </div>

      <div>
        <h2 className="text-lg font-bold px-4 pt-4 pb-2">Suggested for you</h2>
        {filteredSuggestedUsers.length === 0 ? (
          <div className="px-4 py-8 text-center text-gray-500">
            No users match your search.
          </div>
        ) : (
          filteredSuggestedUsers.map((user) => (
            <div
              key={user.handle}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
            >
              <Link
                href={profileHref(user.handle)}
                className="flex items-center gap-3 flex-1 min-w-0"
              >
                <Avatar initials={user.avatar} className="w-12 h-12 text-sm" />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">{user.name}</div>
                  <div className="text-xs text-gray-500 truncate">{user.handle}</div>
                  <div className="text-xs text-gray-600 mt-0.5">{user.bio}</div>
                </div>
              </Link>
              <button
                onClick={() => toggleFollow(user.handle)}
                aria-pressed={followedUsers.has(user.handle)}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors shrink-0 ${
                  followedUsers.has(user.handle)
                    ? "bg-white text-gray-900 border border-gray-300 hover:border-red-300 hover:text-red-600"
                    : "bg-gray-900 text-white hover:bg-gray-700"
                }`}
              >
                {followedUsers.has(user.handle) ? "Following" : "Follow"}
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default function ExplorePage() {
  return (
    <TemplateChrome active="explore">
      <ExploreContent />
    </TemplateChrome>
  );
}
