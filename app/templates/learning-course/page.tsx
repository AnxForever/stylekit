"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  Check,
  ChevronRight,
  Clock,
  FileText,
  GraduationCap,
  Lock,
  Play,
  Star,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

import { CourseThumb } from "./_components/course-thumb";
import { TemplateChrome } from "./_components/template-chrome";
import { BADGES, COURSES, CURRENT_LESSONS, NOTES, type BadgeIcon, type Note } from "./_data";

const BADGE_ICONS: Record<BadgeIcon, LucideIcon> = {
  trophy: Trophy,
  star: Star,
  graduationCap: GraduationCap,
  fileText: FileText,
};

export default function LearningCourseTemplate() {
  const [activeView, setActiveView] = useState<"courses" | "player">("courses");
  const [noteText, setNoteText] = useState("");
  const [userNotes, setUserNotes] = useState<Note[]>(NOTES);
  const [completedLessons, setCompletedLessons] = useState<number[]>([0, 1, 2]);

  const course = COURSES[0];

  const toggleLesson = (index: number) => {
    setCompletedLessons((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const addNote = () => {
    if (!noteText.trim()) return;
    setUserNotes((prev) => [
      { text: noteText, timestamp: `Lesson ${completedLessons.length + 1}, now` },
      ...prev,
    ]);
    setNoteText("");
  };

  return (
    <TemplateChrome active="home">
      {/* View switch */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-center">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              aria-pressed={activeView === "courses"}
              onClick={() => setActiveView("courses")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeView === "courses" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              My Courses
            </button>
            <button
              type="button"
              aria-pressed={activeView === "player"}
              onClick={() => setActiveView("player")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeView === "player" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Current Lesson
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Courses View */}
        {activeView === "courses" && (
          <>
            {/* Course Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {COURSES.map((c, i) => (
                <Link
                  key={c.slug}
                  href={`/templates/learning-course/courses/${c.slug}`}
                  className={`block bg-white rounded-xl border overflow-hidden transition-all hover:shadow-lg ${
                    i === 0 ? "border-indigo-300 shadow-md" : "border-gray-100"
                  }`}
                >
                  <div className={`h-32 ${c.gradient} relative overflow-hidden`}>
                    <CourseThumb category={c.category} />
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded text-white text-xs font-medium">
                      {c.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2">{c.title}</h3>
                    <p className="text-xs text-gray-500 mb-3">{c.instructor}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {c.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {c.students.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: `${c.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-indigo-600">{c.progress}%</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1.5">
                      {c.completed}/{c.lessons} lessons
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Badges */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Achievements
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {BADGES.map((b) => {
                  const BadgeIcon = BADGE_ICONS[b.icon];
                  return (
                    <div
                      key={b.name}
                      className={`p-4 rounded-xl border text-center ${
                        b.earned ? "bg-amber-50 border-amber-200" : "bg-gray-50 border-gray-100 opacity-60"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                        b.earned ? "bg-amber-100" : "bg-gray-100"
                      }`}>
                        <BadgeIcon className={`w-6 h-6 ${b.earned ? "text-amber-600" : "text-gray-400"}`} />
                      </div>
                      <p className="text-sm font-semibold">{b.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{b.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Player View */}
        {activeView === "player" && (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Main: Video + Notes */}
            <div className="flex-1 min-w-0">
              {/* Video Player Placeholder */}
              <div className={`aspect-video rounded-xl ${course.gradient} flex items-center justify-center mb-6 relative overflow-hidden`}>
                <div className="opacity-40">
                  <CourseThumb category={course.category} />
                </div>
                <button
                  type="button"
                  aria-label="Play lesson"
                  className="relative w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Play className="w-8 h-8 text-white ml-1" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
                  <h2 className="text-white font-bold text-lg">{course.title}</h2>
                  <p className="text-white/70 text-sm">{course.instructor}</p>
                </div>
              </div>

              {/* Lesson Info */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
                <h3 className="font-bold text-xl mb-2">
                  Lesson {completedLessons.length + 1}: {CURRENT_LESSONS[3].title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {CURRENT_LESSONS[3].duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    {course.rating}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  In this lesson, we explore mapped types in depth. You will learn how to transform existing types
                  by iterating over their properties, creating powerful type utilities that reduce duplication
                  and improve type safety across your codebase.
                </p>
              </div>

              {/* Notes Section */}
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-500" />
                  My Notes
                </h3>
                <div className="flex gap-3 mb-6">
                  <input
                    type="text"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addNote()}
                    placeholder="Add a note..."
                    className="flex-1 px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-200 border border-gray-200"
                  />
                  <button
                    onClick={addNote}
                    className="px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Save
                  </button>
                </div>
                <div className="space-y-3">
                  {userNotes.map((n, i) => (
                    <div key={i} className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{n.text}</p>
                      <p className="text-xs text-gray-400 mt-1">{n.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Lessons */}
            <aside className="lg:w-80 shrink-0">
              <div className="bg-white border border-gray-100 rounded-xl p-5 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Lessons</h3>
                  <span className="text-xs text-gray-500">
                    {completedLessons.length}/{CURRENT_LESSONS.length}
                  </span>
                </div>
                <div className="space-y-1">
                  {CURRENT_LESSONS.map((lesson, i) => {
                    const done = completedLessons.includes(i);
                    const isCurrent = lesson.current;
                    return (
                      <button
                        key={i}
                        onClick={() => toggleLesson(i)}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-colors ${
                          isCurrent
                            ? "bg-indigo-50 border border-indigo-200"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          done
                            ? "bg-emerald-500 text-white"
                            : isCurrent
                              ? "bg-indigo-500 text-white"
                              : "bg-gray-100 text-gray-400"
                        }`}>
                          {done ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : isCurrent ? (
                            <Play className="w-3 h-3 ml-0.5" />
                          ) : (
                            <Lock className="w-3 h-3" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm truncate ${done ? "text-gray-400 line-through" : "font-medium"}`}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-gray-400">{lesson.duration}</p>
                        </div>
                        {isCurrent && (
                          <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Progress */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Course Progress</span>
                    <span className="text-sm font-bold text-indigo-600">
                      {Math.round((completedLessons.length / CURRENT_LESSONS.length) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all"
                      style={{ width: `${(completedLessons.length / CURRENT_LESSONS.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Certificate */}
                {completedLessons.length === CURRENT_LESSONS.length && (
                  <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-center">
                    <GraduationCap className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-amber-800">Course Complete!</p>
                    <p className="text-xs text-amber-600 mt-1">Certificate unlocked</p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </TemplateChrome>
  );
}
