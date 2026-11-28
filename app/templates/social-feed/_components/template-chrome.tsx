"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  Bell,
  Bookmark,
  Home,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import { TemplateBackButton } from "@/components/templates/template-back-button";

import { Avatar } from "./avatar";
import {
  currentProfile,
  initialNotifications,
  profileHref,
  ROUTES,
  suggestedUsers,
  trendId,
  trendingTopics,
  type Notification,
  type PageKey,
} from "../_data";

interface SocialShellState {
  notifications: Notification[];
  unreadCount: number;
  markAllRead: () => void;
  markRead: (id: number) => void;
  followedUsers: Set<string>;
  toggleFollow: (handle: string) => void;
}

const SocialShellContext = createContext<SocialShellState | null>(null);

export function useSocialShell(): SocialShellState {
  const shell = useContext(SocialShellContext);
  if (!shell) {
    throw new Error("useSocialShell must be used inside TemplateChrome.");
  }
  return shell;
}

interface NavItem {
  icon: typeof Home;
  label: string;
  key: PageKey;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { icon: Home, label: "Home", key: "home", href: ROUTES.home },
  { icon: Search, label: "Explore", key: "explore", href: ROUTES.explore },
  {
    icon: Bell,
    label: "Notifications",
    key: "notifications",
    href: ROUTES.notifications,
  },
  { icon: Bookmark, label: "Bookmarks", key: "bookmarks", href: ROUTES.bookmarks },
  { icon: User, label: "Profile", key: "profile", href: profileHref(currentProfile.handle) },
];

const MOBILE_NAV_ITEMS: NavItem[] = [
  { icon: Home, label: "Home", key: "home", href: ROUTES.home },
  { icon: Search, label: "Explore", key: "explore", href: ROUTES.explore },
  { icon: Bell, label: "Alerts", key: "notifications", href: ROUTES.notifications },
  { icon: Bookmark, label: "Saved", key: "bookmarks", href: ROUTES.bookmarks },
  { icon: User, label: "Me", key: "profile", href: profileHref(currentProfile.handle) },
];

const FOLLOWING_BUTTON =
  "bg-white text-gray-900 border border-gray-300 hover:border-red-300 hover:text-red-600";

const FOLLOW_BUTTON = "bg-gray-900 text-white hover:bg-gray-700";

export function TemplateChrome({
  active,
  children,
}: {
  active: PageKey;
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [followedUsers, setFollowedUsers] = useState<Set<string>>(new Set());

  const unreadCount = notifications.filter((notification) => !notification.read).length;

  const toggleFollow = useCallback((handle: string) => {
    setFollowedUsers((prev) => {
      const next = new Set(prev);
      if (next.has(handle)) {
        next.delete(handle);
      } else {
        next.add(handle);
      }
      return next;
    });
  }, []);

  const shell = useMemo<SocialShellState>(
    () => ({
      notifications,
      unreadCount,
      markAllRead: () =>
        setNotifications((prev) => prev.map((item) => ({ ...item, read: true }))),
      markRead: (id: number) =>
        setNotifications((prev) =>
          prev.map((item) => (item.id === id ? { ...item, read: true } : item))
        ),
      followedUsers,
      toggleFollow,
    }),
    [notifications, unreadCount, followedUsers, toggleFollow]
  );

  const showRightSidebar = active === "home" || active === "explore";
  const badge = unreadCount > 0 ? unreadCount : null;

  const focusComposer = () => {
    document.querySelector<HTMLTextAreaElement>("textarea")?.focus();
  };

  return (
    <SocialShellContext.Provider value={shell}>
      <div className="min-h-screen bg-gray-50">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link href={ROUTES.home} className="text-lg font-bold text-blue-500">
            SocialKit
          </Link>
          <Link href={profileHref(currentProfile.handle)} aria-label="Profile">
            <Avatar initials={currentProfile.avatar} className="w-8 h-8 text-xs" />
          </Link>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <nav
              aria-label="Menu"
              className="absolute left-0 top-0 bottom-0 w-72 bg-white p-6 space-y-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Menu</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-1 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active === item.key ? "page" : undefined}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-full text-left transition-colors ${
                      active === item.key
                        ? "font-bold text-gray-900"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <div className="relative">
                      <item.icon className="w-5 h-5" />
                      {item.key === "notifications" && badge && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                          {badge}
                        </span>
                      )}
                    </div>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        )}

        <div className="max-w-7xl mx-auto flex">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:flex flex-col w-64 xl:w-72 shrink-0 sticky top-0 h-screen border-r border-gray-200 bg-white p-4">
            <div className="mb-6 px-3">
              <Link href={ROUTES.home} className="text-xl font-bold text-blue-500">
                SocialKit
              </Link>
            </div>
            <nav aria-label="Primary" className="flex-1 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active === item.key ? "page" : undefined}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-full text-left transition-colors ${
                    active === item.key
                      ? "font-bold text-gray-900 bg-gray-100"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <div className="relative">
                    <item.icon className="w-6 h-6" />
                    {item.key === "notifications" && badge && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[15px]">{item.label}</span>
                </Link>
              ))}
            </nav>
            <Link
              href={ROUTES.home}
              onClick={focusComposer}
              className="block w-full py-3 bg-blue-500 text-white text-center font-bold rounded-full hover:bg-blue-600 transition-colors mt-4"
            >
              New Post
            </Link>
            <Link
              href={profileHref(currentProfile.handle)}
              className="mt-4 px-3 py-3 flex items-center gap-3 hover:bg-gray-100 rounded-full cursor-pointer w-full text-left"
            >
              <Avatar initials={currentProfile.avatar} className="w-10 h-10 text-sm" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{currentProfile.name}</div>
                <div className="text-xs text-gray-500 truncate">{currentProfile.handle}</div>
              </div>
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </Link>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0 border-r border-gray-200 bg-white min-h-screen">
            {children}
          </main>

          {/* Right Sidebar */}
          {showRightSidebar && (
            <aside className="hidden xl:block w-80 shrink-0 p-4 space-y-4 sticky top-0 h-screen overflow-y-auto">
              {active !== "explore" && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-full text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              )}

              <div className="bg-gray-50 rounded-2xl overflow-hidden">
                <h2 className="text-xl font-bold px-4 pt-4 pb-2">Trending</h2>
                {trendingTopics.slice(0, 5).map((topic) => (
                  <Link
                    key={topic.tag}
                    href={`${ROUTES.explore}#${trendId(topic.tag)}`}
                    className="block w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-0.5">
                      <TrendingUp className="w-3 h-3" />
                      {topic.category}
                    </div>
                    <div className="font-bold text-[15px]">{topic.tag}</div>
                    <div className="text-xs text-gray-500">{topic.posts} posts</div>
                  </Link>
                ))}
              </div>

              <div className="bg-gray-50 rounded-2xl overflow-hidden">
                <h2 className="text-xl font-bold px-4 pt-4 pb-2">Who to follow</h2>
                {suggestedUsers.slice(0, 3).map((user) => (
                  <div
                    key={user.handle}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors"
                  >
                    <Link
                      href={profileHref(user.handle)}
                      className="flex items-center gap-3 flex-1 min-w-0"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
                        {user.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm truncate">{user.name}</div>
                        <div className="text-xs text-gray-500 truncate">{user.bio}</div>
                      </div>
                    </Link>
                    <button
                      onClick={() => toggleFollow(user.handle)}
                      aria-pressed={followedUsers.has(user.handle)}
                      className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors shrink-0 ${
                        followedUsers.has(user.handle) ? FOLLOWING_BUTTON : FOLLOW_BUTTON
                      }`}
                    >
                      {followedUsers.has(user.handle) ? "Following" : "Follow"}
                    </button>
                  </div>
                ))}
              </div>

              <div className="px-4 text-xs text-gray-400 space-x-2">
                <span>Part of</span>
                <Link
                  href="/templates"
                  className="text-gray-500 hover:text-blue-500 transition-colors"
                >
                  StyleKit Templates
                </Link>
              </div>
            </aside>
          )}
        </div>

        {/* Mobile Bottom Nav */}
        <nav
          aria-label="Primary"
          className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex items-center justify-around py-2 z-40"
        >
          {MOBILE_NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
              className={`p-3 rounded-full relative ${
                active === item.key ? "text-blue-500" : "text-gray-500"
              }`}
              aria-label={item.label}
            >
              <item.icon className="w-6 h-6" />
              {item.key === "notifications" && badge && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile FAB */}
        {active === "home" && (
          <Link
            href={ROUTES.home}
            onClick={focusComposer}
            className="lg:hidden fixed bottom-20 right-4 w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors z-40"
            aria-label="New post"
          >
            <Plus className="w-6 h-6" />
          </Link>
        )}
      </div>
      <TemplateBackButton variant="social" />
    </SocialShellContext.Provider>
  );
}
