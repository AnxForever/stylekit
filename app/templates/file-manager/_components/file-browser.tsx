"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Download,
  Grid3X3,
  LayoutList,
  MoreVertical,
  Plus,
  Search,
  Share2,
  Star,
  Upload,
  Users,
} from "lucide-react";

import { FileGlyph } from "./file-visual";
import { TemplateMenuButton } from "./template-chrome";
import { BREADCRUMB_ROOT, FILE_ITEMS, TEMPLATE_BASE, type FileItem, type ViewMode } from "../_data";

const QUICK_ACTIONS = [
  { icon: Plus, label: "New Folder", color: "text-blue-600 bg-blue-50 border-blue-200" },
  { icon: Upload, label: "Upload File", color: "text-green-600 bg-green-50 border-green-200" },
  { icon: Share2, label: "Share", color: "text-purple-600 bg-purple-50 border-purple-200" },
];

export function FileBrowser({ variant }: { variant: "drive" | "files" }) {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [fileList, setFileList] = useState<FileItem[]>(FILE_ITEMS);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const toggleStar = (id: number) => {
    setFileList((prev) =>
      prev.map((f) => (f.id === id ? { ...f, starred: !f.starred } : f))
    );
  };

  const toggleShared = (id: number) => {
    setFileList((prev) =>
      prev.map((f) => (f.id === id ? { ...f, shared: !f.shared } : f))
    );
  };

  const filtered = fileList.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const selected = variant === "files" ? fileList.find((f) => f.id === selectedId) : undefined;
  const selectable = variant === "files";
  const starred = fileList.filter((f) => f.starred);

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3 sticky top-0 z-30">
        <TemplateMenuButton />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1 text-sm text-gray-500">
          <Link href={TEMPLATE_BASE} className="hover:text-gray-700">
            {BREADCRUMB_ROOT}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-gray-900 font-medium">All Files</span>
        </nav>

        <div className="flex-1" />

        {/* Search */}
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
          <input
            type="text"
            aria-label="Search files"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 border border-transparent rounded-lg focus:bg-white focus:border-blue-300 focus:outline-none transition-all"
          />
        </div>

        {/* View Toggle */}
        <div className="hidden sm:flex items-center bg-gray-100 rounded-lg p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded-md transition-colors ${viewMode === "list" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
            aria-label="List view"
            aria-pressed={viewMode === "list"}
          >
            <LayoutList className="w-4 h-4" />
          </button>
        </div>

        <button type="button" className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors">
          <Upload className="w-4 h-4" />
          <span className="hidden sm:inline">Upload</span>
        </button>
      </header>

      {/* Quick Actions (drive) or Selection Summary (files) */}
      {variant === "drive" ? (
        <div className="px-4 md:px-6 py-4 flex gap-3 overflow-x-auto">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.label}
              type="button"
              className={`flex items-center gap-2 px-4 py-2 text-sm border rounded-lg shrink-0 hover:shadow-sm transition-all ${action.color}`}
            >
              <action.icon className="w-4 h-4" aria-hidden="true" />
              {action.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="px-4 md:px-6 py-4 flex flex-wrap items-center gap-3 min-h-[68px]">
          {selected ? (
            <>
              <FileGlyph type={selected.type} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{selected.name}</p>
                <p className="text-xs text-gray-400">
                  {selected.type === "folder" ? "Folder" : (selected.size ?? "--")} · Modified {selected.modified}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleStar(selected.id)}
                  aria-label={selected.starred ? "Remove from starred" : "Add to starred"}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <Star className={`w-4 h-4 ${selected.starred ? "text-yellow-500 fill-yellow-500" : "text-gray-400"}`} />
                </button>
                <button
                  type="button"
                  onClick={() => toggleShared(selected.id)}
                  aria-label={selected.shared ? "Stop sharing" : "Share file"}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <Share2 className={`w-4 h-4 ${selected.shared ? "text-blue-500" : "text-gray-400"}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="px-3 py-1.5 text-xs font-medium text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Clear
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-gray-500">
              {filtered.length} items · Select a file to see its details
            </p>
          )}
        </div>
      )}

      {/* Starred shortcut strip (target of the sidebar Starred link) */}
      {variant === "files" && starred.length > 0 ? (
        <section id="starred" aria-labelledby="starred-heading" className="px-4 md:px-6 pt-4 scroll-mt-20">
          <h2 id="starred-heading" className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Starred
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {starred.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() => setSelectedId(file.id)}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 shrink-0 hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" aria-hidden="true" />
                <span className="truncate max-w-[180px]">{file.name}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {/* File List */}
      <div className="flex-1 px-4 md:px-6 pb-8">
        {filtered.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 rounded-xl px-6 py-16 text-center">
            <p className="text-sm font-medium text-gray-900">No files match &ldquo;{searchQuery}&rdquo;</p>
            <p className="mt-1 text-xs text-gray-400">Try a different file name or clear the search.</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filtered.map((file) => {
              const isSelected = selectable && file.id === selectedId;
              return (
                <div
                  key={file.id}
                  className={`group bg-white border rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer ${
                    isSelected ? "border-blue-400 ring-2 ring-blue-200" : "border-gray-200"
                  }`}
                  onClick={selectable ? () => setSelectedId(isSelected ? null : file.id) : undefined}
                >
                  <div className="flex items-start justify-between mb-3">
                    <FileGlyph type={file.type} />
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); toggleStar(file.id); }}
                        aria-label={file.starred ? "Remove from starred" : "Add to starred"}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Star className={`w-3.5 h-3.5 ${file.starred ? "text-yellow-500 fill-yellow-500" : "text-gray-400"}`} />
                      </button>
                      <button type="button" aria-label={`More options for ${file.name}`} className="p-1 hover:bg-gray-100 rounded">
                        <MoreVertical className="w-3.5 h-3.5 text-gray-400" />
                      </button>
                    </div>
                  </div>
                  {selectable ? (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setSelectedId(isSelected ? null : file.id); }}
                      aria-pressed={isSelected}
                      className="block w-full text-left text-sm font-medium text-gray-900 truncate mb-1"
                    >
                      {file.name}
                    </button>
                  ) : (
                    <p className="text-sm font-medium text-gray-900 truncate mb-1">{file.name}</p>
                  )}
                  <p className="text-xs text-gray-400">{file.size || "--"}</p>
                  {file.shared && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-blue-500">
                      <Users className="w-3 h-3" aria-hidden="true" />
                      Shared
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Size</th>
                  <th className="px-4 py-3 font-medium hidden md:table-cell">Modified</th>
                  <th className="px-4 py-3 font-medium w-20"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((file) => {
                  const isSelected = selectable && file.id === selectedId;
                  return (
                    <tr
                      key={file.id}
                      className={`border-b border-gray-50 cursor-pointer group transition-colors ${
                        isSelected ? "bg-blue-50/60" : "hover:bg-gray-50"
                      }`}
                      onClick={selectable ? () => setSelectedId(isSelected ? null : file.id) : undefined}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <FileGlyph type={file.type} size="sm" />
                          <div className="min-w-0">
                            <span className="text-sm font-medium text-gray-900 truncate block">
                              {selectable ? (
                                <button
                                  type="button"
                                  onClick={(e) => { e.stopPropagation(); setSelectedId(isSelected ? null : file.id); }}
                                  aria-pressed={isSelected}
                                  className="w-full text-left truncate"
                                >
                                  {file.name}
                                </button>
                              ) : (
                                file.name
                              )}
                            </span>
                            {file.shared && (
                              <span className="text-xs text-blue-500 flex items-center gap-1 mt-0.5">
                                <Users className="w-3 h-3" aria-hidden="true" />
                                Shared
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500 hidden sm:table-cell">{file.size || "--"}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{file.modified}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); toggleStar(file.id); }}
                            aria-label={file.starred ? "Remove from starred" : "Add to starred"}
                            className="p-1 hover:bg-gray-200 rounded"
                          >
                            <Star className={`w-3.5 h-3.5 ${file.starred ? "text-yellow-500 fill-yellow-500" : "text-gray-400"}`} />
                          </button>
                          <button type="button" aria-label={`Download ${file.name}`} className="p-1 hover:bg-gray-200 rounded">
                            <Download className="w-3.5 h-3.5 text-gray-400" />
                          </button>
                          <button type="button" aria-label={`More options for ${file.name}`} className="p-1 hover:bg-gray-200 rounded">
                            <MoreVertical className="w-3.5 h-3.5 text-gray-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
