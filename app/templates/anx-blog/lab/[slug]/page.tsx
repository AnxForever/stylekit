import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { TemplateChrome } from "../../_components/template-chrome";
import { LAB_ITEMS, getLabItem } from "../../_data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LAB_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getLabItem(slug);
  return item
    ? {
        title: `${item.title} — Lab`,
        description: item.description,
      }
    : { title: "Project not found — Anx Blog" };
}

export default async function AnxLabProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getLabItem(slug);
  if (!item) notFound();

  const itemIndex = LAB_ITEMS.findIndex((entry) => entry.slug === item.slug);
  const previousItem = itemIndex > 0 ? LAB_ITEMS[itemIndex - 1] : undefined;
  const nextItem =
    itemIndex < LAB_ITEMS.length - 1 ? LAB_ITEMS[itemIndex + 1] : undefined;

  return (
    <TemplateChrome active="lab">
      <article className="relative overflow-hidden px-4 pb-24 pt-32 md:pt-40">
        <div className="pointer-events-none absolute -right-16 top-28 h-72 w-72 bg-[var(--accent-violet)]/25 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <Link
            href="/templates/anx-blog#lab"
            className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.16em] uppercase hover:text-[var(--accent-pink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to the lab
          </Link>

          <header className="mt-6 border-4 border-black bg-[var(--accent-violet)] p-6 text-white shadow-[8px_8px_0_#000] md:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-white/40 bg-white/10 px-2 py-0.5 text-[9px] font-black tracking-[0.16em]">
                LAB PROJECT {item.index}
              </span>
              <span className="text-[10px] font-black tracking-[0.16em] text-white/70">
                {item.year} / {item.status}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-black uppercase leading-[0.92] tracking-[-0.05em] md:text-6xl">
              {item.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base font-bold leading-relaxed text-white/80">
              {item.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-white/30 pt-4">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-black bg-[var(--accent-green)] px-2 py-1 text-[10px] font-black tracking-[0.14em] text-black"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-10 grid gap-10 md:grid-cols-[180px_minmax(0,1fr)]">
            <aside className="space-y-5 md:sticky md:top-28 md:self-start">
              <div className="border-2 border-black bg-black p-4 font-mono text-[11px] text-[var(--accent-green)]">
                <p className="text-white/40">{"// build"}</p>
                <p className="mt-2">YEAR {item.year}</p>
                <p>STATUS {item.status}</p>
                <p>INDEX {item.index}/04</p>
              </div>
              <div className="border-2 border-black bg-white p-4">
                <p className="text-[10px] font-black tracking-[0.16em] uppercase">
                  Stack
                </p>
                <p className="mt-2 text-sm font-black tracking-[-0.01em]">
                  {item.tags.join(" + ")}
                </p>
              </div>
            </aside>

            <div className="min-w-0">
              {item.body.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-base leading-8 text-zinc-700 ${index === 0 ? "" : "mt-4"}`}
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-10 flex flex-col gap-4 border-4 border-black bg-[var(--accent-yellow)] p-5 shadow-[5px_5px_0_#000] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] font-black tracking-[0.16em] uppercase">
                    {"// still curious?"}
                  </p>
                  <p className="mt-2 text-xl font-black tracking-[-0.02em]">
                    Read how it was built.
                  </p>
                </div>
                <Link
                  href="/templates/anx-blog/blog"
                  className="inline-flex shrink-0 items-center gap-2 border-4 border-black bg-black px-4 py-2.5 text-xs font-black tracking-[0.12em] text-white uppercase shadow-[4px_4px_0_#555] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                >
                  Open the logs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <nav
                aria-label="Lab project navigation"
                className="mt-10 grid gap-4 border-t-4 border-black pt-6 sm:grid-cols-2"
              >
                {previousItem ? (
                  <Link
                    href={`/templates/anx-blog/lab/${previousItem.slug}`}
                    className="border-2 border-black bg-white p-4 transition-colors hover:bg-[var(--accent-blue)]/30"
                  >
                    <span className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.14em] uppercase">
                      <ArrowLeft className="h-3 w-3" />
                      Previous project
                    </span>
                    <span className="mt-3 block text-lg font-black leading-tight tracking-[-0.02em]">
                      {previousItem.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {nextItem ? (
                  <Link
                    href={`/templates/anx-blog/lab/${nextItem.slug}`}
                    className="border-2 border-black bg-white p-4 text-right transition-colors hover:bg-[var(--accent-green)]/40"
                  >
                    <span className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.14em] uppercase">
                      Next project
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="mt-3 block text-lg font-black leading-tight tracking-[-0.02em]">
                      {nextItem.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </div>
          </div>
        </div>
      </article>
    </TemplateChrome>
  );
}
