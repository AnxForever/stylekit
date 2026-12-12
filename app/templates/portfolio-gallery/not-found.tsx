import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE } from "./_data";

export default function PortfolioGalleryNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="px-4 md:px-8 py-28 md:py-40">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs text-white/30 uppercase tracking-[0.25em] mb-6">
            404 — Off the grid
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
            This page slipped
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
              out of the grid.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-sm text-white/40 leading-relaxed">
            The project may have been renamed, or the link was never part of
            this archive.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={TEMPLATE_BASE}
              className="inline-flex items-center gap-2 bg-white text-black text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-white/90 transition-colors"
            >
              Back to selected works
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/work`}
              className="inline-flex items-center gap-2 border border-white/15 text-white/70 text-sm font-semibold rounded-full px-5 py-2.5 hover:text-white hover:border-white/30 transition-colors"
            >
              Browse all work
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
