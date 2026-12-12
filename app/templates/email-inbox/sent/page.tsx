import type { Metadata } from "next";

import { FolderScreen } from "../_components/folder-screen";
import { emailsInFolder } from "../_data";

export const metadata: Metadata = {
  title: "Sent — MailKit",
  description: "Messages sent from this mailbox.",
};

export default function SentPage() {
  return (
    <FolderScreen
      active="sent"
      title="Sent"
      messages={emailsInFolder("sent")}
      emptyMessage="No sent messages yet."
    />
  );
}
