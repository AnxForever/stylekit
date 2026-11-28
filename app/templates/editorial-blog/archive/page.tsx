import type { Metadata } from "next";

import { ArchiveExplorer } from "../_components/archive-explorer";
import { TemplateChrome } from "../_components/template-chrome";

export const metadata: Metadata = {
  title: "Archive — The Editorial",
  description:
    "The complete archive of The Editorial, grouped by desk and ordered by date. Design, technology, business, and culture.",
};

export default function EditorialArchivePage() {
  return (
    <TemplateChrome active="archive">
      <ArchiveExplorer />
    </TemplateChrome>
  );
}
