import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { LEGAL_PAGES } from "../_data";

export const metadata: Metadata = {
  title: "Privacy Policy — DocKit Docs",
  description: LEGAL_PAGES.privacy.description,
};

export default function PrivacyPage() {
  const page = LEGAL_PAGES.privacy;

  return (
    <TemplateChrome active="legal">
      <main className="flex-1 min-w-0 px-6 md:px-10 lg:px-16 py-10">
        <div className="max-w-3xl">
          <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-8" aria-label="Breadcrumb">
            <span>Docs</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-gray-700 font-medium">{page.title}</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">{page.title}</h1>
          <p className="text-lg text-gray-500 mb-2 leading-relaxed">{page.description}</p>
          <p className="text-sm text-gray-400 mb-10">{page.updated}</p>

          {page.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                {section.heading}
              </h2>
              <p className="text-gray-600 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </main>
    </TemplateChrome>
  );
}
