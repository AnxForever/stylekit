import type { Metadata } from "next";
import type { ReactNode } from "react";

import { MessagesProvider } from "./_components/messages-context";

export const metadata: Metadata = {
  title: "Chat Messaging",
  description:
    "Chat messaging interface with conversation list, message bubbles, online status, and real-time input.",
};

export default function ChatMessagingLayout({ children }: { children: ReactNode }) {
  return <MessagesProvider>{children}</MessagesProvider>;
}
