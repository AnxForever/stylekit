"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

import { OwnerDot, Panel, PanelHeader, ToggleSwitch } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CRM_COLORS,
  CRM_CURRENCIES,
  CRM_NOTIFICATIONS,
  CRM_OWNER,
  CRM_PAGE_META,
  CRM_ROUTES,
  CRM_SETTINGS_DEFAULTS,
  CRM_SITE,
  CRM_WEEK_STARTS,
  type CrmCurrency,
  type CrmWeekStart,
} from "../_data";
import { mono, serif } from "../_fonts";

const META = CRM_PAGE_META.settings;

const CURRENCY_LABELS: Record<CrmCurrency, string> = {
  USD: "$ / USD",
  EUR: "EUR",
  SEK: "SEK",
};

export default function SettingsPage() {
  const [workspace, setWorkspace] = useState<string>(CRM_SETTINGS_DEFAULTS.workspace);
  const [ledgerPrefix, setLedgerPrefix] = useState<string>(CRM_SETTINGS_DEFAULTS.ledgerPrefix);
  const [currency, setCurrency] = useState<CrmCurrency>(CRM_SETTINGS_DEFAULTS.currency);
  const [weekStart, setWeekStart] = useState<CrmWeekStart>(CRM_SETTINGS_DEFAULTS.weekStart);
  const [signature, setSignature] = useState<string>(CRM_SETTINGS_DEFAULTS.signature);
  const [notifications, setNotifications] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CRM_NOTIFICATIONS.map((notification) => [notification.id, notification.enabled] as const)),
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  const enabledNotifications = CRM_NOTIFICATIONS.filter((notification) => notifications[notification.id]).length;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("Preferences saved just now.");
  };

  const restoreDefaults = () => {
    setWorkspace(CRM_SETTINGS_DEFAULTS.workspace);
    setLedgerPrefix(CRM_SETTINGS_DEFAULTS.ledgerPrefix);
    setCurrency(CRM_SETTINGS_DEFAULTS.currency);
    setWeekStart(CRM_SETTINGS_DEFAULTS.weekStart);
    setSignature(CRM_SETTINGS_DEFAULTS.signature);
    setNotifications(
      Object.fromEntries(CRM_NOTIFICATIONS.map((notification) => [notification.id, notification.enabled] as const)),
    );
    setFeedback("Defaults restored.");
  };

  return (
    <TemplateChrome active="settings">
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
            Local workspace / no server
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="min-w-0 space-y-6">
            <Panel>
              <PanelHeader title="Workspace" meta="identity" />
              <div className="grid gap-5 px-5 py-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="workspace-name"
                    className={`${mono.className} block text-[9px] uppercase tracking-[0.14em] opacity-55`}
                  >
                    Workspace name
                  </label>
                  <input
                    id="workspace-name"
                    type="text"
                    value={workspace}
                    onChange={(event) => {
                      setWorkspace(event.target.value);
                      setFeedback(null);
                    }}
                    className="mt-2 w-full border bg-transparent px-3 py-2 text-[13px] outline-none"
                    style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.paper, color: CRM_COLORS.ink }}
                  />
                  <p className="mt-1.5 text-[11px] opacity-45">Shown in the sidebar wordmark and invoice footers.</p>
                </div>
                <div>
                  <label
                    htmlFor="ledger-prefix"
                    className={`${mono.className} block text-[9px] uppercase tracking-[0.14em] opacity-55`}
                  >
                    Ledger prefix
                  </label>
                  <input
                    id="ledger-prefix"
                    type="text"
                    maxLength={4}
                    value={ledgerPrefix}
                    onChange={(event) => {
                      setLedgerPrefix(event.target.value.toUpperCase());
                      setFeedback(null);
                    }}
                    className={`${mono.className} mt-2 w-full border bg-transparent px-3 py-2 text-[13px] uppercase tracking-[0.08em] outline-none`}
                    style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.paper, color: CRM_COLORS.ink }}
                  />
                  <p className="mt-1.5 text-[11px] opacity-45">Prepended to every invoice number.</p>
                </div>
              </div>
            </Panel>

            <Panel>
              <PanelHeader title="Regional" meta="currency and calendar" />
              <div className="px-5 py-5">
                <div>
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.14em] opacity-55`}>
                    Reporting currency
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Reporting currency">
                    {CRM_CURRENCIES.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setCurrency(option);
                          setFeedback(null);
                        }}
                        aria-pressed={currency === option}
                        className={`${mono.className} border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors`}
                        style={
                          currency === option
                            ? { borderColor: CRM_COLORS.green, backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }
                            : { borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.65 }
                        }
                      >
                        {CURRENCY_LABELS[option]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t pt-5" style={{ borderColor: "#EAE6DB" }}>
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.14em] opacity-55`}>
                    Week starts on
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Week start">
                    {CRM_WEEK_STARTS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setWeekStart(option);
                          setFeedback(null);
                        }}
                        aria-pressed={weekStart === option}
                        className={`${mono.className} border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors`}
                        style={
                          weekStart === option
                            ? { borderColor: CRM_COLORS.ink, backgroundColor: CRM_COLORS.card, color: CRM_COLORS.ink }
                            : { borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.65 }
                        }
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t pt-5" style={{ borderColor: "#EAE6DB" }}>
                  <label
                    htmlFor="signature"
                    className={`${mono.className} block text-[9px] uppercase tracking-[0.14em] opacity-55`}
                  >
                    Email signature
                  </label>
                  <input
                    id="signature"
                    type="text"
                    value={signature}
                    onChange={(event) => {
                      setSignature(event.target.value);
                      setFeedback(null);
                    }}
                    className="mt-2 w-full max-w-sm border bg-transparent px-3 py-2 text-[13px] outline-none"
                    style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.paper, color: CRM_COLORS.ink }}
                  />
                  <p className="mt-1.5 text-[11px] opacity-45">Appended to proposals and invoice reminders.</p>
                </div>
              </div>
            </Panel>

            <Panel>
              <PanelHeader title="Notifications" meta={`${enabledNotifications} of ${CRM_NOTIFICATIONS.length} on`} />
              <ul className="px-5 py-2">
                {CRM_NOTIFICATIONS.map((notification) => (
                  <li
                    key={notification.id}
                    className="flex items-start justify-between gap-4 border-b py-3.5 last:border-b-0"
                    style={{ borderColor: "#EAE6DB" }}
                  >
                    <div className="min-w-0">
                      <p className="text-[13px]">{notification.label}</p>
                      <p className="mt-0.5 text-[11px] leading-relaxed opacity-55">{notification.detail}</p>
                    </div>
                    <ToggleSwitch
                      checked={notifications[notification.id]}
                      onChange={() => {
                        setNotifications((current) => ({
                          ...current,
                          [notification.id]: !current[notification.id],
                        }));
                        setFeedback(null);
                      }}
                      label={`Toggle ${notification.label}`}
                    />
                  </li>
                ))}
              </ul>
            </Panel>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className={`${mono.className} px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-opacity hover:opacity-85`}
                style={{ backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }}
              >
                Save preferences
              </button>
              <button
                type="button"
                onClick={restoreDefaults}
                className={`${mono.className} border px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors`}
                style={{ borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.7 }}
              >
                Restore defaults
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`${mono.className} min-h-[1em] text-[10px] uppercase tracking-[0.12em]`}
                style={{ color: CRM_COLORS.green }}
              >
                {feedback}
              </p>
            </div>
          </div>

          <aside className="space-y-6">
            <Panel>
              <PanelHeader title="Live preview" meta="this workspace" />
              <div className="px-5 py-5">
                <p className={`${serif.className} truncate text-xl leading-none`}>
                  {workspace || "Untitled workspace"}
                  <span style={{ color: CRM_COLORS.green }}>.</span>
                </p>
                <p className={`${mono.className} mt-1.5 text-[9px] uppercase tracking-[0.2em] opacity-50`}>
                  {CRM_SITE.tagline}
                </p>
                <dl className="mt-5">
                  {[
                    { label: "Currency", value: currency },
                    { label: "Week start", value: weekStart },
                    { label: "Ledger prefix", value: ledgerPrefix || "KON" },
                    { label: "Next invoice", value: `${ledgerPrefix || "KON"}-2052` },
                    { label: "Sample total", value: `${currency} 1,842,400` },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-3 border-b py-2.5 last:border-b-0"
                      style={{ borderColor: "#EAE6DB" }}
                    >
                      <dt className={`${mono.className} text-[9px] uppercase tracking-[0.12em] opacity-50`}>
                        {item.label}
                      </dt>
                      <dd className={`${mono.className} text-right text-[11px] tabular-nums`}>{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className={`${mono.className} mt-4 text-[9px] uppercase tracking-[0.12em] opacity-40`}>
                  {signature || CRM_OWNER.name} / {CRM_OWNER.role}
                </p>
              </div>
            </Panel>

            <Panel>
              <PanelHeader title="Session" meta="signed in" />
              <div className="flex items-center gap-3 px-5 py-4">
                <OwnerDot initials={CRM_OWNER.initials} />
                <div className="min-w-0">
                  <p className="truncate text-[13px]">{CRM_OWNER.name}</p>
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.1em] opacity-50`}>
                    {CRM_OWNER.role}
                  </p>
                </div>
              </div>
              <div className="border-t px-5 py-3" style={{ borderColor: CRM_COLORS.line }}>
                <p className={`${mono.className} text-[9px] uppercase tracking-[0.1em] opacity-45`}>
                  {CRM_SITE.version} / {CRM_SITE.sync}
                </p>
              </div>
            </Panel>

            <Panel>
              <PanelHeader title="Related" meta="system" />
              <div className="px-5 py-3">
                <Link
                  href={CRM_ROUTES.automations}
                  className={`${mono.className} block py-2 text-[10px] uppercase tracking-[0.12em] no-underline opacity-65 transition-opacity hover:opacity-100`}
                  style={{ color: CRM_COLORS.ink }}
                >
                  Manage automations
                </Link>
                <Link
                  href={CRM_ROUTES.invoices}
                  className={`${mono.className} block border-t py-2 text-[10px] uppercase tracking-[0.12em] no-underline opacity-65 transition-opacity hover:opacity-100`}
                  style={{ borderColor: "#EAE6DB", color: CRM_COLORS.ink }}
                >
                  Review invoice ledger
                </Link>
              </div>
            </Panel>
          </aside>
        </form>

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          Sample data / preferences reset on reload
        </p>
      </div>
    </TemplateChrome>
  );
}
