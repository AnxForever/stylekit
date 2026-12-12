"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock, GraduationCap, Users } from "lucide-react";

import type { Course } from "../_data";

export function EnrollPanel({ course }: { course: Course }) {
  const [enrolled, setEnrolled] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Enrollment</p>
      <div className="flex items-baseline gap-2 mt-2">
        <span className="text-2xl font-bold">Free</span>
        <span className="text-sm text-gray-400">for members</span>
      </div>

      <ul className="mt-5 space-y-2.5 text-sm text-gray-600">
        <li className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-500" aria-hidden="true" />
          {course.lessons} lessons, {course.duration}
        </li>
        <li className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-indigo-500" aria-hidden="true" />
          Certificate on completion
        </li>
        <li className="flex items-center gap-2">
          <Users className="w-4 h-4 text-indigo-500" aria-hidden="true" />
          {course.students.toLocaleString()} learners enrolled
        </li>
      </ul>

      <button
        type="button"
        onClick={() => setEnrolled(true)}
        className={`mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
          enrolled
            ? "bg-emerald-600 text-white hover:bg-emerald-700"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {enrolled ? (
          <>
            <Check className="w-4 h-4" aria-hidden="true" />
            You are enrolled
          </>
        ) : (
          "Enroll now"
        )}
      </button>

      <p aria-live="polite" className="text-xs text-gray-400 mt-3 text-center">
        {enrolled
          ? "Your seat is saved for this session. Pick up where you left off on the dashboard."
          : "No card required. Cancel any time."}
      </p>

      {enrolled && (
        <Link
          href="/templates/learning-course"
          className="mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Go to my courses
        </Link>
      )}
    </div>
  );
}
