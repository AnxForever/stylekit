import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { ABOUT, BLOG_SITE, articles } from "../_data";

export const metadata: Metadata = {
  title: "About — Brutal Blog",
  description:
    "Who writes Brutal Blog, what we believe about opinions, and how to pitch us something uncomfortable.",
};

export default function AboutPage() {
  return (
    <TemplateChrome active="about">
      {/* Hero */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-12 border-b-4 border-black bg-white relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-[#ccff00] border-4 border-black -rotate-12 hidden lg:block" />

        <div className="max-w-6xl mx-auto relative">
          <div className="inline-block -rotate-2 border-4 border-black bg-black px-4 py-2 mb-6 shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]">
            <span className="text-xs font-black tracking-[0.15em] text-[#ccff00]">
              {ABOUT.eyebrow}
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.88] tracking-[-0.03em]">
            Four people, one shared{" "}
            <span className="bg-[#ccff00] px-2">allergy</span> to{" "}
            <span className="text-transparent [-webkit-text-stroke:3px_#000]">
              safe opinions
            </span>
            .
          </h1>

          <p className="mt-8 max-w-xl text-sm md:text-base leading-relaxed text-gray-700">
            {ABOUT.intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`${BLOG_SITE.basePath}/posts`}
              className="inline-flex items-center gap-2 border-4 border-black bg-black px-6 py-3 text-xs font-black tracking-[0.12em] text-[#ccff00] shadow-[4px_4px_0px_0px_rgba(204,255,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              READ THE POSTS
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href={`${BLOG_SITE.basePath}/about#contact`}
              className="inline-flex items-center gap-2 border-4 border-black bg-white px-6 py-3 text-xs font-black tracking-[0.12em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              PITCH US
            </Link>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-12 border-b-4 border-black bg-[#ccff00]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-10">
            House rules
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {ABOUT.manifesto.map((rule) => (
              <div
                key={rule.number}
                className="border-4 border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <span className="inline-block border-4 border-black bg-black px-2 py-0.5 text-[10px] font-black tracking-[0.15em] text-[#ccff00]">
                  {rule.number}
                </span>
                <h3 className="mt-4 text-xl md:text-2xl font-black leading-tight">
                  {rule.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">
                  {rule.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authors */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-12 border-b-4 border-black bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight">
              The loud ones
            </h2>
            <p className="text-xs font-black tracking-widest text-gray-500">
              {ABOUT.authors.length} WRITERS / {articles.length} POSTS
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {ABOUT.authors.map((author) => {
              const authorArticles = articles.filter(
                (article) => article.author === author.name
              );
              return (
                <div
                  key={author.name}
                  className="border-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div
                    className="px-5 py-3 border-b-4 border-black flex items-center justify-between gap-3"
                    style={{ backgroundColor: author.accentColor }}
                  >
                    <span className="text-sm font-black uppercase">
                      {author.name}
                    </span>
                    <span className="text-[10px] font-black tracking-[0.15em] uppercase">
                      {author.role}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-sm leading-relaxed text-gray-700">
                      {author.bio}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {authorArticles.map((article) => (
                        <Link
                          key={article.slug}
                          href={`${BLOG_SITE.basePath}/posts/${article.slug}`}
                          className="border-2 border-black bg-white px-2.5 py-1 text-[10px] font-black tracking-[0.1em] hover:bg-[#ccff00] transition-colors"
                        >
                          {article.title.toUpperCase()}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-12 md:py-20 px-4 md:px-8 lg:px-12 bg-black text-white"
      >
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block -rotate-2 border-4 border-white bg-[#ccff00] px-4 py-2 mb-6">
            <Sparkles
              className="w-5 h-5 inline mr-2 text-black"
              aria-hidden="true"
            />
            <span className="text-xs font-black tracking-[0.12em] text-black">
              CONTACT / PITCHES ONLY
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-4">
            {ABOUT.contact.heading}
          </h2>
          <p className="text-sm md:text-base leading-relaxed font-bold text-gray-200">
            {ABOUT.contact.body}
          </p>
          <p className="mt-6 text-[11px] font-black tracking-[0.12em] text-[#ccff00]">
            {ABOUT.contact.note}
          </p>

          <Link
            href={`${BLOG_SITE.basePath}/posts`}
            className="mt-8 inline-flex items-center gap-2 border-4 border-white bg-[#ccff00] px-6 py-3 text-xs font-black tracking-[0.12em] text-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            READ SOMETHING FIRST
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </TemplateChrome>
  );
}
