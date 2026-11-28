import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { BLOG_SITE } from "./_data";

export default function BrutalBlogNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="px-4 md:px-8 lg:px-12 py-20 md:py-32 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="inline-block -rotate-2 border-4 border-black bg-black px-4 py-2 mb-8 shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]">
            <span className="text-xs font-black tracking-[0.15em] text-[#ccff00]">
              404 / NOT IN THE ARCHIVE
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.85] tracking-[-0.04em]">
            <span className="block">THIS TAKE</span>
            <span className="block text-transparent [-webkit-text-stroke:3px_#000]">
              NEVER
            </span>
            <span className="block">
              <span className="bg-[#ccff00] px-2">SHIPPED</span>
            </span>
          </h1>

          <p className="mt-8 max-w-md text-sm md:text-base leading-relaxed text-gray-700">
            The post may have moved, or it was never published. Either way, the
            argument is not here.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={BLOG_SITE.basePath}
              className="inline-flex items-center gap-2 border-4 border-black bg-black px-6 py-3 text-xs font-black tracking-[0.12em] text-[#ccff00] shadow-[4px_4px_0px_0px_rgba(204,255,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              BACK TO THE HOME PAGE
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href={`${BLOG_SITE.basePath}/posts`}
              className="inline-flex items-center gap-2 border-4 border-black bg-white px-6 py-3 text-xs font-black tracking-[0.12em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              ALL POSTS
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
