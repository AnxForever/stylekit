import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Mail, MapPin, Star, Users } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  CONTACT_CHANNELS,
  PLATFORM_STATS,
  PLATFORM_STORY,
  SITE,
  TEACHING_PRINCIPLES,
} from "../_data";

export const metadata: Metadata = {
  title: "About — LearnHub",
  description: "How LearnHub builds its courses, who teaches them, and how to reach the team.",
};

export default function LearningCourseAboutPage() {
  return (
    <TemplateChrome active="about">
      {/* Hero */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 mb-3">About {SITE.name}</p>
          <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:items-end">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                A small catalog of courses that respect your working week.
              </h1>
              <p className="text-gray-600 leading-relaxed mt-4 max-w-2xl">{SITE.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-500" aria-hidden="true" />
                {SITE.location}
              </span>
              <span className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" aria-hidden="true" />
                Rated 4.8 by learners
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-500" aria-hidden="true" />
                Open to new instructors
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PLATFORM_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid lg:grid-cols-[0.45fr_0.55fr] gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-3">Our story</p>
            <h2 className="text-2xl font-bold leading-snug">From a shared notes folder to a finished catalog.</h2>
          </div>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            {PLATFORM_STORY.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching approach */}
      <section className="bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-3">Teaching approach</p>
              <h2 className="text-2xl font-bold">Three rules every course follows.</h2>
            </div>
            <Link
              href="/templates/learning-course/courses"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 no-underline transition-colors hover:text-indigo-700"
            >
              See the catalog
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TEACHING_PRINCIPLES.map((principle, index) => (
              <div key={principle.title} className="bg-gray-50 rounded-xl border border-gray-100 p-6">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold">
                  {index + 1}
                </span>
                <h3 className="font-semibold mt-4">{principle.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mt-2">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 md:px-8 py-12 scroll-mt-24">
        <div className="bg-white rounded-xl border border-gray-100 p-6 md:p-8 grid lg:grid-cols-[1fr_1fr] gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-3">Contact</p>
            <h2 className="text-2xl font-bold leading-snug">Questions about a course, or an idea for one?</h2>
            <p className="text-sm text-gray-600 leading-relaxed mt-3">
              Write to the team directly. We answer within two working days, Monday to Friday, and we read
              every note about the lessons.
            </p>
            <Link
              href="/templates/learning-course/courses"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg no-underline transition-colors hover:bg-indigo-700"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Browse the courses
            </Link>
          </div>
          <div className="space-y-3">
            {CONTACT_CHANNELS.map((channel) => (
              <div key={channel.label} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <Mail className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-gray-400">{channel.label}</p>
                  <p className="text-sm font-medium text-gray-700 mt-0.5">{channel.value}</p>
                </div>
              </div>
            ))}
            <p className="text-xs text-gray-400">
              {SITE.location}. Course support is included with every enrollment.
            </p>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
