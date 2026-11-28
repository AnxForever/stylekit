import { Mail } from "lucide-react";

import type { Email, EmailRouteKey } from "../_data";
import { MessageList } from "./message-list";
import { TemplateChrome } from "./template-chrome";

export function FolderScreen({
  active,
  title,
  messages,
  showFilters = false,
  emptyMessage,
}: {
  active: EmailRouteKey;
  title: string;
  messages: Email[];
  showFilters?: boolean;
  emptyMessage?: string;
}) {
  return (
    <TemplateChrome active={active}>
      <MessageList
        title={title}
        messages={messages}
        showFilters={showFilters}
        emptyMessage={emptyMessage}
      />
      <main className="hidden md:flex flex-col flex-1 min-w-0 bg-white h-screen">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-gray-400">
            <Mail className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">Select an email to read</p>
          </div>
        </div>
      </main>
    </TemplateChrome>
  );
}
