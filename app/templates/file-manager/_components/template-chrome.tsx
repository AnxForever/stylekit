"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Cloud,
  FolderOpen,
  HardDrive,
  Menu,
  Star,
  Trash2,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { STORAGE, TEMPLATE_BASE } from "../_data";

export type TemplatePageKey = "home" | "files" | "shared" | "trash";

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  icon: LucideIcon;
  activeOn?: TemplatePageKey;
}> = [
  { label: "My Drive", href: TEMPLATE_BASE, icon: HardDrive, activeOn: "home" },
  { label: "All Files", href: `${TEMPLATE_BASE}/files`, icon: FolderOpen, activeOn: "files" },
  { label: "Shared with me", href: `${TEMPLATE_BASE}/shared`, icon: Users, activeOn: "shared" },
  { label: "Starred", href: `${TEMPLATE_BASE}/files#starred`, icon: Star },
  { label: "Trash", href: `${TEMPLATE_BASE}/trash`, icon: Trash2, activeOn: "trash" },
];

const SidebarContext = createContext<{ openSidebar: () => void }>({
  openSidebar: () => {},
});

export function TemplateMenuButton() {
  const { openSidebar } = useContext(SidebarContext);

  return (
    <button
      type="button"
      className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
      onClick={openSidebar}
      aria-label="Open sidebar"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}

export function TemplateChrome({
  active,
  children,
}: {
  active: TemplatePageKey;
  children: ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" role="presentation" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <Link
                href={TEMPLATE_BASE}
                className="font-bold text-lg text-gray-900 no-underline"
                onClick={() => setSidebarOpen(false)}
              >
                CloudDrive
              </Link>
              <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <SidebarContent active={active} onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-72 shrink-0 bg-white border-r border-gray-200 flex-col sticky top-0 h-screen">
        <div className="p-5 border-b border-gray-100">
          <Link href={TEMPLATE_BASE} className="text-xl font-bold text-gray-900 no-underline">
            <Cloud className="inline w-5 h-5 text-blue-500 mr-2" />
            CloudDrive
          </Link>
        </div>
        <SidebarContent active={active} />
      </aside>

      {/* Main Content */}
      <SidebarContext.Provider value={{ openSidebar: () => setSidebarOpen(true) }}>
        <main className="flex-1 min-w-0 flex flex-col">{children}</main>
      </SidebarContext.Provider>

      <TemplateBackButton variant="dark" />
    </div>
  );
}

function SidebarContent({
  active,
  onNavigate,
}: {
  active: TemplatePageKey;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex-1 flex flex-col p-4 overflow-y-auto">
      <nav aria-label="Drive navigation" className="space-y-1 mb-6">
        {NAV_ITEMS.map((item) => {
          const isActive = item.activeOn === active;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm no-underline transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <item.icon className="w-4 h-4" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Storage */}
      <div className="mt-auto pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
          <span>Storage</span>
          <span>{STORAGE.used} GB / {STORAGE.total} GB</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all"
            style={{ width: `${(STORAGE.used / STORAGE.total) * 100}%` }}
          />
        </div>
        <button
          type="button"
          className="mt-3 w-full py-2 text-xs text-blue-600 font-medium border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Upgrade Storage
        </button>
      </div>
    </div>
  );
}
