"use client";

import { useMemo, useState } from "react";

import { DealCard, OwnerDot, StageChip } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import { CRM_COLORS, CRM_PIPELINE, CRM_PIPELINE_TOTAL, CRM_STAGES, type CrmStage } from "../_data";
import { mono, serif } from "../_fonts";

type StageFilter = "All" | CrmStage;
type ViewMode = "board" | "list";

const FILTERS: StageFilter[] = ["All", ...CRM_STAGES];

const VIEW_MODES: Array<{ value: ViewMode; label: string }> = [
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
];

export default function DealsPage() {
  const [filter, setFilter] = useState<StageFilter>("All");
  const [view, setView] = useState<ViewMode>("board");

  const columns = useMemo(
    () => (filter === "All" ? CRM_PIPELINE : CRM_PIPELINE.filter((column) => column.stage === filter)),
    [filter],
  );

  const rows = useMemo(
    () => columns.flatMap((column) => column.deals.map((deal) => ({ ...deal, stage: column.stage }))),
    [columns],
  );

  const summary =
    filter === "All"
      ? `${CRM_PIPELINE_TOTAL.deals} open deals / ${CRM_PIPELINE_TOTAL.value}`
      : `${rows.length} deals / ${columns[0]?.total ?? CRM_PIPELINE_TOTAL.value}`;

  return (
    <TemplateChrome active="deals">
      <div className="px-4 py-6 md:px-7 md:py-8">
        <header
          className="flex flex-wrap items-end justify-between gap-4 border-b pb-4"
          style={{ borderColor: CRM_COLORS.line }}
        >
          <div>
            <h1 className={`${serif.className} text-2xl leading-none md:text-3xl`}>Pipeline</h1>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed opacity-60">
              Every open deal in the Q3 ledger, staged from qualified to closing. Filter a stage to focus
              the board, or switch to a flat list.
            </p>
          </div>
          <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>{summary}</p>
        </header>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by stage">
            {FILTERS.map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setFilter(stage)}
                aria-pressed={filter === stage}
                className={`${mono.className} border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors`}
                style={
                  filter === stage
                    ? {
                        borderColor: CRM_COLORS.green,
                        backgroundColor: CRM_COLORS.green,
                        color: CRM_COLORS.paper,
                      }
                    : { borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.65 }
                }
              >
                {stage}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5" role="group" aria-label="Layout">
            {VIEW_MODES.map((mode) => (
              <button
                key={mode.value}
                type="button"
                onClick={() => setView(mode.value)}
                aria-pressed={view === mode.value}
                className={`${mono.className} border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors`}
                style={
                  view === mode.value
                    ? { borderColor: CRM_COLORS.ink, backgroundColor: CRM_COLORS.card, color: CRM_COLORS.ink }
                    : { borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.55 }
                }
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {view === "board" ? (
          <div className={`mt-5 grid gap-3 sm:grid-cols-2 ${columns.length > 2 ? "xl:grid-cols-4" : "xl:grid-cols-2"}`}>
            {columns.map((column) => (
              <section
                key={column.stage}
                aria-label={`${column.stage} stage`}
                className="border"
                style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
              >
                <div
                  className="flex items-baseline justify-between border-b px-3 py-2.5"
                  style={{ borderColor: CRM_COLORS.line }}
                >
                  <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em]`}>{column.stage}</p>
                  <p className={`${mono.className} text-[10px] opacity-55`}>{column.total}</p>
                </div>
                <div className="space-y-2 p-2.5">
                  {column.deals.map((deal) => (
                    <DealCard key={deal.company} deal={deal} />
                  ))}
                </div>
                <div
                  className="flex items-baseline justify-between border-t px-3 py-2"
                  style={{ borderColor: CRM_COLORS.line }}
                >
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.12em] opacity-45`}>
                    {column.deals.length} deals
                  </p>
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.12em] opacity-45`}>
                    {column.avgDays}d avg / {column.targetDays}d target
                  </p>
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div
            className="mt-5 border"
            style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead>
                  <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                    <th className="px-5 py-2.5 font-normal">Company</th>
                    <th className="px-3 py-2.5 font-normal">Stage</th>
                    <th className="px-3 py-2.5 font-normal">Owner</th>
                    <th className="px-3 py-2.5 font-normal">Days in stage</th>
                    <th className="px-5 py-2.5 text-right font-normal">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={row.company}
                      className="border-t transition-colors hover:bg-[#F4F2EC]"
                      style={{ borderColor: CRM_COLORS.line }}
                    >
                      <td className="px-5 py-2.5 text-[13px]">
                        {row.company}
                        {row.hot ? (
                          <span className={`${mono.className} ml-2 text-[9px] uppercase opacity-45`}>hot</span>
                        ) : null}
                      </td>
                      <td className="px-3 py-2.5">
                        <StageChip stage={row.stage} />
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <OwnerDot initials={row.owner} />
                          <span className={`${mono.className} text-[10px] uppercase opacity-55`}>{row.owner}</span>
                        </div>
                      </td>
                      <td className={`${mono.className} px-3 py-2.5 text-[12px] tabular-nums opacity-60`}>
                        {row.days}
                      </td>
                      <td className={`${mono.className} px-5 py-2.5 text-right text-[12px] tabular-nums`}>
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          Sample data / {CRM_PIPELINE_TOTAL.deals} open deals across {CRM_STAGES.length} stages
        </p>
      </div>
    </TemplateChrome>
  );
}
