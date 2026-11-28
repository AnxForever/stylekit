import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";

export default function AnxBlogNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-24 pt-32">
        <div className="pointer-events-none absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-[repeat(19,minmax(0,1fr))] opacity-10">
          {Array.from({ length: 380 }).map((_, i) => (
            <div key={i} className="border border-black" />
          ))}
        </div>
        <div className="pointer-events-none absolute left-[10%] top-[22%] h-64 w-64 bg-[var(--accent-pink)]/30 blur-3xl" />
        <div className="pointer-events-none absolute right-[12%] top-[30%] h-64 w-64 bg-[var(--accent-blue)]/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-2xl border-4 border-black bg-white p-6 text-center shadow-[10px_10px_0_#000] md:p-10">
          <span className="-rotate-2 inline-block border-2 border-black bg-[var(--accent-pink)] px-3 py-1 text-[10px] font-black tracking-[0.16em]">
            404 / SIGNAL LOST
          </span>
          <h1 className="mt-6 text-6xl font-black uppercase leading-[0.84] tracking-[-0.06em] md:text-8xl">
            PAGE
            <br />
            <span className="text-transparent [-webkit-text-stroke:2px_#000]">NOT FOUND</span>
          </h1>
          <p className="mx-auto mt-6 max-w-sm font-mono text-sm text-zinc-600">
            {"// this route was never deployed"}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/templates/anx-blog"
              className="inline-flex items-center gap-2 border-4 border-black bg-black px-5 py-3 text-xs font-black tracking-[0.12em] text-white uppercase shadow-[4px_4px_0_#555] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              Back home
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/templates/anx-blog/blog"
              className="inline-flex items-center gap-2 border-2 border-black bg-[var(--accent-yellow)] px-5 py-3 text-xs font-black tracking-[0.12em] uppercase shadow-[4px_4px_0_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              Read the logs
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
