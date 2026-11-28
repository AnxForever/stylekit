"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Plus, Share2, Star, Users } from "lucide-react";

import { FileGlyph } from "../_components/file-visual";
import { TemplateChrome, TemplateMenuButton } from "../_components/template-chrome";
import { BREADCRUMB_ROOT, SHARED_FILES, SHARED_PEOPLE, TEMPLATE_BASE, type SharedFile } from "../_data";

export default function FileManagerSharedPage() {
  const [files, setFiles] = useState<SharedFile[]>(SHARED_FILES);
  const [addedIds, setAddedIds] = useState<number[]>([]);

  const toggleStar = (id: number) => {
    setFiles((prev) =>
      prev.map((file) => (file.id === id ? { ...file, starred: !file.starred } : file))
    );
  };

  const toggleAdded = (id: number) => {
    setAddedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <TemplateChrome active="shared">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3 sticky top-0 z-30">
        <TemplateMenuButton />

        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1 text-sm text-gray-500">
          <Link href={TEMPLATE_BASE} className="hover:text-gray-700">
            {BREADCRUMB_ROOT}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-gray-900 font-medium">Shared with me</span>
        </nav>

        <div className="flex-1" />

        <span className="flex items-center gap-2 text-xs text-gray-500">
          <Users className="w-4 h-4 text-gray-400" aria-hidden="true" />
          {files.length} files from {SHARED_PEOPLE.length} people
        </span>
      </header>

      <div className="flex-1 px-4 md:px-6 py-6 space-y-8">
        {/* People */}
        <section aria-labelledby="shared-people-heading">
          <h2 id="shared-people-heading" className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
            People sharing with you
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {SHARED_PEOPLE.map((person) => (
              <div key={person.email} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
                <span className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold ${person.tone}`}>
                  {person.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{person.name}</p>
                  <p className="text-xs text-gray-400 truncate">{person.email}</p>
                </div>
                <span className="ml-auto text-xs text-gray-400 shrink-0">
                  {person.fileCount} {person.fileCount === 1 ? "file" : "files"}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Shared files */}
        <section aria-labelledby="shared-files-heading">
          <div className="flex items-center justify-between mb-3">
            <h2 id="shared-files-heading" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Shared with me
            </h2>
            <Link
              href={`${TEMPLATE_BASE}/files`}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 no-underline"
            >
              Open in All Files
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-50 overflow-hidden">
            {files.map((file) => {
              const isAdded = addedIds.includes(file.id);

              return (
                <div key={file.id} className="flex flex-wrap items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <FileGlyph type={file.type} size="sm" />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                    <p className="text-xs text-gray-400 truncate">
                      {file.owner} · {file.ownerEmail} · Shared {file.sharedOn}
                    </p>
                  </div>

                  <span className="text-xs text-gray-400 hidden sm:inline">{file.size ?? "--"}</span>

                  <span
                    className={`text-[11px] font-medium px-2 py-1 rounded-md ${
                      file.permission === "Can edit"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {file.permission}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleStar(file.id)}
                      aria-label={file.starred ? "Remove from starred" : "Add to starred"}
                      className="p-1.5 hover:bg-gray-200 rounded"
                    >
                      <Star className={`w-3.5 h-3.5 ${file.starred ? "text-yellow-500 fill-yellow-500" : "text-gray-400"}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleAdded(file.id)}
                      aria-pressed={isAdded}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        isAdded
                          ? "bg-green-50 border-green-200 text-green-700"
                          : "bg-white border-gray-200 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {isAdded ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Plus className="w-3.5 h-3.5" aria-hidden="true" />}
                      {isAdded ? "Added" : "Add to My Drive"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-3 flex items-center gap-2 text-xs text-gray-400">
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            Files shared with you appear here. Permissions are managed by their owners.
          </p>
        </section>
      </div>
    </TemplateChrome>
  );
}
