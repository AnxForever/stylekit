import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChefHat, Clock, Mail, MapPin } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ABOUT_STORY,
  KITCHEN_PRINCIPLES,
  RECIPE_SITE,
  recipesHref,
} from "../_data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `About — ${RECIPE_SITE.name}`,
  description: "How CookBook started, the three rules the kitchen cooks by, and how to get in touch.",
};

export default function AboutPage() {
  return (
    <TemplateChrome active="about">
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        <section className="rounded-2xl border border-orange-100 bg-white p-6 md:p-10 mb-10">
          <span className="inline-block px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-medium mb-4">
            {ABOUT_STORY.eyebrow}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{ABOUT_STORY.heading}</h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl">
            {ABOUT_STORY.lead}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-orange-500" />
            How the notebook became a kitchen
          </h2>
          <div className="space-y-5">
            {ABOUT_STORY.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm md:text-base text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-5">Kitchen principles</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {KITCHEN_PRINCIPLES.map((principle, index) => (
              <div
                key={principle.title}
                className="bg-white rounded-xl border border-gray-100 p-5"
              >
                <span className="text-xs text-gray-400">0{index + 1}</span>
                <h3 className="font-semibold mt-2 mb-2">{principle.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{principle.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
            <h2 className="text-xl font-bold mb-2">Come by the kitchen</h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-2xl mb-6">
              {RECIPE_SITE.contact.note}
            </p>
            <div className="grid gap-4 sm:grid-cols-3 text-sm text-gray-700">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <span>{RECIPE_SITE.contact.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <span>{RECIPE_SITE.contact.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <span>{RECIPE_SITE.contact.hours}</span>
              </div>
            </div>
            <Link
              href={recipesHref()}
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
            >
              Browse the recipes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </TemplateChrome>
  );
}
