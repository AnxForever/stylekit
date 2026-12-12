"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, RotateCcw, Save } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  CURRENCY_OPTIONS,
  DASHBOARD_ROUTES,
  DEFAULT_PREFERENCES,
  DENSITY_OPTIONS,
  PREFERENCE_TOGGLES,
  THEME_OPTIONS,
  TIMEZONE_OPTIONS,
  type DashboardPreferences,
} from "../_data";

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <span className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
        {label}
      </span>
      <div className="mt-2 flex gap-1 bg-gray-800 border border-gray-700 rounded-lg p-0.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={value === option}
            className={`flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              value === option
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-gray-800 last:border-b-0">
      <div>
        <p className="text-sm text-gray-200">{label}</p>
        <p className="mt-0.5 text-xs text-gray-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5 rounded-full transition-colors shrink-0 mt-0.5 ${
          checked ? "bg-blue-600" : "bg-gray-700"
        }`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default function DashboardChartsSettingsPage() {
  const [preferences, setPreferences] = useState<DashboardPreferences>(DEFAULT_PREFERENCES);
  const [saved, setSaved] = useState(false);

  function update<K extends keyof DashboardPreferences>(
    key: K,
    value: DashboardPreferences[K],
  ) {
    setPreferences((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  }

  return (
    <TemplateChrome active="settings">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
        className="space-y-6"
      >
        <div className="grid lg:grid-cols-2 gap-6">
          {/* -------------------------------------------------------------- */}
          {/* Profile                                                         */}
          {/* -------------------------------------------------------------- */}
          <section className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-100">Profile</h2>
            <p className="text-xs text-gray-500 mt-0.5">How your account appears in the workspace</p>

            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                  Display name
                </span>
                <input
                  type="text"
                  value={preferences.name}
                  onChange={(event) => update("name", event.target.value)}
                  className="mt-2 w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-600 transition-colors"
                />
              </label>

              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                  Email
                </span>
                <input
                  type="email"
                  value={preferences.email}
                  onChange={(event) => update("email", event.target.value)}
                  className="mt-2 w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-600 transition-colors"
                />
              </label>

              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                  Workspace
                </span>
                <input
                  type="text"
                  value={preferences.workspace}
                  onChange={(event) => update("workspace", event.target.value)}
                  className="mt-2 w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-600 transition-colors"
                />
              </label>
            </div>
          </section>

          {/* -------------------------------------------------------------- */}
          {/* Display and locale                                              */}
          {/* -------------------------------------------------------------- */}
          <section className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-sm font-semibold text-gray-100">Display and locale</h2>
            <p className="text-xs text-gray-500 mt-0.5">Applied to charts, tables, and exports</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Segmented
                label="Currency"
                value={preferences.currency}
                options={CURRENCY_OPTIONS}
                onChange={(value) => update("currency", value)}
              />
              <Segmented
                label="Theme"
                value={preferences.theme}
                options={THEME_OPTIONS}
                onChange={(value) => update("theme", value)}
              />
              <Segmented
                label="Density"
                value={preferences.density}
                options={DENSITY_OPTIONS}
                onChange={(value) => update("density", value)}
              />
              <Segmented
                label="Timezone"
                value={preferences.timezone}
                options={TIMEZONE_OPTIONS}
                onChange={(value) => update("timezone", value)}
              />
            </div>

            <Link
              href={DASHBOARD_ROUTES.reports}
              className="mt-6 inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              Review export formats
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </section>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Notifications                                                     */}
        {/* ---------------------------------------------------------------- */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-100">Notifications</h2>
          <p className="text-xs text-gray-500 mt-0.5">Choose what reaches your inbox</p>
          <div className="mt-4">
            {PREFERENCE_TOGGLES.map((toggle) => (
              <ToggleRow
                key={toggle.key}
                label={toggle.label}
                description={toggle.description}
                checked={preferences[toggle.key]}
                onChange={(checked) => update(toggle.key, checked)}
              />
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Save bar                                                          */}
        {/* ---------------------------------------------------------------- */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-gray-800 pt-5">
          <p
            role="status"
            className={`flex items-center gap-1.5 text-xs transition-colors ${
              saved ? "text-emerald-400" : "text-gray-500"
            }`}
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Preferences saved locally. This preview does not persist changes.
              </>
            ) : (
              "Changes apply to this preview only."
            )}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPreferences(DEFAULT_PREFERENCES);
                setSaved(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-gray-900 border border-gray-700 text-gray-300 hover:border-gray-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              Save preferences
            </button>
          </div>
        </div>
      </form>
    </TemplateChrome>
  );
}
