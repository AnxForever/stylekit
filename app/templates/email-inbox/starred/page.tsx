import type { Metadata } from "next";

import { FolderScreen } from "../_components/folder-screen";
import { emailsInFolder } from "../_data";

export const metadata: Metadata = {
  title: "Starred — MailKit",
  description: "Messages you starred for later.",
};

export default function StarredPage() {
  return (
    <FolderScreen
      active="starred"
      title="Starred"
      messages={emailsInFolder("starred")}
      showFilters
      emptyMessage="No starred messages yet."
    />
  );
}
