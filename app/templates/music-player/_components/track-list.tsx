"use client";

import Link from "next/link";
import { Heart, MoreHorizontal, Pause, Play } from "lucide-react";

import { AlbumArt } from "./album-art";
import { usePlayer } from "./player-context";
import { albumSlug, type Track } from "../_data";

const BASE = "/templates/music-player";

export function TrackList({ tracks, emptyMessage }: { tracks: Track[]; emptyMessage?: string }) {
  const { currentTrack, isPlaying, playTrack, isLiked, toggleLike } = usePlayer();

  if (tracks.length === 0) {
    return (
      <p className="px-3 py-10 text-center text-sm text-gray-500">
        {emptyMessage ?? "Nothing here yet."}
      </p>
    );
  }

  return (
    <div className="space-y-1">
      {tracks.map((track, index) => {
        const isCurrent = currentTrack.id === track.id;
        const liked = isLiked(track.id);
        const albumHref = `${BASE}/albums/${albumSlug(track.album)}`;

        return (
          <div
            key={track.id}
            className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
              isCurrent ? "bg-gray-800/80 text-green-400" : "hover:bg-gray-800/50 text-gray-300"
            }`}
          >
            <button
              type="button"
              onClick={() => playTrack(track.id)}
              aria-label={isCurrent && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
              className="w-6 shrink-0 text-center text-xs text-gray-500"
            >
              <span className="group-hover:hidden">{index + 1}</span>
              <span className="hidden group-hover:block">
                {isCurrent && isPlaying ? (
                  <Pause className="w-3.5 h-3.5 mx-auto" />
                ) : (
                  <Play className="w-3.5 h-3.5 mx-auto" />
                )}
              </span>
            </button>

            <Link
              href={albumHref}
              onClick={() => {
                if (!isCurrent) playTrack(track.id);
              }}
              className="flex flex-1 items-center gap-3 min-w-0 no-underline"
            >
              <AlbumArt id={track.id} color={track.color} className="w-10 h-10 rounded shrink-0" />
              <span className="min-w-0">
                <span className={`block text-sm font-medium truncate ${isCurrent ? "text-green-400" : "text-white"}`}>
                  {track.title}
                </span>
                <span className="block text-xs text-gray-500 truncate">{track.artist}</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => toggleLike(track.id)}
              aria-label={liked ? `Unlike ${track.title}` : `Like ${track.title}`}
              aria-pressed={liked}
              className="p-1 shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${liked ? "text-green-400 fill-green-400" : "text-gray-600 hover:text-gray-400"}`}
              />
            </button>

            <span className="text-xs text-gray-500 shrink-0 w-10 text-right">{track.duration}</span>

            <Link
              href={albumHref}
              aria-label={`Open ${track.album} album`}
              className="p-1 text-gray-600 hover:text-gray-400 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreHorizontal className="w-4 h-4" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
