"use client";

import { useState } from "react";
import { CheckCircle2, Settings } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_CADENCES,
  KOKONUT_CURRENCIES,
  KOKONUT_LANDING_VIEWS,
  KOKONUT_META,
  KOKONUT_NOTIFICATION_PREFERENCES,
  KOKONUT_POLICY_PREFERENCES,
  type KokonutCadence,
  type KokonutCurrency,
  type KokonutPageKey,
  type KokonutPreference,
} from "../_data";

const DEFAULT_TOGGLES: Record<string, boolean> = Object.fromEntries(
  [...KOKONUT_NOTIFICATION_PREFERENCES, ...KOKONUT_POLICY_PREFERENCES].map((preference) => [
    preference.id,
    preference.defaultValue,
  ]),
);

function PreferenceRow({
  preference,
  checked,
  onChange,
}: {
  preference: KokonutPreference;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-zinc-200 dark:border-zinc-800 p-3">
      <div>
        <p id={`${preference.id}-label`} className="text-sm text-zinc-700 dark:text-zinc-300">
          {preference.label}
        </p>
        <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{preference.description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${preference.id}-label`}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-700"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white dark:bg-zinc-900 shadow-sm transition-transform ${
            checked ? "translate-x-[22px]" : "translate-x-0.5"
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export default function KokonutSettingsPage() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(DEFAULT_TOGGLES);
  const [currency, setCurrency] = useState<KokonutCurrency>("USD");
  const [cadence, setCadence] = useState<KokonutCadence>("Monthly");
  const [landingView, setLandingView] = useState<KokonutPageKey>("dashboard");
  const [saved, setSaved] = useState(false);

  function togglePreference(id: string, next: boolean) {
    setToggles((current) => ({ ...current, [id]: next }));
    setSaved(false);
  }

  function resetPreferences() {
    setToggles(DEFAULT_TOGGLES);
    setCurrency("USD");
    setCadence("Monthly");
    setLandingView("dashboard");
    setSaved(false);
  }

  return (
    <TemplateChrome active="settings">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.settings.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.settings.summary}</p>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Preference Controls</h3>
          <div className="mt-4 space-y-3">
            {KOKONUT_NOTIFICATION_PREFERENCES.map((preference) => (
              <PreferenceRow
                key={preference.id}
                preference={preference}
                checked={toggles[preference.id]}
                onChange={(next) => togglePreference(preference.id, next)}
              />
            ))}
          </div>
        </section>

        <section
          id="policies"
          className="scroll-mt-6 rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6"
        >
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Approval Policy</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Controls how outgoing transfers are reviewed before release.
          </p>
          <div className="mt-4 space-y-3">
            {KOKONUT_POLICY_PREFERENCES.map((preference) => (
              <PreferenceRow
                key={preference.id}
                preference={preference}
                checked={toggles[preference.id]}
                onChange={(next) => togglePreference(preference.id, next)}
              />
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Regional And Reporting</h3>

          <div className="mt-4 space-y-5">
            <div>
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Base currency</p>
              <div
                role="group"
                aria-label="Base currency"
                className="mt-2 inline-flex flex-wrap rounded-lg border border-gray-200 dark:border-[#1F1F23] p-1"
              >
                {KOKONUT_CURRENCIES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={currency === option}
                    onClick={() => {
                      setCurrency(option);
                      setSaved(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      currency === option
                        ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Statement cadence</p>
              <div
                role="group"
                aria-label="Statement cadence"
                className="mt-2 inline-flex flex-wrap rounded-lg border border-gray-200 dark:border-[#1F1F23] p-1"
              >
                {KOKONUT_CADENCES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={cadence === option}
                    onClick={() => {
                      setCadence(option);
                      setSaved(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      cadence === option
                        ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Default landing view</p>
              <div
                role="group"
                aria-label="Default landing view"
                className="mt-2 inline-flex flex-wrap rounded-lg border border-gray-200 dark:border-[#1F1F23] p-1"
              >
                {KOKONUT_LANDING_VIEWS.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={landingView === option.key}
                    onClick={() => {
                      setLandingView(option.key);
                      setSaved(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      landingView === option.key
                        ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-50 px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
            Save preferences
          </button>
          <button
            type="button"
            onClick={resetPreferences}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
          >
            Reset to defaults
          </button>
          {saved ? (
            <p role="status" className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Preferences saved locally for this session.
            </p>
          ) : (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Changes stay in this browser session and are not sent anywhere else.
            </p>
          )}
        </div>
      </div>
    </TemplateChrome>
  );
}
