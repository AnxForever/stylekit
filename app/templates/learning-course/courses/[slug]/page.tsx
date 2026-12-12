import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Check, Clock, Play, Star, Users } from "lucide-react";

import { CourseThumb } from "../../_components/course-thumb";
import { EnrollPanel } from "../../_components/enroll-panel";
import { TemplateChrome } from "../../_components/template-chrome";
import { COURSES, getCourse } from "../../_data";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  return course
    ? { title: `${course.title} — LearnHub`, description: course.summary }
    : { title: "Course not found — LearnHub" };
}

export default async function LearningCourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const relatedCourses = COURSES.filter((entry) => entry.slug !== course.slug);

  return (
    <TemplateChrome active="courses">
      {/* Course hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-8">
        <Link
          href="/templates/learning-course/courses"
          className="text-sm text-gray-500 no-underline transition-colors hover:text-gray-700"
        >
          ← All courses
        </Link>

        <div className="mt-6 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 text-xs font-medium">
                {course.category}
              </span>
              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-xs font-medium">
                {course.level}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mt-4">{course.title}</h1>
            <p className="text-gray-600 leading-relaxed mt-4">{course.summary}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 mt-5">
              <span className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" aria-hidden="true" />
                {course.rating} rating
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4" aria-hidden="true" />
                {course.students.toLocaleString()} learners
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" aria-hidden="true" />
                {course.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                {course.lessons} lessons
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-5">
              Taught by <span className="font-medium text-gray-700">{course.instructor}</span>
            </p>
          </div>

          <div className={`aspect-video rounded-xl ${course.gradient} relative overflow-hidden`}>
            <CourseThumb category={course.category} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-6 h-6 text-white ml-0.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes, curriculum, enrollment */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-6 items-start">
          <div className="space-y-6 min-w-0">
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-semibold text-lg mb-4">What you will learn</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <span className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h2 className="font-semibold text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-500" aria-hidden="true" />
                  Curriculum
                </h2>
                <span className="text-xs text-gray-400">
                  {course.lessons} lessons · {course.duration}
                </span>
              </div>
              <p className="text-xs text-gray-400 mb-4">A sample of the lessons in this course.</p>
              <ol className="space-y-1">
                {course.curriculum.map((lesson, index) => (
                  <li
                    key={lesson.title}
                    className={`flex items-center gap-3 px-3 py-3 rounded-lg ${
                      lesson.current ? "bg-indigo-50 border border-indigo-200" : ""
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[11px] font-semibold ${
                        lesson.completed
                          ? "bg-emerald-500 text-white"
                          : lesson.current
                            ? "bg-indigo-500 text-white"
                            : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {lesson.completed ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <span
                      className={`flex-1 text-sm ${
                        lesson.completed ? "text-gray-400 line-through" : "text-gray-700"
                      }`}
                    >
                      {lesson.title}
                    </span>
                    <span className="text-xs text-gray-400 shrink-0">{lesson.duration}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:sticky lg:top-24">
            <EnrollPanel course={course} />

            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-semibold text-lg mb-4">Instructor</h2>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 font-bold">{course.instructor.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">{course.instructor}</p>
                  <p className="text-xs text-gray-500">{course.instructorTitle}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">{course.instructorBio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related courses */}
      <section className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
          <h2 className="font-semibold text-lg mb-5">More from the catalog</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedCourses.map((related) => (
              <Link
                key={related.slug}
                href={`/templates/learning-course/courses/${related.slug}`}
                className="block bg-white rounded-xl border border-gray-100 overflow-hidden transition-all hover:shadow-lg hover:border-gray-200"
              >
                <div className={`h-24 ${related.gradient} relative overflow-hidden`}>
                  <CourseThumb category={related.category} />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm line-clamp-1">{related.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{related.instructor}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400 mt-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" aria-hidden="true" />
                      {related.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {related.duration}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
