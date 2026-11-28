import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";

export default function MusicPlayerNotFound() {
  return (
    <TemplateChrome active="home">
      <div className="grid min-h-[60vh] place-items-center px-4 pb-32">
        <section className="max-w-md text-center">
          <p className="text-xs uppercase tracking-widest text-gray-500">404 / Track not found</p>
          <h1 className="mt-4 text-3xl font-bold">This track left the queue.</h1>
          <p className="mt-3 text-sm text-gray-400">
            The page may have moved, or it was never part of this library.
          </p>
          <Link
            href="/templates/music-player"
            className="mt-6 inline-flex items-center gap-2 bg-white text-gray-900 text-sm font-semibold px-5 py-2.5 rounded-full no-underline hover:scale-105 transition-transform"
          >
            <Home className="w-4 h-4" />
            Back to MusicKit
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </section>
      </div>
    </TemplateChrome>
  );
}
