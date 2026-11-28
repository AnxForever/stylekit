import { DocArticle } from "./_components/doc-article";
import { TemplateChrome } from "./_components/template-chrome";
import { DOCS, getAdjacentDocs } from "./_data";

export const dynamic = "force-static";

export default function DocsSiteTemplate() {
  const doc = DOCS.introduction;
  const { prev, next } = getAdjacentDocs(doc.slug);

  return (
    <TemplateChrome active="introduction">
      <DocArticle doc={doc} prev={prev} next={next} />
    </TemplateChrome>
  );
}
