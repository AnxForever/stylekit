import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Flame, Users } from "lucide-react";

import { JoinForm } from "../../_components/join-form";
import { ProgramIcon } from "../../_components/program-icon";
import { TemplateChrome } from "../../_components/template-chrome";
import {
  FITNESS_PROGRAMS,
  FITNESS_SITE,
  formatPrice,
  getFitnessCoach,
  getFitnessProgram,
  intensityColor,
} from "../../_data";

export function generateStaticParams() {
  return FITNESS_PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getFitnessProgram(slug);

  if (!program) {
    return { title: "Program not found - FitPulse" };
  }

  return {
    title: `${program.name} - FitPulse`,
    description: program.summary,
  };
}

export default async function FitnessProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getFitnessProgram(slug);
  if (!program) notFound();

  const coach = getFitnessCoach(program.coachSlug);
  const otherPrograms = FITNESS_PROGRAMS.filter((entry) => entry.slug !== program.slug).slice(0, 3);

  return (
    <TemplateChrome active="programs">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <Link
          href="/templates/fitness-health/programs"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All programs
        </Link>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center">
                <ProgramIcon
                  type={program.type}
                  className="w-5 h-5 text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm font-medium text-emerald-400">
                {program.type} / {program.duration} / {program.level}
              </p>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{program.name}</h1>
            <p className="text-lg text-gray-300 leading-8 mb-5">{program.summary}</p>
            <p className="text-gray-400 leading-7 mb-8">{program.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Sessions</p>
                <p className="font-semibold">{program.schedule.length} / week</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Intensity</p>
                <p className="font-semibold">{program.intensity}</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Per session</p>
                <p className="font-semibold flex items-center gap-1">
                  <Flame className="w-4 h-4 text-orange-400" aria-hidden="true" />
                  {program.calories} cal
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Coach</p>
                <p className="font-semibold truncate">{coach ? coach.name : "Studio coach"}</p>
              </div>
            </div>

            <h2 className="text-xl font-semibold mb-4">What you get out of it</h2>
            <ul className="space-y-3">
              {program.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 text-sm text-gray-400 leading-6">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                  {outcome}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 lg:sticky lg:top-24">
              <div className="flex items-end gap-2 mb-1">
                <span className="text-4xl font-bold">{formatPrice(program.price)}</span>
                <span className="text-sm text-gray-500 pb-1">/ month</span>
              </div>
              <p className="text-sm text-gray-500 mb-5">
                or {formatPrice(program.dropIn)} for a single drop-in session
              </p>

              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Included
              </p>
              <ul className="space-y-2 mb-6">
                {program.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-400 leading-6">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#join"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-emerald-400"
              >
                Request a spot
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-gray-500 text-center">
                Held for 48 hours. No payment online.
              </p>
            </div>
          </aside>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-12">
          <section aria-labelledby="schedule-heading" className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 id="schedule-heading" className="text-xl font-semibold flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                Weekly schedule
              </h2>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${intensityColor(program.intensity)}`}>
                {program.intensity} intensity
              </span>
            </div>
            <div>
              {program.schedule.map((session) => (
                <div
                  key={`${session.day}-${session.time}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 border-b border-gray-800 last:border-b-0"
                >
                  <div>
                    <p className="font-medium text-sm">
                      {session.day}
                      <span className="text-gray-500 font-normal"> / {session.time}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{session.focus}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {session.duration}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-gray-500 flex items-center gap-2">
              <Users className="w-4 h-4" aria-hidden="true" />
              Groups are capped at six. Missed sessions can be made up in an open gym slot.
            </p>
          </section>

          {coach ? (
            <section aria-labelledby="coach-heading" className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 id="coach-heading" className="text-xl font-semibold mb-5">Your coach</h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <span className="text-emerald-400 font-bold">{coach.initials}</span>
                </div>
                <div>
                  <p className="font-semibold">{coach.name}</p>
                  <p className="text-xs text-gray-500">{coach.role}</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-6 mb-4">{coach.bio}</p>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                Certifications
              </p>
              <ul className="space-y-1">
                {coach.certifications.map((certification) => (
                  <li key={certification} className="text-xs text-gray-500">
                    {certification}
                  </li>
                ))}
              </ul>
              <Link
                href="/templates/fitness-health/about"
                className="mt-5 inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Meet the team
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </section>
          ) : null}
        </div>

        <section id="join" aria-labelledby="join-heading" className="mt-12 scroll-mt-24">
          <h2 id="join-heading" className="text-xl font-semibold mb-4">
            Request a spot in {program.name}
          </h2>
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
            <JoinForm programName={program.name} price={program.price} dropIn={program.dropIn} />
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Before you come in</h3>
              <ul className="space-y-3 text-sm text-gray-400 leading-6">
                <li>Arrive ten minutes early for a warm-up and a quick check-in with the coach.</li>
                <li>Wear shoes you can lift and run in; the studio has lockers, towels, and showers.</li>
                <li>If an injury is still healing, mention it in the form and the coach will adapt the session.</li>
              </ul>
              <div className="mt-6 pt-5 border-t border-gray-800">
                <p className="text-xs text-gray-500 mb-1">Program length</p>
                <p className="text-sm font-medium">{program.duration}</p>
                <p className="text-xs text-gray-500 mt-4 mb-1">Studio hours</p>
                <p className="text-sm font-medium leading-6">{FITNESS_SITE.hours}</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="other-programs-heading" className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <h2 id="other-programs-heading" className="text-xl font-semibold">Other programs</h2>
            <Link
              href="/templates/fitness-health/programs"
              className="flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              See all
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherPrograms.map((entry) => (
              <Link
                key={entry.slug}
                href={`/templates/fitness-health/programs/${entry.slug}`}
                className="group bg-gray-900 border border-gray-800 rounded-xl p-5 transition-colors hover:border-emerald-500/40"
              >
                <p className="text-xs text-gray-500 mb-2">
                  {entry.type} / {entry.duration}
                </p>
                <p className="font-semibold mb-3 transition-colors group-hover:text-emerald-400">
                  {entry.name}
                </p>
                <p className="text-sm text-gray-400 leading-6">{entry.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
