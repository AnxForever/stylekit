import type { Metadata } from "next";

import { FolderScreen } from "../_components/folder-screen";
import { emailsInFolder } from "../_data";

export const metadata: Metadata = {
  title: "Inbox — MailKit",
  description: "Every message in the inbox with unread and starred filters.",
};

export default function InboxPage() {
  return (
    <FolderScreen
      active="inbox"
      title="Inbox"
      messages={emailsInFolder("inbox")}
      showFilters
      emptyMessage="No messages match this filter."
    />
  );
}
