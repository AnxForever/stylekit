import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { AuthorAvatar } from "../_components/article-parts";
import { TemplateChrome } from "../_components/template-chrome";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  getContributors,
  PUBLICATION,
} from "../_data";

export const metadata: Metadata = {
  title: "About — The Editorial",
  description:
    "The masthead behind The Editorial: an independent publication on design, technology, business, and culture, published weekly since 2023.",
};

const PRINCIPLES = [
  {
    title: "Argument over announcement",
    body: "We publish pieces that take a position and defend it. A new tool is not a story; what the tool changes about the work is.",
  },
  {
    title: "Room to think",
    body: "Every article is edited for pace and given space to breathe. We would rather publish one considered essay than five hot takes.",
  },
  {
    title: "Readers, not metrics",
    body: "We measure a piece by whether it stays with the reader, not by how quickly it travels. No outrage loops, no engagement tricks.",
  },
];

export default function EditorialAboutPage() {
  const contributors = getContributors();

  return (
    <TemplateChrome active="about">
      <div>
        {/* ------------------------------------------------------------------ */}
        {/* Masthead                                                            */}
        {/* ------------------------------------------------------------------ */}
        <section className="border-b border-zinc-200">
          <div className="max-w-5xl mx-auto px-6 py-14 md:py-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-8 bg-zinc-900" />
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                The Masthead
              </p>
            </div>

            <h1 className="font-serif italic text-4xl md:text-6xl leading-tight text-zinc-900 max-w-3xl mb-6">
              An independent desk for design, technology, and the ideas between
              them.
            </h1>

            <p className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-2xl mb-10">
              {PUBLICATION.name} has published one considered piece a week since{" "}
              {PUBLICATION.since}. We write for people who build things and want
              to understand the thinking underneath them.
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-zinc-200 pt-8">
              {[
                [String(ARTICLES.length).padStart(2, "0"), "Articles published"],
                [String(ARTICLE_CATEGORIES.length).padStart(2, "0"), "Desks"],
                ["Weekly", "Publishing rhythm"],
                [`${PUBLICATION.since}`, "Founded"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-[10px] uppercase tracking-widest text-zinc-400">
                    {label}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-zinc-900">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Editorial statement                                                 */}
        {/* ------------------------------------------------------------------ */}
        <section className="max-w-5xl mx-auto px-6 py-14 md:py-16">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4">
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">
                Our Voice
              </p>
              <h2 className="mt-3 font-serif italic text-3xl leading-snug text-zinc-900">
                Slow enough to mean something.
              </h2>
            </div>

            <div className="md:col-span-8 space-y-5 text-[15px] text-zinc-700 leading-relaxed">
              <p>
                Most writing about design and technology arrives in a hurry. A
                product ships, a framework changes, a model improves, and the
                commentary is published before anyone has used the thing for a
                week. We take the longer route.
              </p>
              <p>
                Our writers are practitioners first. They have sat in the
                research sessions, shipped the release, argued about the
                roadmap, and then written down what they learned. The result is
                a publication that reads less like a news feed and more like a
                journal kept by people who care about the craft.
              </p>
              <p>
                We publish across four desks —{" "}
                {ARTICLE_CATEGORIES.join(", ").replace(/, ([^,]*)$/, ", and $1")}{" "}
                — because the interesting questions rarely stay inside one of
                them. Typography is a design decision and a cultural one. A
                roadmap is a business document and a statement about taste.
              </p>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Contributors                                                        */}
        {/* ------------------------------------------------------------------ */}
        <section className="border-y border-zinc-200 bg-zinc-50">
          <div className="max-w-5xl mx-auto px-6 py-14 md:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-px w-8 bg-zinc-900" />
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                    Contributors
                  </p>
                </div>
                <h2 className="font-serif italic text-3xl text-zinc-900">
                  Who writes The Editorial
                </h2>
              </div>
              <p className="text-xs text-zinc-500 max-w-sm leading-relaxed">
                {contributors.length} writers across{" "}
                {ARTICLE_CATEGORIES.length} desks. Each contributes when there
                is something worth saying — not because a calendar says so.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {contributors.map((contributor) => (
                <div
                  key={contributor.name}
                  className="border border-zinc-200 bg-white p-5 flex flex-col"
                >
                  <AuthorAvatar initial={contributor.initial} size="lg" />
                  <p className="mt-4 text-sm font-semibold text-zinc-900">
                    {contributor.name}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 leading-relaxed">
                    {contributor.categories.join(" / ")}
                  </p>
                  <p className="mt-3 text-[10px] uppercase tracking-widest text-zinc-400">
                    {contributor.articles.length} article
                    {contributor.articles.length !== 1 ? "s" : ""}
                  </p>
                  <Link
                    href={`/templates/editorial-blog/posts/${contributor.articles[0].slug}`}
                    className="group mt-4 pt-4 border-t border-zinc-100 text-xs text-zinc-600 hover:text-zinc-900 transition-colors leading-relaxed"
                  >
                    <span className="font-serif italic">
                      {contributor.articles[0].title}
                    </span>
                    <span className="mt-2 flex items-center gap-1 text-[10px] uppercase tracking-widest text-zinc-400 group-hover:text-zinc-700">
                      Read
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Principles                                                          */}
        {/* ------------------------------------------------------------------ */}
        <section className="max-w-5xl mx-auto px-6 py-14 md:py-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-zinc-900" />
            <h2 className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
              How We Edit
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <div
                key={principle.title}
                className="border-t border-zinc-200 pt-5"
              >
                <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-serif italic text-2xl leading-snug text-zinc-900">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-500 leading-relaxed">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------------ */}
        {/* Contribute                                                          */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="contribute"
          className="border-t border-zinc-200 bg-zinc-50 scroll-mt-24"
        >
          <div className="max-w-5xl mx-auto px-6 py-14 md:py-16">
            <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="md:col-span-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-px w-8 bg-zinc-900" />
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                    Contribute
                  </p>
                </div>
                <h2 className="font-serif italic text-3xl leading-snug text-zinc-900 mb-4">
                  Write for {PUBLICATION.name}
                </h2>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  We commission a small number of outside pieces each month.
                  Send a short pitch — the argument, the evidence, and why it
                  belongs here — and an editor will respond within two weeks.
                </p>
                <a
                  href={`mailto:${PUBLICATION.email}?subject=Pitch%20for%20${encodeURIComponent(PUBLICATION.name)}`}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white text-xs tracking-widest uppercase hover:bg-zinc-700 transition-colors"
                >
                  Pitch an Article
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="md:col-span-7 grid gap-6 sm:grid-cols-2">
                <div className="border border-zinc-200 bg-white p-5">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                    What we look for
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-600 leading-relaxed">
                    <li>An argument, not a summary of news.</li>
                    <li>Evidence from your own practice.</li>
                    <li>A point of view the reader can disagree with.</li>
                  </ul>
                </div>
                <div className="border border-zinc-200 bg-white p-5">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                    The details
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-600 leading-relaxed">
                    <li>1,200 to 2,400 words, edited in-house.</li>
                    <li>Original work, first publication rights.</li>
                    <li>Reply within two weeks, every pitch.</li>
                  </ul>
                </div>
                <div className="sm:col-span-2 border-t border-zinc-200 pt-5 flex flex-wrap items-center gap-3">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                    Reading the archive first?
                  </p>
                  <Link
                    href="/templates/editorial-blog/archive"
                    className="text-xs text-zinc-600 underline underline-offset-4 hover:text-zinc-900 transition-colors"
                  >
                    Browse every article
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
