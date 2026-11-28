"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Clock, Search, Star, Users } from "lucide-react";

import { CourseThumb } from "./course-thumb";
import { COURSE_CATEGORIES, COURSES, type CourseCategory } from "../_data";

type CategoryFilter = CourseCategory | "All";

const FILTERS: CategoryFilter[] = ["All", ...COURSE_CATEGORIES];

export function CourseCatalog() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory = category === "All" || course.category === category;
    const matchesQuery =
      normalizedQuery === "" ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.instructor.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses or instructors"
              aria-label="Search courses or instructors"
              className="w-full pl-9 pr-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-200 border border-gray-200"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-gray-100 rounded-lg p-1">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={category === filter}
                onClick={() => setCategory(filter)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  category === filter
                    ? "bg-white shadow-sm text-gray-900"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
          {category === "All" ? "" : ` in ${category}`}
        </p>
        {(category !== "All" || query !== "") && (
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-gray-100 mx-auto mb-4 flex items-center justify-center">
            <Search className="w-6 h-6 text-gray-400" aria-hidden="true" />
          </div>
          <p className="font-semibold">No courses match that search</p>
          <p className="text-sm text-gray-500 mt-1">
            Try a different category, or clear the filters to see the full catalog.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-5 px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Show all courses
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => (
            <Link
              key={course.slug}
              href={`/templates/learning-course/courses/${course.slug}`}
              className="block bg-white rounded-xl border border-gray-100 overflow-hidden transition-all hover:shadow-lg hover:border-gray-200"
            >
              <div className={`h-32 ${course.gradient} relative overflow-hidden`}>
                <CourseThumb category={course.category} />
                <span className="absolute top-3 left-3 px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded text-white text-xs font-medium">
                  {course.category}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded text-white text-xs font-medium">
                  {course.level}
                </span>
              </div>
              <div className="p-5">
                <h2 className="font-semibold mb-1 line-clamp-2">{course.title}</h2>
                <p className="text-xs text-gray-500">{course.instructor}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400 mt-3">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" aria-hidden="true" />
                    {course.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" aria-hidden="true" />
                    {course.students.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {course.duration}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1.5">{course.lessons} lessons</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-600">
                  View course
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
