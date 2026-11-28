import { FolderScreen } from "./_components/folder-screen";
import { emailsInFolder } from "./_data";

export default function EmailInboxTemplate() {
  return (
    <FolderScreen active="inbox" title="Inbox" messages={emailsInFolder("inbox")} />
  );
}
