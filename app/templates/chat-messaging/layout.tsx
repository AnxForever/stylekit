import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Chat Messaging",
  description:
    "Chat messaging interface with conversation list, message bubbles, online status, and real-time input.",
};

export default function ChatMessagingLayout({ children }: { children: ReactNode }) {
  return children;
}
