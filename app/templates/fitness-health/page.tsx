"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Dumbbell, Flame, Target, TrendingUp, X } from "lucide-react";

import { ProgramIcon } from "./_components/program-icon";
import { TemplateChrome } from "./_components/template-chrome";
import {
  FITNESS_ACHIEVEMENTS,
  FITNESS_CALORIES,
  FITNESS_EXERCISES,
  FITNESS_GOALS,
  FITNESS_HEART_RATE,
  FITNESS_MACROS,
  FITNESS_MEALS,
  FITNESS_PERIODS,
  FITNESS_PROGRAMS,
  FITNESS_STATS,
  FITNESS_WATER,
  FITNESS_WEEKLY,
  FITNESS_WORKOUTS,
  formatPrice,
  intensityColor,
} from "./_data";

const TABS = ["overview", "workouts", "goals", "nutrition"] as const;

type Tab = (typeof TABS)[number];

const RINGS = [
  { label: "Move", pct: 84, color: "#ef4444", size: 100 },
  { label: "Exercise", pct: 65, color: "#22c55e", size: 80 },
  { label: "Stand", pct: 92, color: "#3b82f6", size: 60 },
];

const FEATURED_PROGRAMS = FITNESS_PROGRAMS.slice(0, 3);

export default function FitnessHealthTemplate() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [selectedPeriod, setSelectedPeriod] = useState<string>(FITNESS_PERIODS[0]);
  const [selectedWorkout, setSelectedWorkout] = useState<number | null>(null);

  const maxWeekly = Math.max(...FITNESS_WEEKLY.map((d) => d.value));
  const workout = selectedWorkout === null ? null : FITNESS_WORKOUTS[selectedWorkout];

  return (
    <TemplateChrome active="home">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Dashboard view switch */}
        <div className="flex items-center gap-1 bg-gray-900 rounded-lg p-1 w-fit mb-8">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize ${
                activeTab === tab ? "bg-gray-800 text-white" : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {FITNESS_STATS.map((stat) => (
            <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span className="text-xs text-gray-500">{stat.target}</span>
              </div>
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 mb-3">{stat.label}</p>
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    stat.color.replace("text-", "bg-")
                  }`}
                  style={{ width: `${stat.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Activity Rings */}
        {activeTab === "overview" && (
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Progress Circles */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-6">Daily Progress</h3>
              <div className="flex items-center justify-center gap-8">
                {RINGS.map((ring) => {
                  const r = ring.size / 2 - 6;
                  const circ = 2 * Math.PI * r;
                  const offset = circ - (ring.pct / 100) * circ;
                  return (
                    <div key={ring.label} className="relative flex flex-col items-center">
                      <svg width={ring.size} height={ring.size} className="-rotate-90">
                        <circle cx={ring.size / 2} cy={ring.size / 2} r={r} fill="none" stroke="#1f2937" strokeWidth={8} />
                        <circle
                          cx={ring.size / 2}
                          cy={ring.size / 2}
                          r={r}
                          fill="none"
                          stroke={ring.color}
                          strokeWidth={8}
                          strokeLinecap="round"
                          strokeDasharray={circ}
                          strokeDashoffset={offset}
                        />
                      </svg>
                      <span className="text-xs text-gray-400 mt-2">{ring.label}</span>
                      <span className="text-xs font-bold">{ring.pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Weekly Chart */}
            <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Weekly Activity</h3>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="bg-gray-800 text-sm text-gray-300 rounded-lg px-3 py-1.5 border-none"
                >
                  {FITNESS_PERIODS.map((period) => (
                    <option key={period}>{period}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-stretch justify-between gap-3 h-40">
                {FITNESS_WEEKLY.map((d) => (
                  <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-gray-400">{d.value}%</span>
                    <div className="w-full flex-1 bg-gray-800 rounded-t-lg relative">
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg transition-all"
                        style={{ height: `${(d.value / maxWeekly) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{d.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Workout History */}
        {(activeTab === "overview" || activeTab === "workouts") && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold">Workout History</h3>
              <div className="flex items-center gap-1 text-emerald-400 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>+12% this week</span>
              </div>
            </div>
            <div className="space-y-3">
              {FITNESS_WORKOUTS.map((w, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedWorkout(i)}
                  className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center">
                      <Dumbbell className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{w.name}</p>
                      <p className="text-xs text-gray-500">{w.type} / {w.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${intensityColor(w.intensity)}`}>
                      {w.intensity}
                    </span>
                    <span className="text-gray-400">{w.duration}</span>
                    <span className="text-orange-400 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" />
                      {w.calories} cal
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Goals */}
        {(activeTab === "overview" || activeTab === "goals") && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" />
                  Goals
                </h3>
              </div>
              <div className="space-y-5">
                {FITNESS_GOALS.map((g) => (
                  <div key={g.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{g.name}</span>
                      <span className="text-xs text-gray-500">by {g.deadline}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${g.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-emerald-400 w-10 text-right">
                        {g.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                Achievements
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {FITNESS_ACHIEVEMENTS.map((a) => (
                  <div
                    key={a.name}
                    className={`p-4 rounded-xl border text-center ${
                      a.earned
                        ? "bg-gray-800 border-amber-500/30"
                        : "bg-gray-800/30 border-gray-800 opacity-50"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                      a.earned ? "bg-amber-500/20" : "bg-gray-800"
                    }`}>
                      <a.icon className={`w-6 h-6 ${a.earned ? "text-amber-400" : "text-gray-600"}`} />
                    </div>
                    <p className="text-sm font-semibold mb-1">{a.name}</p>
                    <p className="text-xs text-gray-500">{a.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Nutrition Tracker */}
        {activeTab === "nutrition" && (
          <div className="space-y-6 mb-8">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Macros Summary */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="font-semibold mb-6">Today&apos;s Macros</h3>
                <div className="space-y-5">
                  {FITNESS_MACROS.map((macro) => (
                    <div key={macro.label}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">{macro.label}</span>
                        <span className="text-xs text-gray-400">
                          {macro.current}{macro.unit} / {macro.target}{macro.unit}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${macro.color}`}
                          style={{ width: `${Math.min(100, (macro.current / macro.target) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Meal Log */}
              <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="font-semibold mb-6">Meal Log</h3>
                <div className="space-y-4">
                  {FITNESS_MEALS.map((entry) => (
                    <div key={entry.meal} className="flex items-start gap-4 p-3 bg-gray-800/50 rounded-xl">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <Flame className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{entry.meal}</span>
                          <span className="text-xs text-gray-500">{entry.time}</span>
                        </div>
                        <p className="text-xs text-gray-400">{entry.items.join(", ")}</p>
                      </div>
                      <span className="text-sm font-semibold text-orange-400 shrink-0">{entry.cal} cal</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-between">
                  <span className="text-sm text-gray-400">Total Calories</span>
                  <span className="text-lg font-bold text-emerald-400">
                    {FITNESS_CALORIES.consumed} / {FITNESS_CALORIES.goal}
                  </span>
                </div>
              </div>
            </div>

            {/* Water Intake */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Water Intake</h3>
              <div className="flex items-center gap-3">
                {Array.from({ length: FITNESS_WATER.total }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-12 rounded-lg border-2 transition-colors ${
                      i < FITNESS_WATER.filled
                        ? "bg-blue-500/20 border-blue-500/40"
                        : "bg-gray-800 border-gray-700"
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-400 shrink-0 ml-2">
                  {FITNESS_WATER.filled}/{FITNESS_WATER.total} glasses
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Training Programs */}
        <section aria-labelledby="programs-heading" className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 id="programs-heading" className="font-semibold text-lg">Training Programs</h2>
            <Link
              href="/templates/fitness-health/programs"
              className="flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              All programs
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURED_PROGRAMS.map((program) => {
              return (
                <Link
                  key={program.slug}
                  href={`/templates/fitness-health/programs/${program.slug}`}
                  className="group bg-gray-900 border border-gray-800 rounded-xl p-5 transition-colors hover:border-emerald-500/40"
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
                  <p className="font-semibold mb-1 transition-colors group-hover:text-emerald-400">
                    {program.name}
                  </p>
                  <p className="text-xs text-gray-500 mb-4">
                    {program.type} / {program.level} / {program.duration}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{program.schedule.length} sessions / week</span>
                    <span className="font-semibold text-emerald-400">
                      {formatPrice(program.price)}
                      <span className="text-xs font-normal text-gray-500"> /mo</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Workout Detail Modal */}
      {workout !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold mb-1">{workout.name}</h2>
                  <p className="text-sm text-gray-500">{workout.type} / {workout.date}</p>
                </div>
                <button
                  onClick={() => setSelectedWorkout(null)}
                  className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-800 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-500 mb-1">Duration</p>
                  <p className="text-lg font-bold">{workout.duration}</p>
                </div>
                <div className="bg-gray-800 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-500 mb-1">Calories</p>
                  <p className="text-lg font-bold text-orange-400">{workout.calories}</p>
                </div>
                <div className="bg-gray-800 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-500 mb-1">Intensity</p>
                  <p className={`text-lg font-bold ${
                    workout.intensity === "High" ? "text-red-400" :
                    workout.intensity === "Medium" ? "text-amber-400" : "text-green-400"
                  }`}>{workout.intensity}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 mb-3">Exercises</h3>
                <div className="space-y-2">
                  {FITNESS_EXERCISES.map((ex) => (
                    <div key={ex.name} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        </div>
                        <span className="text-sm">{ex.name}</span>
                      </div>
                      <span className="text-xs text-gray-500">{ex.sets}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">Heart Rate</h3>
                <div className="flex items-end gap-1 h-20">
                  {FITNESS_HEART_RATE.map((v, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-red-500 to-orange-400"
                      style={{ height: `${v}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-gray-600">
                  <span>Start</span>
                  <span>Avg: 142 bpm</span>
                  <span>End</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </TemplateChrome>
  );
}
