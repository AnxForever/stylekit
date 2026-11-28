import type { Metadata } from "next";

import { CourseCatalog } from "../_components/course-catalog";
import { TemplateChrome } from "../_components/template-chrome";

export const metadata: Metadata = {
  title: "Courses — LearnHub",
  description:
    "Browse the LearnHub catalog: programming, design, data science, and business courses with progress tracking.",
};

export default function LearningCourseCatalogPage() {
  return (
    <TemplateChrome active="courses">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 mb-2">
            Course catalog
          </p>
          <h1 className="text-3xl font-bold">Find your next course</h1>
          <p className="text-sm text-gray-500 mt-2 max-w-2xl">
            Every course is built from short lessons and a project you finish yourself. Filter by subject,
            or search for an instructor you already follow.
          </p>
        </div>

        <CourseCatalog />
      </div>
    </TemplateChrome>
  );
}
