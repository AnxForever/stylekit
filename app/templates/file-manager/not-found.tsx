import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";

import { TemplateChrome, TemplateMenuButton } from "./_components/template-chrome";
import { BREADCRUMB_ROOT, TEMPLATE_BASE } from "./_data";

export default function FileManagerNotFound() {
  return (
    <TemplateChrome active="home">
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3">
        <TemplateMenuButton />
        <span className="text-sm text-gray-500">Page not found</span>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <section className="w-full max-w-lg bg-white border border-gray-200 rounded-2xl px-6 py-12 text-center">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" aria-hidden="true" />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-gray-400">
            404 / Not in this drive
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">This file isn&rsquo;t here.</h1>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            It may have moved to another folder, gone to the trash, or been shared from a drive you no
            longer have access to.
          </p>

          <nav aria-label="Breadcrumb" className="mt-6 flex items-center justify-center gap-1 text-xs text-gray-400">
            <Link href={TEMPLATE_BASE} className="hover:text-gray-600">
              {BREADCRUMB_ROOT}
            </Link>
            <ChevronRight className="w-3 h-3" aria-hidden="true" />
            <span className="text-gray-500">Missing page</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={TEMPLATE_BASE}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors no-underline"
            >
              Back to My Drive
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/files`}
              className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors no-underline"
            >
              Browse all files
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/trash`}
              className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors no-underline"
            >
              Open trash
            </Link>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
