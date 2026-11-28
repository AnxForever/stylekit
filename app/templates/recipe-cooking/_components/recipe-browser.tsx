"use client";

import Link from "next/link";
import { Clock, Heart, Star } from "lucide-react";

import { RecipeCategoryList } from "./category-list";
import { DishIllustration } from "./dish-illustration";
import { useRecipeChrome } from "./recipe-chrome-state";
import { recipeHref, type Recipe } from "../_data";

function difficultyColor(difficulty: string) {
  if (difficulty === "Easy") return "text-green-600 bg-green-50";
  if (difficulty === "Medium") return "text-amber-600 bg-amber-50";
  return "text-red-600 bg-red-50";
}

export function RecipeSidebar() {
  return (
    <aside className="hidden md:block w-52 shrink-0">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Categories
      </h3>
      <RecipeCategoryList />
    </aside>
  );
}

export function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const { activeCategory, saved, toggleSave } = useRecipeChrome();
  const visibleRecipes =
    activeCategory === "All Recipes"
      ? recipes
      : recipes.filter((recipe) => recipe.category === activeCategory);

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">{activeCategory}</h2>
        <span className="text-sm text-gray-500">{visibleRecipes.length} recipes</span>
      </div>
      {visibleRecipes.length === 0 ? (
        <p className="rounded-xl border border-dashed border-gray-200 bg-white px-6 py-12 text-center text-sm text-gray-500">
          Nothing on this shelf yet. Choose another category to keep browsing.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleRecipes.map((recipe) => {
            const isSaved = saved.includes(recipe.slug);
            return (
              <article
                key={recipe.slug}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group relative"
              >
                <Link href={recipeHref(recipe.slug)} className="block">
                  <div className={`aspect-[4/3] ${recipe.gradient} flex items-center justify-center relative`}>
                    <div className="h-full py-3 flex items-center justify-center aspect-square">
                      <DishIllustration dish={recipe.dish} />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-gray-400">{recipe.category}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColor(recipe.difficulty)}`}
                      >
                        {recipe.difficulty}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-3 group-hover:text-orange-600 transition-colors">
                      {recipe.title}
                    </h3>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {recipe.cookTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        {recipe.rating}
                      </span>
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => toggleSave(recipe.slug)}
                  className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors"
                  aria-label={isSaved ? `Remove ${recipe.title} from saved recipes` : `Save ${recipe.title}`}
                  aria-pressed={isSaved}
                >
                  <Heart className={`w-4 h-4 text-white ${isSaved ? "fill-white" : ""}`} />
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
