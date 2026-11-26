import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ChatThread } from "../../_components/chat-thread";
import { TemplateChrome } from "../../_components/template-chrome";
import { CHATS, getChat } from "../../_data";

export function generateStaticParams() {
  return CHATS.map((chat) => ({ handle: chat.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const chat = getChat(handle);

  return chat
    ? { title: `${chat.name} — Chat Messaging`, description: chat.lastMessage }
    : { title: "Conversation not found — Chat Messaging" };
}

export default async function ChatConversationPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const chat = getChat(handle);
  if (!chat) notFound();

  return (
    <TemplateChrome active="chats">
      <ChatThread key={chat.handle} chat={chat} />
    </TemplateChrome>
  );
}
