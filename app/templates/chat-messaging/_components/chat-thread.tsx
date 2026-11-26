"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCheck,
  ChevronLeft,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  Plus,
  Send,
  Smile,
  Video,
} from "lucide-react";

import type { Chat, Message } from "../_data";

const CHAT_ROOT = "/templates/chat-messaging";

export function ChatThread({ chat }: { chat: Chat }) {
  const [inputValue, setInputValue] = useState("");
  const [sentMessages, setSentMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messageCount = chat.messages.length + sentMessages.length;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messageCount]);

  const sendMessage = () => {
    const text = inputValue.trim();
    if (!text) return;
    setSentMessages((prev) => [
      ...prev,
      {
        id: Date.now() + prev.length,
        sender: "me",
        text,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        read: false,
      },
    ]);
    setInputValue("");
  };

  return (
    <>
      {/* Chat Header */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-3 bg-white">
        <Link
          href={CHAT_ROOT}
          className="md:hidden p-2 hover:bg-gray-100 rounded-full"
          aria-label="Back to chats"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            {chat.avatar}
          </div>
          {chat.online && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-sm">{chat.name}</h2>
          <p className="text-xs text-gray-500">
            {chat.online ? "Online" : "Offline"}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
            aria-label={`Call ${chat.name}`}
          >
            <Phone className="w-4 h-4" />
          </button>
          <button
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
            aria-label={`Video call ${chat.name}`}
          >
            <Video className="w-4 h-4" />
          </button>
          <button
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
            aria-label="Conversation options"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50">
        {[...chat.messages, ...sentMessages].map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] sm:max-w-[60%] px-4 py-2.5 rounded-2xl ${
                msg.sender === "me"
                  ? "bg-indigo-500 text-white rounded-br-md"
                  : "bg-white text-gray-900 border border-gray-200 rounded-bl-md"
              }`}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <div
                className={`flex items-center justify-end gap-1 mt-1 ${
                  msg.sender === "me" ? "text-indigo-200" : "text-gray-400"
                }`}
              >
                <span className="text-[10px]">{msg.time}</span>
                {msg.sender === "me" && (
                  msg.read
                    ? <CheckCheck className="w-3 h-3" />
                    : <Check className="w-3 h-3" />
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <div className="flex items-end gap-2">
          <button
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full shrink-0"
            aria-label="Add attachment"
          >
            <Plus className="w-5 h-5" />
          </button>
          <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-2 flex items-end gap-2">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" || e.shiftKey) return;
                if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
                e.preventDefault();
                sendMessage();
              }}
              placeholder="Type a message..."
              rows={1}
              aria-label="Message"
              className="flex-1 bg-transparent outline-none text-sm resize-none max-h-24"
            />
            <button
              className="p-1 text-gray-400 hover:text-gray-600"
              aria-label="Insert emoji"
            >
              <Smile className="w-5 h-5" />
            </button>
            <button
              className="p-1 text-gray-400 hover:text-gray-600"
              aria-label="Attach file"
            >
              <Paperclip className="w-5 h-5" />
            </button>
          </div>
          {inputValue.trim() ? (
            <button
              onClick={sendMessage}
              className="p-2.5 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          ) : (
            <button
              className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full shrink-0"
              aria-label="Record voice message"
            >
              <Mic className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
