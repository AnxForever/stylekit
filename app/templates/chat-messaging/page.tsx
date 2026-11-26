import { ChatThread } from "./_components/chat-thread";
import { TemplateChrome } from "./_components/template-chrome";
import { DEFAULT_CHAT_HANDLE, getChat } from "./_data";

export default function ChatMessagingTemplate() {
  const defaultChat = getChat(DEFAULT_CHAT_HANDLE);

  return (
    <TemplateChrome active="chats">
      {defaultChat ? (
        <ChatThread chat={defaultChat} />
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          Select a conversation to start messaging
        </div>
      )}
    </TemplateChrome>
  );
}
