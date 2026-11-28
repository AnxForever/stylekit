import type { Metadata } from "next";

import { RecipeGrid, RecipeSidebar } from "../_components/recipe-browser";
import { TemplateChrome } from "../_components/template-chrome";
import { ALL_RECIPES } from "../_data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "All Recipes — CookBook",
  description: "The full CookBook shelf: every recipe with prep and cook times, servings, and the notes from the kitchen.",
};

export default function RecipeIndexPage() {
  return (
    <TemplateChrome active="recipes">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="flex gap-8">
          <RecipeSidebar />

          <main className="flex-1 min-w-0">
            <section className="mb-10">
              <div className="rounded-2xl border border-orange-100 bg-white p-6 md:p-8">
                <span className="inline-block px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-medium mb-4">
                  Recipe index
                </span>
                <h1 className="text-2xl md:text-3xl font-bold mb-3">Every dish on the shelf</h1>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl">
                  {ALL_RECIPES.length} recipes, each cooked four times before it was written down.
                  Filter by category on the left, or open one to read the full method, the timing,
                  and the notes we keep taped inside the cupboard door.
                </p>
              </div>
            </section>

            <RecipeGrid recipes={ALL_RECIPES} />
          </main>
        </div>
      </div>
    </TemplateChrome>
  );
}
