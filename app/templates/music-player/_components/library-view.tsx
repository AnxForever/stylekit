"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

import { AlbumArt } from "./album-art";
import { TrackList } from "./track-list";
import { ALBUMS, TRACKS } from "../_data";

const BASE = "/templates/music-player";

export function LibraryView() {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const filteredTracks = normalized
    ? TRACKS.filter((track) =>
        `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(normalized)
      )
    : TRACKS;
  const filteredAlbums = normalized
    ? ALBUMS.filter((album) => `${album.title} ${album.artist}`.toLowerCase().includes(normalized))
    : ALBUMS;

  return (
    <div className="px-4 md:px-6 pb-32">
      <div className="pt-4">
        <h1 className="text-2xl md:text-3xl font-bold">Your Library</h1>
        <p className="text-sm text-gray-400 mt-1">
          Every album and track in one place.
        </p>
      </div>

      <div className="relative mt-5 max-w-md">
        <label htmlFor={inputId} className="sr-only">
          Filter albums and tracks
        </label>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter by title, artist, or album..."
          className="w-full pl-9 pr-4 py-2 bg-gray-800 rounded-full text-sm text-white outline-none focus:ring-2 focus:ring-green-500/50 placeholder:text-gray-500 transition-all"
        />
      </div>

      <section className="mt-8" aria-labelledby="library-albums-heading">
        <h2 id="library-albums-heading" className="text-lg font-bold mb-4">
          Albums
        </h2>
        {filteredAlbums.length === 0 ? (
          <p className="px-3 py-10 text-center text-sm text-gray-500 border border-gray-800 rounded-xl">
            No albums match &quot;{query.trim()}&quot;.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {filteredAlbums.map((album) => (
              <Link
                key={album.slug}
                href={`${BASE}/albums/${album.slug}`}
                className="group p-3 rounded-xl bg-gray-900 border border-gray-800 no-underline transition-colors hover:bg-gray-800/80"
              >
                <AlbumArt
                  id={album.tracks[0].id}
                  color={album.color}
                  className="aspect-square w-full rounded-lg"
                />
                <p className="mt-3 text-sm font-medium text-white truncate">{album.title}</p>
                <p className="text-xs text-gray-500 truncate">
                  {album.artist} &middot; {album.tracks.length} tracks
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10" aria-labelledby="library-tracks-heading">
        <div className="flex items-center justify-between mb-4">
          <h2 id="library-tracks-heading" className="text-lg font-bold">
            Tracks
          </h2>
          <span className="text-xs text-gray-500">
            {filteredTracks.length} of {TRACKS.length}
          </span>
        </div>
        <TrackList tracks={filteredTracks} emptyMessage={`No tracks match "${query.trim()}".`} />
      </section>
    </div>
  );
}
