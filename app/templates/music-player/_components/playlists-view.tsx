"use client";

import { useState } from "react";
import { Play } from "lucide-react";

import { AlbumArt } from "./album-art";
import { TrackList } from "./track-list";
import { usePlayer } from "./player-context";
import { getPlaylistTracks, PLAYLISTS } from "../_data";

export function PlaylistsView() {
  const { playTrack } = usePlayer();
  const [selectedSlug, setSelectedSlug] = useState(PLAYLISTS[0].slug);
  const selected = PLAYLISTS.find((playlist) => playlist.slug === selectedSlug) ?? PLAYLISTS[0];
  const selectedTracks = getPlaylistTracks(selected);

  return (
    <div className="px-4 md:px-6 pb-32">
      <div className="pt-4">
        <h1 className="text-2xl md:text-3xl font-bold">Playlists</h1>
        <p className="text-sm text-gray-400 mt-1">
          Pick a playlist to preview the tracks inside it.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {PLAYLISTS.map((playlist) => {
          const isActive = playlist.slug === selected.slug;
          return (
            <button
              key={playlist.slug}
              type="button"
              onClick={() => setSelectedSlug(playlist.slug)}
              aria-pressed={isActive}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors ${
                isActive
                  ? "bg-gray-800 border-green-500/60"
                  : "bg-gray-900 border-gray-800 hover:bg-gray-800/70"
              }`}
            >
              <AlbumArt id={playlist.name.length} color={playlist.color} className="w-14 h-14 rounded-lg shrink-0" />
              <div className="min-w-0">
                <p className={`text-sm font-medium truncate ${isActive ? "text-green-400" : "text-white"}`}>
                  {playlist.name}
                </p>
                <p className="text-xs text-gray-500">{playlist.tracks} tracks</p>
              </div>
            </button>
          );
        })}
      </div>

      <section className="mt-8" aria-labelledby="selected-playlist-heading">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 id="selected-playlist-heading" className="text-lg font-bold">
              {selected.name}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {selected.tracks} tracks &middot; previewing {selectedTracks.length}
            </p>
          </div>
          {selectedTracks.length > 0 ? (
            <button
              type="button"
              onClick={() => playTrack(selectedTracks[0].id)}
              className="inline-flex items-center gap-2 bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-full hover:scale-105 transition-transform"
            >
              <Play className="w-4 h-4" />
              Play
            </button>
          ) : null}
        </div>
        <TrackList tracks={selectedTracks} emptyMessage="This playlist has no tracks yet." />
      </section>
    </div>
  );
}
