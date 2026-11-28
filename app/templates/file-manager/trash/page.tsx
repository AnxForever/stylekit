"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, RotateCcw, Trash2, Undo2 } from "lucide-react";

import { FileGlyph } from "../_components/file-visual";
import { TemplateChrome, TemplateMenuButton } from "../_components/template-chrome";
import { BREADCRUMB_ROOT, TEMPLATE_BASE, TRASH_ITEMS, type TrashItem } from "../_data";

export default function FileManagerTrashPage() {
  const [items, setItems] = useState<TrashItem[]>(TRASH_ITEMS);
  const [restoredCount, setRestoredCount] = useState(0);
  const [emptied, setEmptied] = useState(false);

  const restore = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setRestoredCount((count) => count + 1);
  };

  const restoreAll = () => {
    setRestoredCount((count) => count + items.length);
    setItems([]);
  };

  const emptyTrash = () => {
    setItems([]);
    setRestoredCount(0);
    setEmptied(true);
  };

  return (
    <TemplateChrome active="trash">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3 sticky top-0 z-30">
        <TemplateMenuButton />

        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1 text-sm text-gray-500">
          <Link href={TEMPLATE_BASE} className="hover:text-gray-700">
            {BREADCRUMB_ROOT}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-gray-900 font-medium">Trash</span>
        </nav>

        <div className="flex-1" />

        <span className="text-xs text-gray-500">
          {items.length} {items.length === 1 ? "item" : "items"} · kept for 30 days
        </span>
      </header>

      <div className="flex-1 px-4 md:px-6 py-6 space-y-4">
        {restoredCount > 0 && !emptied ? (
          <div role="status" className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            {restoredCount} {restoredCount === 1 ? "item" : "items"} restored to My Drive.
          </div>
        ) : null}

        {items.length > 0 ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={restoreAll}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Undo2 className="w-4 h-4" aria-hidden="true" />
                Restore all
              </button>
              <button
                type="button"
                onClick={emptyTrash}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-red-200 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                Empty trash
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-50 overflow-hidden">
              {items.map((item) => (
                <div key={item.id} className="flex flex-wrap items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                  <FileGlyph type={item.type} size="sm" />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                    <p className="text-xs text-gray-400 truncate">
                      was in {item.location} · deleted {item.deleted}
                    </p>
                  </div>

                  <span className="text-xs text-gray-400">{item.size}</span>

                  <button
                    type="button"
                    onClick={() => restore(item.id)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Restore
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="bg-white border border-dashed border-gray-200 rounded-xl px-6 py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
              <Trash2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="mt-4 text-sm font-medium text-gray-900">
              {emptied ? "Trash is empty" : "Nothing in the trash"}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {emptied
                ? "All deleted items were permanently removed."
                : "Restored items are back in My Drive."}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <Link
                href={TEMPLATE_BASE}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors no-underline"
              >
                Back to My Drive
              </Link>
              <Link
                href={`${TEMPLATE_BASE}/files`}
                className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors no-underline"
              >
                All Files
              </Link>
            </div>
          </div>
        )}
      </div>
    </TemplateChrome>
  );
}
