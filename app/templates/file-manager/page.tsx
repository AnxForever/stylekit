import { FileBrowser } from "./_components/file-browser";
import { TemplateChrome } from "./_components/template-chrome";

export default function FileManagerTemplate() {
  return (
    <TemplateChrome active="home">
      <FileBrowser variant="drive" />
    </TemplateChrome>
  );
}
