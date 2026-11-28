import Link from "next/link";
import { ArrowLeft, ChefHat } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { homeHref, recipesHref } from "./_data";

export default function RecipeNotFound() {
  return (
    <TemplateChrome active="home">
      <main className="grid place-items-center px-4 py-24">
        <section className="max-w-md text-center">
          <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center mx-auto mb-6">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <p className="text-xs font-medium tracking-wider text-gray-400 uppercase mb-3">
            404 / Off the menu
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">This recipe left the kitchen.</h1>
          <p className="text-sm text-gray-600 leading-relaxed mb-8">
            The page may have moved, or the dish was never on the shelf. The index is short but
            everything on it is still being cooked.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={homeHref()}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition-shadow hover:shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to CookBook
            </Link>
            <Link
              href={recipesHref()}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Browse all recipes
            </Link>
          </div>
        </section>
      </main>
    </TemplateChrome>
  );
}
