import { ArticleIndex } from "../_components/article-index";
import { TemplateChrome } from "../_components/template-chrome";

export default function BlogPostsPage() {
  return (
    <TemplateChrome active="posts">
      <ArticleIndex heading="All Articles" showFeatured={false} />
    </TemplateChrome>
  );
}
