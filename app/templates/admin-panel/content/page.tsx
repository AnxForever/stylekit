import { TemplateChrome } from "../_components/template-chrome";
import { ContentView } from "../_views/content";

export default function AdminContentPage() {
  return (
    <TemplateChrome active="content">
      <ContentView />
    </TemplateChrome>
  );
}
