import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE } from "./_data";

export default function DocsNotFound() {
  return (
    <TemplateChrome active="not-found">
      <main className="flex-1 min-w-0 px-6 md:px-10 lg:px-16 py-20">
        <div className="max-w-xl">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">404</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">Page not found</h1>
          <p className="text-lg text-gray-500 mb-8 leading-relaxed">
            This page moved, or it was never part of the documentation. Use the sidebar to find the
            guide you need, or start again from the introduction.
          </p>
          <Link
            href={TEMPLATE_BASE}
            className="inline-flex items-center gap-2 bg-indigo-600 px-4 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Docs
          </Link>
        </div>
      </main>
    </TemplateChrome>
  );
}
