import type { ReactNode } from "react";
import Link from "next/link";
import { BookOpen, Trophy } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { SITE } from "../_data";

type PageKey = "home" | "courses" | "about";

const NAV_ITEMS: Array<{ key: Exclude<PageKey, "home">; label: string; href: string }> = [
  { key: "courses", label: "Courses", href: "/templates/learning-course/courses" },
  { key: "about", label: "About", href: "/templates/learning-course/about" },
];

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa] text-gray-900">
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 md:px-8">
          <Link
            href="/templates/learning-course"
            aria-label={`${SITE.name} home`}
            className="flex items-center gap-3 text-gray-900 no-underline"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
              <BookOpen className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="hidden text-lg font-bold sm:inline">{SITE.name}</span>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={`rounded-md px-2 py-2 text-sm font-medium no-underline transition-colors sm:px-3 ${
                  active === item.key
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-sm text-gray-500 md:flex">
              <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span className="font-medium">{SITE.level}</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100">
              <span className="text-sm font-bold text-indigo-600">{SITE.learnerInitial}</span>
            </div>
          </div>
        </div>
      </header>

      <main id="template-content" tabIndex={-1} className="flex-1">
        {children}
      </main>

      <footer className="mt-12 border-t border-gray-200 px-4 py-10 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-gray-400">
            Copyright 2025 {SITE.name}. Part of{" "}
            <Link href="/templates" className="text-gray-600 transition-colors hover:text-black">
              StyleKit Templates
            </Link>
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="/templates/learning-course/courses" className="transition-colors hover:text-gray-600">
              Courses
            </Link>
            <Link href="/templates/learning-course/about" className="transition-colors hover:text-gray-600">
              About
            </Link>
            <Link
              href="/templates/learning-course/about#contact"
              className="transition-colors hover:text-gray-600"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="modern" />
    </div>
  );
}
