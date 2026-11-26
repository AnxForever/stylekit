import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { SITE, TEMPLATE_BASE } from "./_data";

export default function BlogSidebarNotFound() {
  return (
    <TemplateChrome active="home">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-24 flex flex-col items-center text-center">
        <p className="text-xs font-semibold tracking-widest text-emerald-600 mb-4">
          404
        </p>
        <h1 className="text-3xl font-bold mb-3">
          This page is not in the archive
        </h1>
        <p className="text-gray-500 max-w-md leading-relaxed mb-8">
          The article may have moved, or the link was never part of{" "}
          {SITE.name}. Start again from the latest articles.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={TEMPLATE_BASE}
            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
          >
            Back to home
          </Link>
          <Link
            href={`${TEMPLATE_BASE}/posts`}
            className="px-4 py-2 text-sm text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-colors"
          >
            All articles
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}
