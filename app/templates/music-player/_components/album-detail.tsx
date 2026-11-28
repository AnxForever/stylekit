"use client";

import Link from "next/link";
import { Play } from "lucide-react";

import { AlbumArt } from "./album-art";
import { TrackList } from "./track-list";
import { usePlayer } from "./player-context";
import type { Album } from "../_data";

const BASE = "/templates/music-player";

export function AlbumDetail({
  album,
  previous,
  next,
}: {
  album: Album;
  previous?: Album;
  next?: Album;
}) {
  const { playTrack } = usePlayer();
  const leadTrack = album.tracks[0];

  return (
    <div className="px-4 md:px-6 pb-32">
      <div className="pt-4">
        <Link href={`${BASE}/library`} className="text-sm text-gray-400 hover:text-white no-underline transition-colors">
          &larr; Back to library
        </Link>
      </div>

      <div className={`mt-4 p-6 md:p-8 rounded-2xl bg-gradient-to-br ${album.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end">
          <AlbumArt
            id={leadTrack.id}
            color={album.color}
            className="h-32 w-32 shrink-0 rounded-xl ring-1 ring-white/25 md:h-44 md:w-44"
          />
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-white/60 mb-2">Album</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 truncate">{album.title}</h1>
            <p className="text-white/70 mb-5">
              {album.artist} &middot; {album.tracks.length} tracks
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => playTrack(leadTrack.id)}
                className="inline-flex items-center gap-2 bg-white text-gray-900 text-sm font-semibold px-5 py-2.5 rounded-full hover:scale-105 transition-transform"
              >
                <Play className="w-4 h-4" />
                Play album
              </button>
              <Link
                href={`${BASE}/playlists`}
                className="text-sm text-white/80 hover:text-white no-underline border border-white/30 rounded-full px-4 py-2.5 transition-colors"
              >
                Add to playlist
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-bold mb-4">Tracks</h2>
        <TrackList tracks={album.tracks} />
      </div>

      <nav aria-label="Album navigation" className="mt-10 grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`${BASE}/albums/${previous.slug}`}
            className="border border-gray-800 rounded-xl p-4 no-underline transition-colors hover:bg-gray-900"
          >
            <span className="block text-xs uppercase tracking-widest text-gray-500">&larr; Previous album</span>
            <span className="mt-2 block text-sm font-medium text-white">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`${BASE}/albums/${next.slug}`}
            className="border border-gray-800 rounded-xl p-4 no-underline transition-colors hover:bg-gray-900 sm:text-right"
          >
            <span className="block text-xs uppercase tracking-widest text-gray-500">Next album &rarr;</span>
            <span className="mt-2 block text-sm font-medium text-white">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
