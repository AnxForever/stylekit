import type { Metadata } from "next";

import { FolderScreen } from "../_components/folder-screen";
import { emailsInFolder } from "../_data";

export const metadata: Metadata = {
  title: "Trash — MailKit",
  description: "Deleted messages waiting to be cleared.",
};

export default function TrashPage() {
  return (
    <FolderScreen
      active="trash"
      title="Trash"
      messages={emailsInFolder("trash")}
      emptyMessage="Trash is empty."
    />
  );
}
