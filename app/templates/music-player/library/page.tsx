import { TemplateChrome } from "../_components/template-chrome";
import { LibraryView } from "../_components/library-view";

export const metadata = {
  title: "Library — Music Player",
  description: "Browse every album and track in the MusicKit library.",
};

export default function LibraryPage() {
  return (
    <TemplateChrome active="library">
      <LibraryView />
    </TemplateChrome>
  );
}
