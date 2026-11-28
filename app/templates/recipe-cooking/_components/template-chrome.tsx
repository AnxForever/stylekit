"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Bookmark, ChefHat, Search, UtensilsCrossed } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import { RecipeCategoryList } from "./category-list";
import { RecipeChromeProvider, useRecipeChrome } from "./recipe-chrome-state";
import { RECIPE_SITE, aboutHref, homeHref, recipesHref } from "../_data";

export type RecipePageKey = "home" | "recipes" | "recipe" | "about";

const NAV_ITEMS: Array<{ key: "recipes" | "about"; label: string; href: string }> = [
  { key: "recipes", label: "All Recipes", href: recipesHref() },
  { key: "about", label: "About", href: aboutHref() },
];

function TemplateHeader({ active }: { active: RecipePageKey }) {
  const [searchQuery, setSearchQuery] = useState("");
  const { saved, menuOpen, setMenuOpen } = useRecipeChrome();
  const isRecipesActive = active === "recipes" || active === "recipe";

  return (
    <header className="border-b border-gray-200/60 bg-white/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href={homeHref()} className="flex items-center gap-3" aria-label={`${RECIPE_SITE.name} home`}>
            <span className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-white" />
            </span>
            <span className="font-bold text-lg">{RECIPE_SITE.name}</span>
          </Link>
          <nav aria-label="Primary" className="hidden sm:flex items-center gap-5 text-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === "recipes" ? isRecipesActive : active === "about";
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "font-medium text-gray-900"
                      : "text-gray-600 hover:text-gray-900 transition-colors"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-64">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm outline-none w-full"
          />
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <UtensilsCrossed className="w-5 h-5" />
          </button>
          <button className="relative p-2" aria-label="Saved recipes">
            <Bookmark className="w-5 h-5" />
            {saved.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                {saved.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ active }: { active: RecipePageKey }) {
  const { menuOpen, setMenuOpen } = useRecipeChrome();
  const showCategories = active === "home" || active === "recipes";
  const isRecipesActive = active === "recipes" || active === "recipe";

  if (!menuOpen) return null;

  return (
    <div className="fixed inset-0 z-40 w-64 bg-white p-6 md:hidden overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold">Menu</h3>
        <button onClick={() => setMenuOpen(false)} className="p-1" aria-label="Close menu">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
      <nav aria-label="Mobile" className="space-y-1">
        <Link
          href={homeHref()}
          aria-current={active === "home" ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
          className={`block px-3 py-2.5 rounded-lg text-sm transition-colors ${
            active === "home" ? "bg-orange-50 text-orange-700 font-medium" : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          Home
        </Link>
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === "recipes" ? isRecipesActive : active === "about";
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive ? "bg-orange-50 text-orange-700 font-medium" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      {showCategories && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Categories</h3>
          <RecipeCategoryList />
        </div>
      )}
    </div>
  );
}

function TemplateFooter() {
  return (
    <footer className="border-t border-gray-200/60 py-10 px-4 md:px-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">
          &copy; 2025 {RECIPE_SITE.name}. Part of{" "}
          <Link href="/templates" className="text-gray-600 hover:text-black transition-colors">
            StyleKit Templates
          </Link>
        </p>
        <div className="flex gap-6 text-sm text-gray-400">
          <Link href={recipesHref()} className="hover:text-gray-600">
            All Recipes
          </Link>
          <Link href={aboutHref()} className="hover:text-gray-600">
            About
          </Link>
          <Link href={`${aboutHref()}#contact`} className="hover:text-gray-600">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function TemplateChrome({ active, children }: { active: RecipePageKey; children: ReactNode }) {
  return (
    <RecipeChromeProvider>
      <div className="min-h-screen bg-[#fffbf7] text-gray-900">
        <TemplateHeader active={active} />
        <MobileMenu active={active} />
        {children}
        <TemplateFooter />
        <TemplateBackButton variant="recipe" />
      </div>
    </RecipeChromeProvider>
  );
}
