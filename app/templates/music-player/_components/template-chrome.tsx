"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Heart,
  Home,
  Library,
  ListMusic,
  Menu,
  Mic2,
  Pause,
  Play,
  Plus,
  Repeat,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from "lucide-react";
import { TemplateBackButton } from "@/components/templates/template-back-button";

import { AlbumArt } from "./album-art";
import { usePlayer } from "./player-context";
import { albumSlug, PLAYLISTS } from "../_data";

const BASE = "/templates/music-player";

export type MusicPageKey = "home" | "library" | "playlists";

const NAV_ITEMS: Array<{ key: MusicPageKey; label: string; href: string; icon: typeof Home }> = [
  { key: "home", label: "Home", href: BASE, icon: Home },
  { key: "library", label: "Your Library", href: `${BASE}/library`, icon: Library },
  { key: "playlists", label: "Playlists", href: `${BASE}/playlists`, icon: ListMusic },
];

export function TemplateChrome({ active, children }: { active: MusicPageKey; children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-white overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/60" role="presentation" onClick={() => setSidebarOpen(false)} />
            <aside className="absolute left-0 top-0 bottom-0 w-72 bg-gray-900 flex flex-col overflow-y-auto">
              <div className="flex items-center justify-between p-4">
                <span className="font-bold text-lg">Library</span>
                <button onClick={() => setSidebarOpen(false)} aria-label="Close">
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <SidebarContent active={active} onNavigate={() => setSidebarOpen(false)} />
            </aside>
          </div>
        )}

        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-60 xl:w-72 shrink-0 bg-gray-900 flex-col sticky top-0 h-full border-r border-gray-800">
          <div className="p-5">
            <Link href={BASE} className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              MusicKit
            </Link>
          </div>
          <SidebarContent active={active} />
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 overflow-y-auto">
          <PageHeader onOpenSidebar={() => setSidebarOpen(true)} />
          {children}
        </main>
      </div>

      <PlayerBar />
      <TemplateBackButton variant="dark" />
    </div>
  );
}

function PageHeader({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  return (
    <div className="sticky top-0 z-20 bg-gray-950/80 backdrop-blur-xl px-4 md:px-6 py-3 flex items-center gap-3">
      <button className="lg:hidden p-2 hover:bg-gray-800 rounded-lg" onClick={onOpenSidebar} aria-label="Open sidebar">
        <Menu className="w-5 h-5" />
      </button>
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="search"
          aria-label="Search songs, artists, albums"
          placeholder="Search songs, artists, albums..."
          className="w-full pl-9 pr-4 py-2 bg-gray-800 rounded-full text-sm text-white outline-none focus:ring-2 focus:ring-green-500/50 placeholder:text-gray-500 transition-all"
        />
      </div>
    </div>
  );
}

function SidebarContent({ active, onNavigate }: { active: MusicPageKey; onNavigate?: () => void }) {
  return (
    <div className="flex-1 flex flex-col p-4 overflow-y-auto">
      <nav className="space-y-1 mb-6">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            onClick={onNavigate}
            aria-current={active === item.key ? "page" : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm no-underline transition-colors ${
              active === item.key
                ? "bg-gray-800 text-white font-medium"
                : "text-gray-400 hover:text-white hover:bg-gray-800/50"
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Playlists</h3>
        <Link href={`${BASE}/playlists`} onClick={onNavigate} aria-label="Browse playlists" className="p-1 text-gray-500 hover:text-white rounded">
          <Plus className="w-4 h-4" />
        </Link>
      </div>

      <div className="space-y-2">
        {PLAYLISTS.map((playlist) => (
          <Link
            key={playlist.slug}
            href={`${BASE}/playlists`}
            onClick={onNavigate}
            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800/50 transition-colors text-left no-underline"
          >
            <AlbumArt id={playlist.name.length} color={playlist.color} className="w-10 h-10 rounded shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-200 truncate">{playlist.name}</p>
              <p className="text-xs text-gray-500">{playlist.tracks} tracks</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function PlayerBar() {
  const { currentTrack, isPlaying, progress, isLiked, toggleLike, togglePlay, skip } = usePlayer();
  const liked = isLiked(currentTrack.id);

  return (
    <div className="bg-gray-900 border-t border-gray-800 px-4 py-3 flex items-center gap-4 z-30">
      {/* Track Info */}
      <div className="flex items-center gap-3 w-48 lg:w-64 shrink-0">
        <Link href={`${BASE}/albums/${albumSlug(currentTrack.album)}`} aria-label={`Open ${currentTrack.album} album`} className="shrink-0">
          <AlbumArt id={currentTrack.id} color={currentTrack.color} className="w-12 h-12 rounded-lg" />
        </Link>
        <div className="min-w-0 hidden sm:block">
          <p className="text-sm font-medium text-white truncate">{currentTrack.title}</p>
          <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
        </div>
        <button onClick={() => toggleLike(currentTrack.id)} aria-label={liked ? "Unlike current track" : "Like current track"} className="hidden sm:block shrink-0">
          <Heart className={`w-4 h-4 ${liked ? "text-green-400 fill-green-400" : "text-gray-500"}`} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col items-center max-w-xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <button className="text-gray-400 hover:text-white transition-colors hidden sm:block" aria-label="Shuffle">
            <Shuffle className="w-4 h-4" />
          </button>
          <button onClick={() => skip(-1)} aria-label="Previous track" className="text-gray-300 hover:text-white transition-colors">
            <SkipBack className="w-5 h-5" />
          </button>
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-gray-900" />
            ) : (
              <Play className="w-4 h-4 text-gray-900 ml-0.5" />
            )}
          </button>
          <button onClick={() => skip(1)} aria-label="Next track" className="text-gray-300 hover:text-white transition-colors">
            <SkipForward className="w-5 h-5" />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors hidden sm:block" aria-label="Repeat">
            <Repeat className="w-4 h-4" />
          </button>
        </div>
        <div className="w-full flex items-center gap-2">
          <span className="text-[10px] text-gray-500 w-8 text-right">1:24</span>
          <div className="flex-1 h-1 bg-gray-700 rounded-full group cursor-pointer">
            <div
              className="h-full bg-white rounded-full relative group-hover:bg-green-400 transition-colors"
              style={{ width: `${progress}%` }}
            >
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
          <span className="text-[10px] text-gray-500 w-8">{currentTrack.duration}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="hidden lg:flex items-center gap-2 w-48 shrink-0 justify-end">
        <button className="text-gray-400 hover:text-white" aria-label="Microphone">
          <Mic2 className="w-4 h-4" />
        </button>
        <Link href={`${BASE}/playlists`} className="text-gray-400 hover:text-white" aria-label="Open playlists">
          <ListMusic className="w-4 h-4" />
        </Link>
        <Volume2 className="w-4 h-4 text-gray-400" />
        <div className="w-24 h-1 bg-gray-700 rounded-full group cursor-pointer">
          <div className="h-full bg-gray-400 rounded-full group-hover:bg-green-400 transition-colors" style={{ width: "70%" }} />
        </div>
      </div>
    </div>
  );
}
