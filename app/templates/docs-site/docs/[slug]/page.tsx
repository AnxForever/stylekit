import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DocArticle } from "../../_components/doc-article";
import { TemplateChrome } from "../../_components/template-chrome";
import { DOC_ORDER, getAdjacentDocs, getDoc } from "../../_data";

export function generateStaticParams() {
  return DOC_ORDER.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  return doc
    ? { title: `${doc.title} — DocKit Docs`, description: doc.description }
    : { title: "Page not found — DocKit Docs" };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  const { prev, next } = getAdjacentDocs(doc.slug);

  return (
    <TemplateChrome active={doc.slug}>
      <DocArticle doc={doc} prev={prev} next={next} />
    </TemplateChrome>
  );
}
