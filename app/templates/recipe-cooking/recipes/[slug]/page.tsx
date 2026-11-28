import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Flame,
  Lightbulb,
  Star,
  Timer,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import { DishIllustration } from "../../_components/dish-illustration";
import { SaveRecipeButton } from "../../_components/save-recipe-button";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  ALL_RECIPES,
  RECIPE_SITE,
  getRecipe,
  recipeHref,
  recipesHref,
} from "../../_data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ALL_RECIPES.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) {
    return { title: `Recipe not found — ${RECIPE_SITE.name}` };
  }
  return {
    title: `${recipe.title} — ${RECIPE_SITE.name}`,
    description: recipe.description,
  };
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  const recipeIndex = ALL_RECIPES.findIndex((entry) => entry.slug === recipe.slug);
  const previousRecipe = recipeIndex > 0 ? ALL_RECIPES[recipeIndex - 1] : undefined;
  const nextRecipe =
    recipeIndex < ALL_RECIPES.length - 1 ? ALL_RECIPES[recipeIndex + 1] : undefined;

  return (
    <TemplateChrome active="recipe">
      <article className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        <Link
          href={recipesHref()}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to recipes
        </Link>

        <div
          className={`rounded-2xl overflow-hidden ${recipe.gradient} h-48 md:h-64 flex items-center justify-center mb-8`}
        >
          <div className="h-full py-4 flex items-center justify-center aspect-square">
            <DishIllustration dish={recipe.dish} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h1 className="text-2xl md:text-3xl font-bold">{recipe.title}</h1>
          <SaveRecipeButton slug={recipe.slug} title={recipe.title} />
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs text-gray-400">{recipe.category}</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-medium text-amber-600 bg-amber-50">
            {recipe.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-white border border-gray-100 text-gray-500">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            {recipe.rating} ({recipe.reviews} reviews)
          </span>
        </div>

        <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6">{recipe.description}</p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500 border-y border-gray-200/60 py-4 mb-8">
          <span className="flex items-center gap-1.5">
            <Timer className="w-4 h-4 text-orange-500" />
            Prep {recipe.prepTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-orange-500" />
            Cook {recipe.cookTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-orange-500" />
            {recipe.servings} servings
          </span>
          <span className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-orange-500" />
            {recipe.difficulty}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-orange-500" />
              Ingredients
            </h3>
            <ul className="space-y-2.5">
              {recipe.ingredients.map((ingredient) => (
                <li
                  key={ingredient}
                  className="flex items-center gap-3 text-sm text-gray-700"
                >
                  <div className="w-2 h-2 bg-orange-400 rounded-full shrink-0" />
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              Instructions
            </h3>
            <ol className="space-y-4">
              {recipe.steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-gray-700">
                  <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <section className="mt-10 rounded-2xl bg-orange-50/70 border border-orange-100 p-6 md:p-8">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-orange-500" />
            Kitchen tips
          </h2>
          <ul className="space-y-3">
            {recipe.tips.map((tip) => (
              <li key={tip} className="flex gap-3 text-sm text-gray-700 leading-relaxed">
                <div className="w-2 h-2 bg-orange-400 rounded-full shrink-0 mt-2" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="Recipe navigation" className="mt-10 grid gap-4 sm:grid-cols-2">
          {previousRecipe ? (
            <Link
              href={recipeHref(previousRecipe.slug)}
              className="block rounded-xl border border-gray-100 bg-white p-5 hover:shadow-lg transition-shadow"
            >
              <span className="flex items-center gap-1.5 text-xs text-gray-400">
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous recipe
              </span>
              <span className="mt-2 block font-semibold text-gray-900">{previousRecipe.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {nextRecipe ? (
            <Link
              href={recipeHref(nextRecipe.slug)}
              className="block rounded-xl border border-gray-100 bg-white p-5 text-right hover:shadow-lg transition-shadow"
            >
              <span className="block text-xs text-gray-400">Next recipe</span>
              <span className="mt-2 block font-semibold text-gray-900">{nextRecipe.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </TemplateChrome>
  );
}
