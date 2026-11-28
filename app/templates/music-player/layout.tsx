import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PlayerProvider } from "./_components/player-context";

export const metadata: Metadata = {
  title: "Music Player",
  description: "A dark music streaming template with a persistent player bar, library, albums, and playlists.",
};

export default function MusicPlayerLayout({ children }: { children: ReactNode }) {
  return <PlayerProvider>{children}</PlayerProvider>;
}
