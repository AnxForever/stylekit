import { KpiCard, Panel, PanelHeader, StageChip } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CRM_COLORS,
  CRM_KPIS,
  CRM_PIPELINE,
  CRM_PIPELINE_TOTAL,
  CRM_REVENUE,
  CRM_SITE,
  CRM_WIN_RATE,
} from "../_data";
import { mono, serif } from "../_fonts";

const PIPELINE_TOTAL_VALUE = CRM_PIPELINE.reduce((sum, stage) => sum + stage.totalValue, 0);
const MAX_AVG_DAYS = Math.max(...CRM_PIPELINE.map((stage) => stage.avgDays));
const REVENUE_LABEL = CRM_REVENUE.map((month) => `${month.month} ${month.value} thousand`).join(", ");

export default function ReportsPage() {
  return (
    <TemplateChrome active="reports">
      <div className="px-4 py-6 md:px-7 md:py-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className={`${serif.className} text-2xl leading-none md:text-3xl`}>Reports</h1>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed opacity-60">
              The whole Q3 ledger as plain CSS charts: closed revenue, win rate, stage mix, and cycle time.
            </p>
          </div>
          <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
            USD / trailing 12 months
          </p>
        </header>

        <section
          aria-label="Summary"
          className="mt-6 grid grid-cols-2 border xl:grid-cols-4"
          style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
        >
          {CRM_KPIS.map((kpi, index) => (
            <KpiCard key={kpi.label} kpi={kpi} index={index} />
          ))}
        </section>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_290px]">
          <Panel>
            <PanelHeader title="Closed revenue, trailing 12 months" meta="USD, thousands" />
            <div className="px-5 pb-4 pt-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 flex h-32 flex-col justify-between"
                >
                  <div className="border-t" style={{ borderColor: "#EAE6DB" }} />
                  <div className="border-t" style={{ borderColor: "#EAE6DB" }} />
                  <div className="border-t" style={{ borderColor: "#EAE6DB" }} />
                </div>
                <div
                  className="relative flex h-32 items-end gap-1.5 md:gap-2.5"
                  role="img"
                  aria-label={`Closed revenue by month: ${REVENUE_LABEL}`}
                >
                  {CRM_REVENUE.map((bar) => (
                    <div
                      key={bar.month}
                      className="group flex h-full flex-1 flex-col justify-end"
                      title={`${bar.month} / $${bar.value}K`}
                    >
                      <div
                        className="w-full transition-opacity group-hover:opacity-75"
                        style={{
                          height: `${bar.value}%`,
                          backgroundColor: bar.value === 100 ? CRM_COLORS.green : "#2F2C22",
                          opacity: bar.value === 100 ? 1 : 0.82,
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-1.5 md:gap-2.5">
                  {CRM_REVENUE.map((bar) => (
                    <p key={bar.month} className={`${mono.className} flex-1 text-center text-[9px] uppercase opacity-45`}>
                      {bar.month}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Panel>

          <Panel>
            <PanelHeader title="Win rate" meta={CRM_WIN_RATE.window} />
            <div className="flex flex-col items-center gap-5 px-5 py-6">
              <div
                className="grid h-32 w-32 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(${CRM_COLORS.green} 0 ${CRM_WIN_RATE.rate}%, #E4DFD2 ${CRM_WIN_RATE.rate}% 100%)`,
                }}
                role="img"
                aria-label={`Win rate ${CRM_WIN_RATE.rate} percent across ${CRM_WIN_RATE.closed} closed deals`}
              >
                <div className="grid h-24 w-24 place-items-center rounded-full" style={{ backgroundColor: CRM_COLORS.card }}>
                  <div className="text-center">
                    <p className={`${mono.className} text-xl leading-none tabular-nums`}>{CRM_WIN_RATE.rate}%</p>
                    <p className={`${mono.className} mt-1 text-[9px] uppercase tracking-[0.12em] opacity-45`}>
                      win rate
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid w-full grid-cols-2 border" style={{ borderColor: CRM_COLORS.line }}>
                <div className="px-2 py-2.5 text-center">
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.14em] opacity-45`}>Won</p>
                  <p className={`${mono.className} mt-1 text-[15px] leading-none tabular-nums`}>
                    {CRM_WIN_RATE.won}
                  </p>
                </div>
                <div className="border-l px-2 py-2.5 text-center" style={{ borderColor: CRM_COLORS.line }}>
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.14em] opacity-45`}>Lost</p>
                  <p className={`${mono.className} mt-1 text-[15px] leading-none tabular-nums`}>
                    {CRM_WIN_RATE.lost}
                  </p>
                </div>
              </div>
              <p className={`${mono.className} text-center text-[9px] uppercase tracking-[0.12em] opacity-40`}>
                {CRM_WIN_RATE.closed} deals closed
              </p>
            </div>
          </Panel>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <Panel>
            <PanelHeader title="Pipeline by stage" meta={CRM_PIPELINE_TOTAL.value} />
            <div className="px-5 py-2">
              {CRM_PIPELINE.map((stage) => (
                <div
                  key={stage.stage}
                  className="grid grid-cols-[7rem_minmax(0,1fr)_4.5rem] items-center gap-3 border-b py-3.5 last:border-b-0"
                  style={{ borderColor: "#EAE6DB" }}
                >
                  <StageChip stage={stage.stage} />
                  <div className="h-2 w-full" style={{ backgroundColor: "#EAE6DB" }}>
                    <div
                      className="h-full"
                      style={{
                        width: `${Math.round((stage.totalValue / PIPELINE_TOTAL_VALUE) * 100)}%`,
                        backgroundColor: stage.stage === "Closing" ? CRM_COLORS.green : "#2F2C22",
                        opacity: stage.stage === "Closing" ? 1 : 0.82,
                      }}
                    />
                  </div>
                  <p className={`${mono.className} text-right text-[12px] tabular-nums`}>{stage.total}</p>
                </div>
              ))}
            </div>
            <p className={`${mono.className} border-t px-5 py-3 text-[9px] uppercase tracking-[0.12em] opacity-40`} style={{ borderColor: CRM_COLORS.line }}>
              Share of {CRM_PIPELINE_TOTAL.value} open pipeline
            </p>
          </Panel>

          <Panel>
            <PanelHeader title="Average cycle time" meta="days in stage" />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left">
                <thead>
                  <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                    <th className="px-5 py-2.5 font-normal">Stage</th>
                    <th className="px-3 py-2.5 font-normal">Deals</th>
                    <th className="px-3 py-2.5 font-normal">Avg days</th>
                    <th className="px-5 py-2.5 text-right font-normal">vs target</th>
                  </tr>
                </thead>
                <tbody>
                  {CRM_PIPELINE.map((stage) => {
                    const delta = stage.avgDays - stage.targetDays;
                    return (
                      <tr key={stage.stage} className="border-t" style={{ borderColor: CRM_COLORS.line }}>
                        <td className="px-5 py-2.5 text-[13px]">{stage.stage}</td>
                        <td className={`${mono.className} px-3 py-2.5 text-[12px] tabular-nums opacity-60`}>
                          {stage.deals.length}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16" style={{ backgroundColor: "#EAE6DB" }}>
                              <div
                                className="h-full"
                                style={{
                                  width: `${Math.round((stage.avgDays / MAX_AVG_DAYS) * 100)}%`,
                                  backgroundColor: "#2F2C22",
                                  opacity: 0.82,
                                }}
                              />
                            </div>
                            <span className={`${mono.className} text-[12px] tabular-nums`}>{stage.avgDays}d</span>
                          </div>
                        </td>
                        <td
                          className={`${mono.className} px-5 py-2.5 text-right text-[12px] tabular-nums`}
                          style={{ color: delta > 0 ? CRM_COLORS.amber : CRM_COLORS.green }}
                        >
                          {delta > 0 ? `+${delta}d` : `${delta}d`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          {CRM_SITE.version} / {CRM_SITE.sync} / charts drawn with CSS only
        </p>
      </div>
    </TemplateChrome>
  );
}
