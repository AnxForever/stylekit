import { ArticleIndex } from "./_components/article-index";
import { TemplateChrome } from "./_components/template-chrome";

export default function BlogSidebarTemplate() {
  return (
    <TemplateChrome active="home">
      <ArticleIndex heading="Latest Articles" />
    </TemplateChrome>
  );
}
