"use client";

import { useState } from "react";

import { OwnerDot, Panel, PanelHeader, ToggleSwitch } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CRM_AUTOMATIONS,
  CRM_AUTOMATION_RUNS,
  CRM_COLORS,
  CRM_PAGE_META,
} from "../_data";
import { mono, serif } from "../_fonts";

const META = CRM_PAGE_META.automations;

export default function AutomationsPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CRM_AUTOMATIONS.map((automation) => [automation.id, automation.enabled] as const)),
  );

  const enabledCount = CRM_AUTOMATIONS.filter((automation) => enabled[automation.id]).length;
  const runsToday = CRM_AUTOMATION_RUNS.filter((run) => run.time.startsWith("Today")).length;
  const skippedRuns = CRM_AUTOMATION_RUNS.filter((run) => run.result === "Run skipped").length;

  const stats = [
    { label: "Rules configured", value: String(CRM_AUTOMATIONS.length), note: "ledger wide" },
    { label: "Enabled", value: `${enabledCount} / ${CRM_AUTOMATIONS.length}`, note: "live now" },
    { label: "Runs today", value: String(runsToday), note: "scheduled sweeps" },
    { label: "Skipped", value: String(skippedRuns), note: "paused or no-op" },
  ];

  return (
    <TemplateChrome active="automations">
      <div className="px-4 py-6 md:px-7 md:py-8">
        <header
          className="flex flex-wrap items-end justify-between gap-4 border-b pb-4"
          style={{ borderColor: CRM_COLORS.line }}
        >
          <div>
            <h1 className={`${serif.className} text-2xl leading-none md:text-3xl`}>{META.title}</h1>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed opacity-60">{META.summary}</p>
          </div>
          <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
            {enabledCount} of {CRM_AUTOMATIONS.length} rules enabled
          </p>
        </header>

        <section
          aria-label="Automation summary"
          className="mt-5 grid grid-cols-2 border xl:grid-cols-4"
          style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-4 py-4 md:px-5 ${index % 2 === 1 ? "border-l" : ""} ${index >= 2 ? "border-t xl:border-t-0 xl:border-l" : ""}`}
              style={{ borderColor: CRM_COLORS.line }}
            >
              <p className={`${mono.className} text-[10px] uppercase tracking-[0.18em] opacity-55`}>{stat.label}</p>
              <p className={`${mono.className} mt-2 text-xl tabular-nums md:text-2xl`}>{stat.value}</p>
              <p className="mt-1 text-[11px] opacity-50">{stat.note}</p>
            </div>
          ))}
        </section>

        <div className="mt-6 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {CRM_AUTOMATIONS.map((automation) => {
            const isEnabled = enabled[automation.id];
            return (
              <Panel key={automation.id} className="flex flex-col">
                <div
                  className="flex items-start justify-between gap-4 border-b px-5 py-4"
                  style={{ borderColor: CRM_COLORS.line }}
                >
                  <div className="min-w-0">
                    <h2 className="text-[13px] font-medium leading-snug">{automation.name}</h2>
                    <p
                      className={`${mono.className} mt-1 text-[9px] uppercase tracking-[0.12em]`}
                      style={{ color: isEnabled ? CRM_COLORS.green : CRM_COLORS.ink, opacity: isEnabled ? 1 : 0.45 }}
                    >
                      {isEnabled ? "Enabled" : "Paused"}
                    </p>
                  </div>
                  <ToggleSwitch
                    checked={isEnabled}
                    onChange={() =>
                      setEnabled((current) => ({ ...current, [automation.id]: !current[automation.id] }))
                    }
                    label={`Toggle ${automation.name}`}
                  />
                </div>

                <div className={`flex-1 px-5 py-4 ${isEnabled ? "" : "opacity-70"}`}>
                  <p className="text-[12px] leading-relaxed opacity-70">{automation.description}</p>
                  <dl className="mt-4">
                    {[
                      { label: "Trigger", value: automation.trigger },
                      { label: "Action", value: automation.action },
                      { label: "Last run", value: automation.lastRun },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 border-b py-2.5 last:border-b-0"
                        style={{ borderColor: "#EAE6DB" }}
                      >
                        <dt className={`${mono.className} text-[9px] uppercase tracking-[0.1em] opacity-45`}>
                          {item.label}
                        </dt>
                        <dd className="text-[12px] leading-snug opacity-80">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div
                  className="flex items-center justify-between gap-3 border-t px-5 py-3"
                  style={{ borderColor: CRM_COLORS.line }}
                >
                  <div className="flex items-center gap-2">
                    <OwnerDot initials={automation.owner} />
                    <span className={`${mono.className} text-[9px] uppercase tracking-[0.1em] opacity-50`}>
                      owner {automation.owner}
                    </span>
                  </div>
                  <span className={`${mono.className} text-[9px] uppercase tracking-[0.1em] opacity-55`}>
                    {automation.lastResult}
                  </span>
                </div>
              </Panel>
            );
          })}
        </div>

        <Panel className="mt-6">
          <PanelHeader title="Run log" meta="last 6 events" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                  <th className="px-5 py-2.5 font-normal">Time</th>
                  <th className="px-3 py-2.5 font-normal">Rule</th>
                  <th className="px-3 py-2.5 font-normal">Result</th>
                  <th className="px-5 py-2.5 font-normal">Detail</th>
                </tr>
              </thead>
              <tbody>
                {CRM_AUTOMATION_RUNS.map((run) => {
                  const automation = CRM_AUTOMATIONS.find((entry) => entry.id === run.automationId);
                  return (
                    <tr key={run.id} className="border-t" style={{ borderColor: CRM_COLORS.line }}>
                      <td className={`${mono.className} whitespace-nowrap px-5 py-3 text-[11px] tabular-nums opacity-55`}>
                        {run.time}
                      </td>
                      <td className="px-3 py-3 text-[12px]">{automation?.name ?? "Unknown rule"}</td>
                      <td className="px-3 py-3">
                        <span
                          className={`${mono.className} text-[10px] uppercase tracking-[0.08em]`}
                          style={{
                            color:
                              run.result === "Run skipped" || run.result === "No action"
                                ? CRM_COLORS.amber
                                : CRM_COLORS.green,
                          }}
                        >
                          {run.result}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-[12px] leading-snug opacity-65">{run.detail}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p
            className={`${mono.className} border-t px-5 py-3 text-[9px] uppercase tracking-[0.12em] opacity-40`}
            style={{ borderColor: CRM_COLORS.line }}
          >
            Toggles are local to this preview / nothing is scheduled
          </p>
        </Panel>

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          Sample data / rule state resets on reload
        </p>
      </div>
    </TemplateChrome>
  );
}
