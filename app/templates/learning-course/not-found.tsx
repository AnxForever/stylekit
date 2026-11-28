import Link from "next/link";
import { BookOpen } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";

export default function LearningCourseNotFound() {
  return (
    <TemplateChrome active="home">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 mx-auto flex items-center justify-center">
          <BookOpen className="w-8 h-8 text-indigo-600" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 mt-6">
          404 / Page not found
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mt-3">This page is not in the syllabus.</h1>
        <p className="text-gray-500 mt-3 max-w-md mx-auto leading-relaxed">
          The course or lesson you were looking for may have moved, or the link was never part of this
          catalog.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/templates/learning-course"
            className="px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg no-underline transition-colors hover:bg-indigo-700"
          >
            Back to my courses
          </Link>
          <Link
            href="/templates/learning-course/courses"
            className="px-4 py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg no-underline transition-colors hover:bg-gray-50"
          >
            Browse the catalog
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}
