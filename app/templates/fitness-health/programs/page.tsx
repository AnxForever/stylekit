import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Users } from "lucide-react";

import { ProgramIcon } from "../_components/program-icon";
import { TemplateChrome } from "../_components/template-chrome";
import {
  FITNESS_PROGRAMS,
  FITNESS_SITE,
  formatPrice,
  getFitnessCoach,
  intensityColor,
} from "../_data";

export const metadata: Metadata = {
  title: "Training Programs - FitPulse",
  description:
    "Six coached programs for strength, endurance, and mobility. Small groups, written sessions, and a weekly schedule you can keep.",
};

const PROGRAM_FACTS = [
  { label: "Programs", value: String(FITNESS_PROGRAMS.length) },
  { label: "Coaches", value: "3" },
  { label: "Group size", value: "6 max" },
  { label: "Reviews", value: "Every 4 weeks" },
];

export default function FitnessProgramsPage() {
  return (
    <TemplateChrome active="programs">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <p className="text-sm font-medium text-emerald-400 mb-3">Training programs</p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Pick the program. We write the week.
        </h1>
        <p className="max-w-2xl text-gray-400 leading-7 mb-8">
          Every program below runs in small groups on the studio floor, with sessions written in
          advance and reviewed every four weeks. Prices are monthly; drop-in spots are available
          when a session has room.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {PROGRAM_FACTS.map((fact) => (
            <div key={fact.label} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="text-2xl font-bold mb-1">{fact.value}</p>
              <p className="text-sm text-gray-500">{fact.label}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {FITNESS_PROGRAMS.map((program) => {
            const coach = getFitnessCoach(program.coachSlug);
            return (
              <Link
                key={program.slug}
                href={`/templates/fitness-health/programs/${program.slug}`}
                className="group flex flex-col bg-gray-900 border border-gray-800 rounded-xl p-6 transition-colors hover:border-emerald-500/40"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center">
                    <ProgramIcon
                      type={program.type}
                      className="w-5 h-5 text-emerald-400"
                      aria-hidden="true"
                    />
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${intensityColor(program.intensity)}`}>
                    {program.intensity}
                  </span>
                </div>

                <h2 className="text-lg font-semibold mb-1 transition-colors group-hover:text-emerald-400">
                  {program.name}
                </h2>
                <p className="text-xs text-gray-500 mb-4">
                  {program.type} / {program.level} / {program.duration}
                </p>
                <p className="text-sm text-gray-400 leading-6 mb-5">{program.summary}</p>

                <div className="mt-auto space-y-2 text-sm text-gray-400">
                  <p className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-gray-500" aria-hidden="true" />
                    {program.schedule.length} sessions / week
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" aria-hidden="true" />
                    {coach ? coach.name : "Studio coach"}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-800 flex items-center justify-between">
                  <span className="font-semibold text-emerald-400">
                    {formatPrice(program.price)}
                    <span className="text-xs font-normal text-gray-500"> /mo</span>
                  </span>
                  <span className="flex items-center gap-1 text-sm text-gray-400 transition-colors group-hover:text-white">
                    View program
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <section className="mt-12 bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">Not sure where to start?</h2>
            <p className="text-sm text-gray-400 leading-6 max-w-xl">
              The first session is a movement assessment with {FITNESS_SITE.name}. You leave with a
              program recommendation and a schedule that fits your week.
            </p>
          </div>
          <Link
            href="/templates/fitness-health/about#contact"
            className="inline-flex items-center justify-center gap-2 shrink-0 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-emerald-400"
          >
            Book an assessment
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </TemplateChrome>
  );
}
