"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Archive,
  Edit,
  Inbox,
  Mail,
  Menu,
  Send,
  Star,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  EMAIL_FOLDERS,
  EMAIL_INBOX_BASE,
  EMAIL_LABELS,
  labelHref,
  type EmailFolderKey,
  type EmailRouteKey,
} from "../_data";

const FOLDER_ICONS: Record<EmailFolderKey, LucideIcon> = {
  inbox: Inbox,
  starred: Star,
  sent: Send,
  drafts: Edit,
  archive: Archive,
  trash: Trash2,
};

const SidebarContext = createContext<(() => void) | null>(null);

export function EmailSidebarTrigger() {
  const openSidebar = useContext(SidebarContext);

  return (
    <button
      type="button"
      className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
      onClick={() => openSidebar?.()}
      aria-label="Open folders"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}

function FolderList({ active, onNavigate }: { active: EmailRouteKey; onNavigate?: () => void }) {
  return (
    <nav aria-label="Mail folders" className="flex-1 p-3 space-y-0.5 overflow-y-auto">
      {EMAIL_FOLDERS.map((folder) => {
        const Icon = FOLDER_ICONS[folder.key];
        const isActive = active === folder.key;

        return (
          <Link
            key={folder.key}
            href={folder.href}
            aria-current={isActive ? "page" : undefined}
            onClick={onNavigate}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm no-underline transition-colors ${
              isActive ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="flex-1 text-left">{folder.label}</span>
            {folder.count > 0 && (
              <span className={`text-xs ${isActive ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
                {folder.count}
              </span>
            )}
          </Link>
        );
      })}
      <div className="pt-3 mt-3 border-t border-gray-100">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider px-3 mb-2">Labels</p>
        {EMAIL_LABELS.map((label) => {
          const isActive = active === label.routeKey;

          return (
            <Link
              key={label.name}
              href={labelHref(label.name)}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm no-underline rounded-lg transition-colors ${
                isActive ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${label.color}`} />
              {label.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function TemplateChrome({
  active,
  children,
}: {
  active: EmailRouteKey;
  children: ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <SidebarContext.Provider value={() => setSidebarOpen(true)}>
      <div className="h-screen flex bg-gray-50 overflow-hidden">
        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-black/40"
              role="presentation"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <span className="font-bold">Mail</span>
                <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close">
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <FolderList active={active} onNavigate={() => setSidebarOpen(false)} />
            </aside>
          </div>
        )}

        {/* Desktop Sidebar */}
        <aside
          aria-label="Mailbox"
          className="hidden md:flex w-56 lg:w-64 shrink-0 bg-white border-r border-gray-200 flex-col sticky top-0 h-screen"
        >
          <div className="p-4 border-b border-gray-100">
            <Link href={EMAIL_INBOX_BASE} className="flex items-center gap-2 no-underline">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="text-lg font-bold text-gray-900">MailKit</span>
            </Link>
          </div>
          <Link
            href={`${EMAIL_INBOX_BASE}/compose`}
            className="mx-4 mt-4 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors no-underline"
          >
            <Edit className="w-4 h-4" />
            Compose
          </Link>
          <FolderList active={active} />
        </aside>

        {children}
        <TemplateBackButton variant="dark" />
      </div>
    </SidebarContext.Provider>
  );
}
