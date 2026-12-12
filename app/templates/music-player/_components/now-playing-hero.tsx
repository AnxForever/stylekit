"use client";

import Link from "next/link";

import { AlbumArt } from "./album-art";
import { usePlayer } from "./player-context";
import { albumSlug } from "../_data";

export function NowPlayingHero() {
  const { currentTrack } = usePlayer();

  return (
    <div className={`mx-4 md:mx-6 mt-2 p-6 md:p-8 rounded-2xl bg-gradient-to-br ${currentTrack.color} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 flex items-center gap-5 md:gap-7">
        <AlbumArt
          id={currentTrack.id}
          color={currentTrack.color}
          className="h-20 w-20 shrink-0 rounded-xl ring-1 ring-white/25 md:h-28 md:w-28"
        />
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-white/60 mb-2">Now Playing</p>
          <h1 className="text-2xl md:text-3xl font-bold mb-1 truncate">{currentTrack.title}</h1>
          <p className="text-white/70 truncate">
            {currentTrack.artist} &middot;{" "}
            <Link
              href={`/templates/music-player/albums/${albumSlug(currentTrack.album)}`}
              className="text-white/70 hover:text-white no-underline"
            >
              {currentTrack.album}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
