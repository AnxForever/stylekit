import type { Metadata } from "next";

import { FolderScreen } from "../_components/folder-screen";
import { emailsInFolder } from "../_data";

export const metadata: Metadata = {
  title: "Drafts — MailKit",
  description: "Messages you started but have not sent yet.",
};

export default function DraftsPage() {
  return (
    <FolderScreen
      active="drafts"
      title="Drafts"
      messages={emailsInFolder("drafts")}
      emptyMessage="No drafts right now."
    />
  );
}
