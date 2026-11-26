"use client";

import { Search } from "lucide-react";

import { CATEGORY_FILTERS, type CategoryFilter } from "../_data";

interface ArticleFiltersProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  query: string;
  onQueryChange: (query: string) => void;
}

export function ArticleFilters({
  activeCategory,
  onCategoryChange,
  query,
  onQueryChange,
}: ArticleFiltersProps) {
  return (
    <div className="border-b border-zinc-200 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Search */}
        <div className="flex items-center justify-between gap-4 py-4 border-b border-zinc-100">
          <p className="hidden sm:block text-[10px] tracking-widest uppercase text-zinc-400">
            Search The Editorial
          </p>
          <div className="relative ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="pl-9 pr-4 py-2 text-xs border border-zinc-200 bg-zinc-50 focus:bg-white focus:border-zinc-400 focus:outline-none transition-colors w-52"
            />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex items-center gap-0 overflow-x-auto">
          {CATEGORY_FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={activeCategory === category}
              className={`px-4 py-3 text-xs tracking-widest uppercase transition-colors whitespace-nowrap border-b-2 ${
                activeCategory === category
                  ? "border-zinc-900 text-zinc-900 font-semibold"
                  : "border-transparent text-zinc-400 hover:text-zinc-700 font-medium"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
