import Link from "next/link";
import { Clock, Flame, Star, Users } from "lucide-react";

import { DishIllustration } from "./_components/dish-illustration";
import { RecipeGrid, RecipeSidebar } from "./_components/recipe-browser";
import { TemplateChrome } from "./_components/template-chrome";
import { FEATURED_RECIPE, RECIPES, recipeHref } from "./_data";

export const dynamic = "force-static";

export default function RecipeCookingTemplate() {
  return (
    <TemplateChrome active="home">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="flex gap-8">
          <RecipeSidebar />

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <h1 className="sr-only">CookBook recipes</h1>

            {/* Featured Recipe */}
            <section className="mb-10">
              <Link
                href={recipeHref(FEATURED_RECIPE.slug)}
                className={`relative block rounded-2xl overflow-hidden ${FEATURED_RECIPE.gradient} p-8 md:p-12`}
              >
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm font-medium flex items-center gap-1">
                  <Star className="w-4 h-4 fill-white" />
                  {FEATURED_RECIPE.rating}
                </div>
                <div className="hidden lg:flex absolute inset-y-0 right-8 w-64 items-center justify-center pointer-events-none">
                  <DishIllustration dish={FEATURED_RECIPE.dish} />
                </div>
                <div className="max-w-xl">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium mb-4">
                    Featured Recipe
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    {FEATURED_RECIPE.title}
                  </h2>
                  <p className="text-white/80 text-sm md:text-base mb-6 leading-relaxed">
                    {FEATURED_RECIPE.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {FEATURED_RECIPE.cookTime}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      {FEATURED_RECIPE.servings} servings
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Flame className="w-4 h-4" />
                      {FEATURED_RECIPE.difficulty}
                    </span>
                  </div>
                </div>
              </Link>
            </section>

            {/* Recipe Grid */}
            <RecipeGrid recipes={RECIPES} />
          </main>
        </div>
      </div>
    </TemplateChrome>
  );
}
