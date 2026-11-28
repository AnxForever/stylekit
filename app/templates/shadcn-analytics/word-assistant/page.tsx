"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileText, RotateCcw, Sparkles } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_ROUTES,
  PAGE_SUMMARIES,
  wordAssets,
  type WordAsset,
} from "../_data";

function countWords(text: string) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

const TONE_STYLE: Record<WordAsset["tone"], string> = {
  Executive: "border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100",
  Analytical: "border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
  Friendly: "border-emerald-200 text-emerald-700 dark:border-emerald-800 dark:text-emerald-400",
};

export default function ShadcnAnalyticsWordAssistantPage() {
  const [selectedId, setSelectedId] = useState(wordAssets[0].id);
  const [drafts, setDrafts] = useState<Record<number, string>>(() =>
    wordAssets.reduce<Record<number, string>>((accumulator, asset) => {
      accumulator[asset.id] = asset.draft;
      return accumulator;
    }, {}),
  );
  const [approved, setApproved] = useState<number[]>([]);
  const [feedback, setFeedback] = useState("");

  const selected = wordAssets.find((asset) => asset.id === selectedId) ?? wordAssets[0];
  const draft = drafts[selected.id] ?? selected.draft;
  const isApproved = approved.includes(selected.id);
  const reusableAssets = wordAssets.filter((asset) => asset.status === "Ready").length;

  function selectAsset(id: number) {
    setSelectedId(id);
    setFeedback("");
  }

  function updateDraft(value: string) {
    setDrafts((current) => ({ ...current, [selected.id]: value }));
    setApproved((current) => current.filter((id) => id !== selected.id));
    setFeedback("");
  }

  function resetDraft() {
    setDrafts((current) => ({ ...current, [selected.id]: selected.draft }));
    setApproved((current) => current.filter((id) => id !== selected.id));
    setFeedback(`Draft for ${selected.title} reset to the template copy.`);
  }

  function approveDraft() {
    setApproved((current) => (current.includes(selected.id) ? current : [...current, selected.id]));
    setFeedback(`Draft for ${selected.title} approved for this session.`);
  }

  return (
    <TemplateChrome active="word-assistant">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Word Assistant</h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES["word-assistant"]}</p>
          </div>
          <Link
            href={ANALYTICS_ROUTES.reports}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Attach to a report
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
          {/* Asset list */}
          <section className="flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm xl:col-span-2">
            <div className="flex items-baseline justify-between gap-2 border-b border-zinc-200 p-5 dark:border-zinc-800">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Prompts and assets</h3>
              <span className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{reusableAssets} ready</span>
            </div>
            <ul className="flex flex-col divide-y divide-zinc-100 dark:divide-zinc-800">
              {wordAssets.map((asset) => {
                const active = asset.id === selected.id;
                return (
                  <li key={asset.id}>
                    <button
                      type="button"
                      onClick={() => selectAsset(asset.id)}
                      aria-pressed={active}
                      className={`w-full px-5 py-3.5 text-left transition-colors ${
                        active
                          ? "bg-zinc-50 dark:bg-zinc-800/60"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="min-w-0">
                          <span className="flex items-center gap-2">
                            <FileText className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                            <span className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">{asset.title}</span>
                          </span>
                          <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">{asset.prompt}</span>
                        </span>
                        <span className="shrink-0 text-[10px] tabular-nums uppercase tracking-wider text-zinc-400">
                          {countWords(drafts[asset.id] ?? asset.draft)}w
                        </span>
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className={`rounded-full border px-1.5 py-0.5 text-[10px] ${TONE_STYLE[asset.tone]}`}>
                          {asset.tone}
                        </span>
                        <span className="rounded-full border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                          {asset.status}
                        </span>
                        {asset.tags.map((tag) => (
                          <span key={tag} className="text-[10px] text-zinc-400">
                            #{tag}
                          </span>
                        ))}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Preview panel */}
          <section className="flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm xl:col-span-3">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 p-5 dark:border-zinc-800">
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Draft preview</p>
                <h3 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">{selected.title}</h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Updated {selected.updated}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs ${
                  isApproved
                    ? "border-emerald-200 text-emerald-700 dark:border-emerald-800 dark:text-emerald-400"
                    : "border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
                }`}
              >
                {isApproved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                {isApproved ? "Approved here" : selected.status}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Prompt</p>
                <p className="mt-1 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{selected.prompt}</p>
              </div>

              <label className="flex flex-1 flex-col">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Draft</span>
                <textarea
                  value={draft}
                  onChange={(event) => updateDraft(event.target.value)}
                  rows={11}
                  className="mt-2 w-full flex-1 resize-y rounded-lg border border-zinc-200 bg-white p-3 text-sm leading-6 text-zinc-900 outline-none transition-colors focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                  {countWords(draft)} words / {draft.length} characters
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetDraft}
                    className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset draft
                  </button>
                  <button
                    type="button"
                    onClick={approveDraft}
                    disabled={isApproved}
                    className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isApproved ? "Approved" : "Approve draft"}
                  </button>
                </div>
              </div>

              <p role="status" aria-live="polite" className="min-h-5 text-xs text-zinc-500 dark:text-zinc-400">
                {feedback}
              </p>
            </div>
          </section>
        </div>

        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Approved drafts stay in the browser session. Copy any draft into a linked report when it reads well.
        </p>
      </div>
    </TemplateChrome>
  );
}
