"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Edit3,
  Link as LinkIcon,
  MapPin,
  X,
} from "lucide-react";

import { PostCard } from "../../_components/post-card";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  avatarColor,
  currentProfile,
  formatCount,
  profileSlug,
  ROUTES,
  type Post,
  type UserProfile,
} from "../../_data";

export function ProfileView({
  profile,
  posts: initialUserPosts,
}: {
  profile: UserProfile;
  posts: Post[];
}) {
  const isOwnProfile = profileSlug(profile.handle) === profileSlug(currentProfile.handle);
  const [profileData, setProfileData] = useState<UserProfile>(profile);
  const [posts, setPosts] = useState<Post[]>(initialUserPosts);
  const [following, setFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(profile.followers);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editForm, setEditForm] = useState<UserProfile>(profile);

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

  const toggleFollow = () => {
    const next = !following;
    setFollowing(next);
    setFollowerCount((count) => count + (next ? 1 : -1));
  };

  const saveProfile = () => {
    setProfileData(editForm);
    setPosts((prev) =>
      prev.map((post) =>
        post.handle === editForm.handle
          ? { ...post, author: editForm.name, avatar: editForm.avatar }
          : post
      )
    );
    setEditProfileOpen(false);
  };

  return (
    <TemplateChrome active="profile">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex items-center gap-4">
        <Link
          href={ROUTES.home}
          aria-label="Back to home"
          className="p-1.5 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold">{profileData.name}</h1>
          <p className="text-xs text-gray-500">{posts.length} posts</p>
        </div>
      </div>

      {/* Banner */}
      <div className="h-36 bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500" />

      {/* Avatar and edit / follow button */}
      <div className="px-4 relative">
        <div
          className={`w-20 h-20 rounded-full ${avatarColor(profileData.avatar)} flex items-center justify-center text-white font-bold text-2xl border-4 border-white -mt-10 relative z-10`}
        >
          {profileData.avatar}
        </div>
        {isOwnProfile ? (
          <button
            onClick={() => {
              setEditForm(profileData);
              setEditProfileOpen(true);
            }}
            className="absolute top-3 right-4 px-4 py-1.5 border border-gray-300 rounded-full text-sm font-bold hover:bg-gray-50 transition-colors"
          >
            Edit profile
          </button>
        ) : (
          <button
            onClick={toggleFollow}
            aria-pressed={following}
            className={`absolute top-3 right-4 px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
              following
                ? "bg-white text-gray-900 border border-gray-300 hover:border-red-300 hover:text-red-600"
                : "bg-gray-900 text-white hover:bg-gray-700"
            }`}
          >
            {following ? "Following" : "Follow"}
          </button>
        )}
      </div>

      {/* Profile info */}
      <div className="px-4 pt-3 pb-4 border-b border-gray-200">
        <h2 className="text-xl font-bold">{profileData.name}</h2>
        <p className="text-gray-500 text-sm">{profileData.handle}</p>
        <p className="text-[15px] mt-2">{profileData.bio}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-gray-500">
          {profileData.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {profileData.location}
            </span>
          )}
          {profileData.website && (
            <span className="flex items-center gap-1">
              <LinkIcon className="w-4 h-4" />
              <span className="text-blue-500">{profileData.website}</span>
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {profileData.joinDate}
          </span>
        </div>
        <div className="flex gap-4 mt-3 text-sm">
          <span>
            <span className="font-bold">{formatCount(profileData.following)}</span>{" "}
            <span className="text-gray-500">Following</span>
          </span>
          <span>
            <span className="font-bold">{formatCount(followerCount)}</span>{" "}
            <span className="text-gray-500">Followers</span>
          </span>
        </div>
      </div>

      {/* Profile posts */}
      <div className="border-b border-gray-200">
        <div className="flex">
          <button className="flex-1 py-3 text-center text-sm font-bold border-b-2 border-blue-500 text-blue-500">
            Posts
          </button>
          <button className="flex-1 py-3 text-center text-sm text-gray-500 hover:bg-gray-50">
            Replies
          </button>
          <button className="flex-1 py-3 text-center text-sm text-gray-500 hover:bg-gray-50">
            Media
          </button>
          <button className="flex-1 py-3 text-center text-sm text-gray-500 hover:bg-gray-50">
            Likes
          </button>
        </div>
      </div>
      {posts.length === 0 ? (
        <div className="px-4 py-16 text-center">
          <Edit3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No posts yet</p>
          <p className="text-gray-400 text-sm mt-1">
            {isOwnProfile
              ? "When you post, it will show up here."
              : "When this account posts, it will show up here."}
          </p>
        </div>
      ) : (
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
      )}

      {/* Edit Profile Modal */}
      {editProfileOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setEditProfileOpen(false)}
          />
          <div className="relative bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white flex items-center justify-between px-4 py-3 border-b border-gray-200 rounded-t-2xl">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setEditProfileOpen(false)}
                  aria-label="Close"
                  className="p-1.5 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-bold">Edit profile</h2>
              </div>
              <button
                onClick={saveProfile}
                className="px-4 py-1.5 bg-gray-900 text-white text-sm font-bold rounded-full hover:bg-gray-700 transition-colors"
              >
                Save
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm text-gray-500 mb-1">Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(event) =>
                    setEditForm({ ...editForm, name: event.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Bio</label>
                <textarea
                  value={editForm.bio}
                  onChange={(event) =>
                    setEditForm({ ...editForm, bio: event.target.value })
                  }
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Location</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(event) =>
                    setEditForm({ ...editForm, location: event.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Website</label>
                <input
                  type="text"
                  value={editForm.website}
                  onChange={(event) =>
                    setEditForm({ ...editForm, website: event.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </TemplateChrome>
  );
}
