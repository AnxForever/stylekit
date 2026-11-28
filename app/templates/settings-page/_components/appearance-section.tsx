"use client";

import { useState } from "react";
import { Moon, Palette, Sun, type LucideIcon } from "lucide-react";

import { INITIAL_THEME, THEME_OPTIONS, type ThemeValue } from "../_data";

const THEME_ICONS: Record<ThemeValue, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Palette,
};

export function AppearanceSection() {
  const [theme, setTheme] = useState<ThemeValue>(INITIAL_THEME);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
      <h2 className="text-lg font-semibold mb-6">Theme</h2>
      <div className="grid grid-cols-3 gap-4">
        {THEME_OPTIONS.map((opt) => {
          const Icon = THEME_ICONS[opt.value];
          return (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              aria-pressed={theme === opt.value}
              className={`p-4 rounded-xl border-2 text-center transition-all ${
                theme === opt.value
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Icon className={`w-6 h-6 mx-auto mb-2 ${theme === opt.value ? "text-blue-600" : "text-gray-400"}`} />
              <span className="text-sm font-medium">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
