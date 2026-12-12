"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Moon,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Plus,
  Search,
  Settings,
  UserPlus,
  Video,
  Volume2,
  X,
} from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import {
  CALL_HISTORY,
  CHATS,
  CONTACTS,
  DEFAULT_CHAT_HANDLE,
  type SidebarTab,
} from "../_data";

const CHAT_ROOT = "/templates/chat-messaging";
const CONTACTS_ROOT = `${CHAT_ROOT}/contacts`;

export type ChatChromePage = "chats" | "contacts";

export function TemplateChrome({
  active,
  children,
}: {
  active: ChatChromePage;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>(active);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSettings, setShowSettings] = useState(false);

  // Locale-prefixed URLs (for example /zh/templates/chat-messaging) keep the
  // same template routes, so resolve the template path before reading it.
  const templateIndex = pathname.indexOf(CHAT_ROOT);
  const templatePath = (templateIndex >= 0 ? pathname.slice(templateIndex) : pathname).replace(/\/+$/, "");
  const isHome = templatePath === CHAT_ROOT;
  const messagesPrefix = `${CHAT_ROOT}/messages/`;
  const conversationHandle = templatePath.startsWith(messagesPrefix)
    ? decodeURIComponent(templatePath.slice(messagesPrefix.length).split("/")[0])
    : null;
  const highlightedHandle = conversationHandle ?? (isHome ? DEFAULT_CHAT_HANDLE : null);

  const unreadTotal = CHATS.reduce((sum, chat) => sum + chat.unread, 0);
  const filteredChats = CHATS.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      {/* Chat List Sidebar */}
      <aside
        className={`${
          isHome ? "flex" : "hidden"
        } md:flex flex-col w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 shrink-0 absolute md:relative z-20 h-full`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900">Messages</h1>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowSettings(true)}
                className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
                aria-label="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
              <Link
                href={CONTACTS_ROOT}
                className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
                aria-label="New conversation"
              >
                <Plus className="w-5 h-5" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>
        </div>

        {/* Sidebar Tabs */}
        <div className="flex border-b border-gray-100">
          <Link
            href={CHAT_ROOT}
            onClick={() => setSidebarTab("chats")}
            aria-current={active === "chats" && !conversationHandle ? "page" : undefined}
            className={`flex-1 py-2.5 text-xs font-medium text-center transition-colors relative ${
              sidebarTab === "chats" ? "text-indigo-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Chats
            {unreadTotal > 0 && (
              <span className="ml-1 inline-flex items-center justify-center w-4 h-4 bg-indigo-500 text-white text-[9px] font-bold rounded-full">
                {unreadTotal}
              </span>
            )}
            {sidebarTab === "chats" && (
              <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-indigo-500 rounded-full" />
            )}
          </Link>
          <Link
            href={CONTACTS_ROOT}
            onClick={() => setSidebarTab("contacts")}
            aria-current={active === "contacts" ? "page" : undefined}
            className={`flex-1 py-2.5 text-xs font-medium text-center transition-colors relative ${
              sidebarTab === "contacts" ? "text-indigo-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Contacts
            {sidebarTab === "contacts" && (
              <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-indigo-500 rounded-full" />
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarTab("calls")}
            aria-pressed={sidebarTab === "calls"}
            className={`flex-1 py-2.5 text-xs font-medium text-center transition-colors relative ${
              sidebarTab === "calls" ? "text-indigo-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Calls
            {sidebarTab === "calls" && (
              <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-indigo-500 rounded-full" />
            )}
          </button>
        </div>

        {/* Chat List */}
        {sidebarTab === "chats" && (
          <div className="flex-1 overflow-y-auto">
            {filteredChats.map((chat) => (
              <Link
                key={chat.id}
                href={`${CHAT_ROOT}/messages/${chat.handle}`}
                onClick={() => setSidebarTab("chats")}
                aria-current={conversationHandle === chat.handle ? "page" : undefined}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${
                  highlightedHandle === chat.handle ? "bg-indigo-50" : ""
                }`}
              >
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {chat.avatar}
                  </div>
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-gray-900 truncate">{chat.name}</span>
                    <span className="text-xs text-gray-400 shrink-0">{chat.time}</span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-sm text-gray-500 truncate">{chat.lastMessage}</span>
                    {chat.unread > 0 && (
                      <span className="ml-2 w-5 h-5 bg-indigo-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shrink-0">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Contacts List */}
        {sidebarTab === "contacts" && (
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {CONTACTS.length} Contacts
              </span>
              <Link
                href={CONTACTS_ROOT}
                className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400"
                aria-label="Open contact directory"
              >
                <UserPlus className="w-4 h-4" />
              </Link>
            </div>
            {CONTACTS.map((contact) => {
              const contactHref = contact.chatHandle
                ? `${CHAT_ROOT}/messages/${contact.chatHandle}`
                : undefined;
              const avatar = (
                <div className="relative shrink-0">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                    {contact.avatar}
                  </div>
                  {contact.online && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
              );
              const details = (
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-gray-900">{contact.name}</p>
                  <p className="text-xs text-gray-400 truncate">{contact.status}</p>
                </div>
              );

              return (
                <div
                  key={contact.id}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  {contactHref ? (
                    <Link href={contactHref} className="flex items-center gap-3 flex-1 min-w-0">
                      {avatar}
                      {details}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {avatar}
                      {details}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <button
                      className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400"
                      aria-label={`Call ${contact.name}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </button>
                    <button
                      className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400"
                      aria-label={`Video call ${contact.name}`}
                    >
                      <Video className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Call History */}
        {sidebarTab === "calls" && (
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 py-3">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Recent</span>
            </div>
            {CALL_HISTORY.map((call) => (
              <div
                key={call.id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                  {call.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm ${call.type === "missed" ? "text-red-500" : "text-gray-900"}`}>
                    {call.name}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {call.type === "incoming" && <PhoneIncoming className="w-3 h-3 text-green-500" />}
                    {call.type === "outgoing" && <PhoneOutgoing className="w-3 h-3 text-blue-500" />}
                    {call.type === "missed" && <PhoneMissed className="w-3 h-3 text-red-400" />}
                    <span className="text-xs text-gray-400">
                      {call.time}{call.duration ? ` \u00B7 ${call.duration}` : ""}
                    </span>
                  </div>
                </div>
                <button
                  className="p-2 hover:bg-gray-100 rounded-full text-gray-400"
                  aria-label={call.isVideo ? `Video call ${call.name}` : `Call ${call.name}`}
                >
                  {call.isVideo ? <Video className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Thread Area */}
      <main className={`${isHome ? "hidden" : "flex"} md:flex flex-col flex-1 min-w-0 bg-white`}>
        {children}
      </main>

      {/* Settings Panel */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold">Settings</h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
                aria-label="Close settings"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div className="p-5 space-y-6">
              {/* Profile */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Profile</h3>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                    U
                  </div>
                  <div>
                    <p className="font-semibold">You</p>
                    <p className="text-sm text-gray-500">Online</p>
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Notifications</h3>
                <div className="space-y-3">
                  {[
                    { icon: Volume2, label: "Message sounds", enabled: true },
                    { icon: Phone, label: "Call notifications", enabled: true },
                    { icon: Moon, label: "Do Not Disturb", enabled: false },
                  ].map((setting) => (
                    <div key={setting.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <setting.icon className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">{setting.label}</span>
                      </div>
                      <div className={`w-10 h-6 rounded-full relative transition-colors cursor-pointer ${
                        setting.enabled ? "bg-indigo-500" : "bg-gray-300"
                      }`}>
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                          setting.enabled ? "translate-x-4" : "translate-x-0.5"
                        }`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Stats */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Stats</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-indigo-500">{CHATS.length}</p>
                    <p className="text-[11px] text-gray-500">Chats</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-indigo-500">
                      {CHATS.reduce((sum, chat) => sum + chat.messages.length, 0)}
                    </p>
                    <p className="text-[11px] text-gray-500">Messages</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-green-500">
                      {CHATS.filter((chat) => chat.online).length}
                    </p>
                    <p className="text-[11px] text-gray-500">Online</p>
                  </div>
                </div>
              </div>

              {/* Theme */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Theme</h3>
                <div className="flex gap-3">
                  {[
                    { name: "Indigo", color: "bg-indigo-500", active: true },
                    { name: "Green", color: "bg-green-500", active: false },
                    { name: "Rose", color: "bg-rose-500", active: false },
                    { name: "Orange", color: "bg-orange-500", active: false },
                  ].map((theme) => (
                    <button
                      key={theme.name}
                      className={`w-10 h-10 rounded-full ${theme.color} ${
                        theme.active ? "ring-2 ring-offset-2 ring-gray-400" : ""
                      }`}
                      aria-label={`${theme.name} theme`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <TemplateBackButton variant="dark" />
    </div>
  );
}
