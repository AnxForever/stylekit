"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, Save } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  DEFAULT_SETTINGS,
  DENSITY_OPTIONS,
  EXPORT_FORMAT_OPTIONS,
  PAGE_SUMMARIES,
  TIME_RANGES,
  type AnalyticsSettings,
} from "../_data";

const INPUT_CLASS =
  "mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500";

function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</p>
      <div
        role="group"
        aria-label={label}
        className="mt-2 inline-flex items-center gap-1 rounded-lg border border-zinc-200 p-0.5 dark:border-zinc-700"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              value === option.value
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            {option.label}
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
    <div className="flex items-start justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</p>
        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-700"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white transition-transform dark:bg-zinc-900 ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function ShadcnAnalyticsSettingsPage() {
  const [settings, setSettings] = useState<AnalyticsSettings>(DEFAULT_SETTINGS);
  const [status, setStatus] = useState("");

  function update<K extends keyof AnalyticsSettings>(key: K, value: AnalyticsSettings[K]) {
    setSettings((current) => {
      const next: AnalyticsSettings = { ...current };
      next[key] = value;
      return next;
    });
    setStatus("");
  }

  function resetPreferences() {
    setSettings(DEFAULT_SETTINGS);
    setStatus("Preferences reset to defaults.");
  }

  return (
    <TemplateChrome active="settings">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setStatus("Preferences saved for this session.");
        }}
        className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6"
      >
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Settings</h2>
          <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES.settings}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <div className="flex flex-col gap-4 xl:col-span-2">
            {/* Profile */}
            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Profile</h3>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">How your account appears inside this workspace.</p>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Display name</span>
                  <input
                    type="text"
                    value={settings.displayName}
                    onChange={(event) => update("displayName", event.target.value)}
                    className={INPUT_CLASS}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</span>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(event) => update("email", event.target.value)}
                    className={INPUT_CLASS}
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Workspace</span>
                  <input
                    type="text"
                    value={settings.workspace}
                    onChange={(event) => update("workspace", event.target.value)}
                    className={INPUT_CLASS}
                  />
                </label>
              </div>
            </section>

            {/* Dashboard defaults */}
            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Dashboard defaults</h3>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Applied to the dashboard and analytics views when the page loads.</p>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SegmentedControl
                  label="Default date range"
                  options={TIME_RANGES}
                  value={settings.defaultRange}
                  onChange={(value) => update("defaultRange", value)}
                />
                <SegmentedControl
                  label="Table density"
                  options={DENSITY_OPTIONS.map((density) => ({ value: density, label: density }))}
                  value={settings.density}
                  onChange={(value) => update("density", value)}
                />
                <SegmentedControl
                  label="Export format"
                  options={EXPORT_FORMAT_OPTIONS.map((format) => ({ value: format, label: format }))}
                  value={settings.exportFormat}
                  onChange={(value) => update("exportFormat", value)}
                />
              </div>
            </section>

            {/* Notifications */}
            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Notifications</h3>
              <div className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-800">
                <ToggleRow
                  label="Weekly digest"
                  description="A short summary of sessions, sources, and export activity."
                  checked={settings.weeklyDigest}
                  onChange={(checked) => update("weeklyDigest", checked)}
                />
                <ToggleRow
                  label="Product updates"
                  description="Occasional notes about new dashboard modules and report formats."
                  checked={settings.productUpdates}
                  onChange={(checked) => update("productUpdates", checked)}
                />
              </div>
            </section>
          </div>

          {/* Side panel */}
          <aside className="flex flex-col gap-4">
            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Current selection</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Date range</dt>
                  <dd className="text-zinc-900 dark:text-zinc-100">
                    {TIME_RANGES.find((option) => option.value === settings.defaultRange)?.label}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Density</dt>
                  <dd className="text-zinc-900 dark:text-zinc-100">{settings.density}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Export format</dt>
                  <dd className="text-zinc-900 dark:text-zinc-100">{settings.exportFormat}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Weekly digest</dt>
                  <dd className="text-zinc-900 dark:text-zinc-100">{settings.weeklyDigest ? "On" : "Off"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-zinc-500 dark:text-zinc-400">Product updates</dt>
                  <dd className="text-zinc-900 dark:text-zinc-100">{settings.productUpdates ? "On" : "Off"}</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-6">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Local-only preferences</h3>
              <p className="mt-2 text-xs leading-6 text-zinc-500 dark:text-zinc-400">
                This form is a template demo. Values stay in this browser session, nothing is submitted, and no request leaves
                the page.
              </p>
            </section>
          </aside>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-zinc-800 pt-4">
          <p role="status" aria-live="polite" className="flex min-h-5 items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            {status ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {status}
              </>
            ) : null}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetPreferences}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <Save className="w-4 h-4" />
              Save preferences
            </button>
          </div>
        </div>
      </form>
    </TemplateChrome>
  );
}
