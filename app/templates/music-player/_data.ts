export interface Track {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  liked: boolean;
  color: string;
}

export const TRACKS: Track[] = [
  { id: 1, title: "Neon Meridian", artist: "Velvet Arcade", album: "Night Circuit", duration: "4:03", liked: true, color: "from-indigo-600 to-purple-700" },
  { id: 2, title: "Electric Bloom", artist: "Glass Fauna", album: "Chlorophyll", duration: "3:49", liked: false, color: "from-green-500 to-teal-600" },
  { id: 3, title: "First Light", artist: "Monochrome", album: "Grey Rooms", duration: "2:07", liked: true, color: "from-gray-700 to-gray-900" },
  { id: 4, title: "Let It Unfold", artist: "Paper Tides", album: "Currents of June", duration: "7:46", liked: false, color: "from-pink-500 to-rose-600" },
  { id: 5, title: "Retrograde Motion", artist: "Cobalt Sons", album: "Overgrowth", duration: "3:42", liked: false, color: "from-blue-600 to-cyan-700" },
  { id: 6, title: "Crystalline", artist: "Monochrome", album: "Grey Rooms", duration: "3:22", liked: true, color: "from-gray-600 to-gray-800" },
  { id: 7, title: "Analog Love", artist: "Circuit Royale", album: "Rediscovery", duration: "4:58", liked: false, color: "from-yellow-500 to-orange-600" },
  { id: 8, title: "Eventually, Everything", artist: "Paper Tides", album: "Currents of June", duration: "5:18", liked: false, color: "from-pink-400 to-rose-500" },
  { id: 9, title: "Something About Midnight", artist: "Circuit Royale", album: "Rediscovery", duration: "3:52", liked: true, color: "from-amber-500 to-orange-600" },
  { id: 10, title: "Youth in Amber", artist: "Low Meadow", album: "If Fields Could Speak", duration: "4:24", liked: false, color: "from-slate-600 to-slate-800" },
];

/** Stable route segment for an album name, e.g. "Grey Rooms" -> "grey-rooms". */
export function albumSlug(album: string): string {
  return album
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface Album {
  slug: string;
  title: string;
  artist: string;
  color: string;
  tracks: Track[];
}

function buildAlbums(): Album[] {
  const albums: Album[] = [];
  for (const track of TRACKS) {
    const slug = albumSlug(track.album);
    const existing = albums.find((album) => album.slug === slug);
    if (existing) {
      existing.tracks.push(track);
      continue;
    }
    albums.push({
      slug,
      title: track.album,
      artist: track.artist,
      color: track.color,
      tracks: [track],
    });
  }
  return albums;
}

export const ALBUMS: Album[] = buildAlbums();

export function getAlbum(slug: string): Album | undefined {
  return ALBUMS.find((album) => album.slug === slug);
}

export interface Playlist {
  slug: string;
  name: string;
  tracks: number;
  color: string;
  trackIds: number[];
}

export const PLAYLISTS: Playlist[] = [
  { slug: "chill-vibes", name: "Chill Vibes", tracks: 42, color: "from-violet-500 to-purple-600", trackIds: [4, 2, 10, 8] },
  { slug: "focus-mode", name: "Focus Mode", tracks: 28, color: "from-blue-500 to-cyan-600", trackIds: [3, 5, 6] },
  { slug: "late-night", name: "Late Night", tracks: 35, color: "from-indigo-600 to-violet-700", trackIds: [1, 9, 7] },
  { slug: "workout-mix", name: "Workout Mix", tracks: 55, color: "from-red-500 to-orange-600", trackIds: [5, 7, 1, 2] },
];

export function getPlaylistTracks(playlist: Playlist): Track[] {
  return playlist.trackIds
    .map((id) => TRACKS.find((track) => track.id === id))
    .filter((track): track is Track => Boolean(track));
}
