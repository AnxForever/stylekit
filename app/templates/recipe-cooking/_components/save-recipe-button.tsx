"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";

import { useRecipeChrome } from "./recipe-chrome-state";

export function SaveRecipeButton({ slug, title }: { slug: string; title: string }) {
  const { saved, toggleSave } = useRecipeChrome();
  const isSaved = saved.includes(slug);

  return (
    <button
      onClick={() => toggleSave(slug)}
      className="p-2 hover:bg-gray-100 rounded-lg"
      aria-label={isSaved ? `Remove ${title} from saved recipes` : `Save ${title}`}
      aria-pressed={isSaved}
    >
      {isSaved ? (
        <BookmarkCheck className="w-5 h-5 text-orange-500 fill-orange-500" />
      ) : (
        <Bookmark className="w-5 h-5" />
      )}
    </button>
  );
}
