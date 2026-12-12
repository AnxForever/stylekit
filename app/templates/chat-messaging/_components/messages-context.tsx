"use client";

import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";

import { CHATS, type Message } from "../_data";

interface MessagesContextValue {
  sentMessagesByHandle: Partial<Record<string, Message[]>>;
  sendMessage: (handle: string, text: string) => void;
}

const MessagesContext = createContext<MessagesContextValue | null>(null);
const FIRST_SENT_MESSAGE_ID = Math.max(0, ...CHATS.flatMap((chat) => chat.messages.map((message) => message.id))) + 1;

export function MessagesProvider({ children }: { children: ReactNode }) {
  const [sentMessagesByHandle, setSentMessagesByHandle] = useState<Partial<Record<string, Message[]>>>({});
  const nextMessageId = useRef(FIRST_SENT_MESSAGE_ID);

  const value = useMemo<MessagesContextValue>(() => ({
    sentMessagesByHandle,
    sendMessage: (handle, text) => {
      const trimmedText = text.trim();
      if (!trimmedText) return;

      const message: Message = {
        id: nextMessageId.current++,
        sender: "me",
        text: trimmedText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        read: false,
      };
      setSentMessagesByHandle((previous) => ({
        ...previous,
        [handle]: [...(previous[handle] ?? []), message],
      }));
    },
  }), [sentMessagesByHandle]);

  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}

export function useMessages(): MessagesContextValue {
  const value = useContext(MessagesContext);
  if (!value) throw new Error("useMessages must be used inside MessagesProvider");
  return value;
}
