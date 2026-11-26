import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";

export default function EditorialBlogNotFound() {
  return (
    <TemplateChrome active="not-found">
      <section className="max-w-5xl mx-auto px-6 py-24 md:py-32">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-8 bg-zinc-900" />
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
            404 / Not in this issue
          </p>
        </div>

        <h1 className="font-serif italic text-4xl md:text-6xl leading-tight text-zinc-900 max-w-2xl mb-6">
          This page never went to press.
        </h1>

        <p className="text-base text-zinc-600 leading-relaxed max-w-xl mb-10">
          The article may have been renamed, or the link was typeset by hand and
          never filed. The archive is the best place to pick up the thread.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/templates/editorial-blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white text-xs tracking-widest uppercase hover:bg-zinc-700 transition-colors"
          >
            Back to The Editorial
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/templates/editorial-blog/archive"
            className="text-xs text-zinc-500 underline underline-offset-4 hover:text-zinc-900 transition-colors"
          >
            Browse the archive
          </Link>
        </div>
      </section>
    </TemplateChrome>
  );
}
