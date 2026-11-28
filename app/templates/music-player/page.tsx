import Link from "next/link";

import { NowPlayingHero } from "./_components/now-playing-hero";
import { TemplateChrome } from "./_components/template-chrome";
import { TrackList } from "./_components/track-list";
import { TRACKS } from "./_data";

export default function MusicPlayerTemplate() {
  return (
    <TemplateChrome active="home">
      <NowPlayingHero />

      <div className="px-4 md:px-6 mt-6 pb-32">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Queue</h2>
          <Link
            href="/templates/music-player/library"
            className="text-sm text-gray-400 hover:text-white transition-colors no-underline"
          >
            See All
          </Link>
        </div>
        <TrackList tracks={TRACKS} />
      </div>
    </TemplateChrome>
  );
}
