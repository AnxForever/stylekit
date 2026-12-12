import { FileBrowser } from "../_components/file-browser";
import { TemplateChrome } from "../_components/template-chrome";

export default function FileManagerFilesPage() {
  return (
    <TemplateChrome active="files">
      <FileBrowser variant="files" />
    </TemplateChrome>
  );
}
