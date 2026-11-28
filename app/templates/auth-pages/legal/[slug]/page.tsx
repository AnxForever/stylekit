import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { TemplateChrome } from "../../_components/template-chrome";
import {
  AUTH_BASE_PATH,
  LEGAL_COPY,
  LEGAL_DOCUMENTS,
  getLegalDocument,
} from "../../_data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LEGAL_DOCUMENTS.map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const document = getLegalDocument(slug);

  return document
    ? { title: `${document.title} — Arbor`, description: document.intro }
    : { title: "Document not found — Arbor" };
}

export default async function AuthLegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const document = getLegalDocument(slug);
  if (!document) notFound();

  const relatedSlug = document.slug === "terms" ? "privacy" : "terms";

  return (
    <TemplateChrome active="legal">
      <article className="space-y-5">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">{document.title}</h1>
          <p className="text-xs text-gray-400">{document.updated}</p>
        </header>

        <p className="text-sm text-gray-600 leading-relaxed">{document.intro}</p>

        <div className="space-y-4">
          {document.sections.map((section) => (
            <section key={section.heading} className="space-y-1">
              <h2 className="text-sm font-semibold text-gray-900">{section.heading}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>

        <nav
          aria-label="Legal documents"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-100 pt-4 text-sm"
        >
          <Link
            href={`${AUTH_BASE_PATH}/login`}
            className="text-emerald-700 hover:text-emerald-800 font-medium transition-colors"
          >
            {LEGAL_COPY.backToSignIn}
          </Link>
          <Link
            href={`${AUTH_BASE_PATH}/legal/${relatedSlug}`}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            {LEGAL_COPY.related[relatedSlug]}
          </Link>
          <Link
            href={AUTH_BASE_PATH}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            {LEGAL_COPY.backToOverview}
          </Link>
        </nav>
      </article>
    </TemplateChrome>
  );
}
