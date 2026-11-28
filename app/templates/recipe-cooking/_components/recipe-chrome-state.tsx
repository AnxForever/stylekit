"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface RecipeChromeState {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  saved: string[];
  toggleSave: (slug: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const RecipeChromeContext = createContext<RecipeChromeState | null>(null);

export function RecipeChromeProvider({ children }: { children: ReactNode }) {
  const [activeCategory, setActiveCategory] = useState("All Recipes");
  const [saved, setSaved] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleSave = (slug: string) => {
    setSaved((prev) => (prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]));
  };

  return (
    <RecipeChromeContext.Provider
      value={{ activeCategory, setActiveCategory, saved, toggleSave, menuOpen, setMenuOpen }}
    >
      {children}
    </RecipeChromeContext.Provider>
  );
}

export function useRecipeChrome(): RecipeChromeState {
  const value = useContext(RecipeChromeContext);
  if (!value) {
    throw new Error("useRecipeChrome must be used inside TemplateChrome.");
  }
  return value;
}
