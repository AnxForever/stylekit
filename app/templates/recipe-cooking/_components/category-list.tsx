"use client";

import { useRecipeChrome } from "./recipe-chrome-state";
import { RECIPE_CATEGORIES } from "../_data";

export function RecipeCategoryList() {
  const { activeCategory, setActiveCategory, setMenuOpen } = useRecipeChrome();

  return (
    <nav aria-label="Recipe categories" className="space-y-1">
      {RECIPE_CATEGORIES.map((category) => (
        <button
          key={category.name}
          type="button"
          onClick={() => {
            setActiveCategory(category.name);
            setMenuOpen(false);
          }}
          aria-pressed={activeCategory === category.name}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
            activeCategory === category.name
              ? "bg-orange-50 text-orange-700 font-medium"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <span>{category.name}</span>
          <span className="text-xs text-gray-400">{category.count}</span>
        </button>
      ))}
    </nav>
  );
}
