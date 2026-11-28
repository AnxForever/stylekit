import type { Metadata } from "next";

import { FolderScreen } from "../_components/folder-screen";
import { emailsInFolder } from "../_data";

export const metadata: Metadata = {
  title: "Archive — MailKit",
  description: "Messages moved out of the inbox and kept for reference.",
};

export default function ArchivePage() {
  return (
    <FolderScreen
      active="archive"
      title="Archive"
      messages={emailsInFolder("archive")}
      emptyMessage="Nothing archived."
    />
  );
}
