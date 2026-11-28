import Link from "next/link";

import { DealCard, KpiCard, OwnerDot, StageChip } from "./_components/crm-primitives";
import { TemplateChrome } from "./_components/template-chrome";
import {
  CRM_ACTIVITY,
  CRM_BASE_PATH,
  CRM_COLORS,
  CRM_CONTACTS,
  CRM_KPIS,
  CRM_PIPELINE,
  CRM_REVENUE,
  CRM_SITE,
  CRM_TASKS,
} from "./_data";
import { mono } from "./_fonts";

export default function CrmTemplate() {
  return (
    <TemplateChrome active="dashboard">
      <div className="px-4 py-6 md:px-7 md:py-8">
        {/* KPI row */}
        <section
          aria-label="Key metrics"
          className="grid grid-cols-2 border xl:grid-cols-4"
          style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
        >
          {CRM_KPIS.map((kpi, index) => (
            <KpiCard key={kpi.label} kpi={kpi} index={index} />
          ))}
        </section>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_290px]">
          <div className="min-w-0 space-y-6">
            {/* Revenue chart */}
            <section
              aria-label="Revenue by month"
              className="border"
              style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
            >
              <div
                className="flex items-baseline justify-between border-b px-5 py-3"
                style={{ borderColor: CRM_COLORS.line }}
              >
                <h2 className="text-[13px] font-medium">Closed revenue, trailing 12 months</h2>
                <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                  USD, thousands
                </p>
              </div>
              <div className="px-5 pb-4 pt-6">
                <div className="flex h-36 items-end gap-1.5 md:gap-2.5">
                  {CRM_REVENUE.map((bar) => (
                    <div key={bar.month} className="group flex h-full flex-1 flex-col justify-end gap-1.5">
                      <div
                        className="w-full transition-opacity group-hover:opacity-75"
                        style={{
                          height: `${bar.value}%`,
                          backgroundColor: bar.value === 100 ? CRM_COLORS.green : "#2F2C22",
                          opacity: bar.value === 100 ? 1 : 0.82,
                        }}
                      />
                      <p className={`${mono.className} text-center text-[9px] uppercase opacity-45`}>
                        {bar.month}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Pipeline board */}
            <section aria-label="Sales pipeline">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-[13px] font-medium">Pipeline</h2>
                <Link
                  href={`${CRM_BASE_PATH}/deals`}
                  className={`${mono.className} text-[10px] uppercase tracking-[0.14em] no-underline opacity-50 transition-opacity hover:opacity-100`}
                >
                  47 open deals
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {CRM_PIPELINE.map((column) => (
                  <div
                    key={column.stage}
                    className="border"
                    style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
                  >
                    <div
                      className="flex items-baseline justify-between border-b px-3 py-2.5"
                      style={{ borderColor: CRM_COLORS.line }}
                    >
                      <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em]`}>
                        {column.stage}
                      </p>
                      <p className={`${mono.className} text-[10px] opacity-55`}>{column.total}</p>
                    </div>
                    <div className="space-y-2 p-2.5">
                      {column.deals.map((deal) => (
                        <DealCard key={deal.company} deal={deal} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Contacts table */}
            <section
              aria-label="Contacts"
              className="border"
              style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
            >
              <div
                className="flex items-baseline justify-between border-b px-5 py-3"
                style={{ borderColor: CRM_COLORS.line }}
              >
                <h2 className="text-[13px] font-medium">Key contacts</h2>
                <Link
                  href={`${CRM_BASE_PATH}/contacts`}
                  className={`${mono.className} text-[10px] uppercase tracking-[0.14em] no-underline opacity-60 transition-opacity hover:opacity-100`}
                >
                  View all 312
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left">
                  <thead>
                    <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                      <th className="px-5 py-2.5 font-normal">Contact</th>
                      <th className="px-3 py-2.5 font-normal">Company</th>
                      <th className="px-3 py-2.5 font-normal">Stage</th>
                      <th className="px-3 py-2.5 font-normal">Last activity</th>
                      <th className="px-5 py-2.5 text-right font-normal">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CRM_CONTACTS.map((contact) => (
                      <tr
                        key={contact.name}
                        className="border-t transition-colors hover:bg-[#F4F2EC]"
                        style={{ borderColor: CRM_COLORS.line }}
                      >
                        <td className="px-5 py-2.5">
                          <div className="flex items-center gap-2.5">
                            <OwnerDot initials={contact.initials} />
                            <span className="text-[13px]">{contact.name}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-[13px] opacity-70">{contact.company}</td>
                        <td className="px-3 py-2.5">
                          <StageChip stage={contact.stage} />
                        </td>
                        <td className="px-3 py-2.5 text-[12px] opacity-60">{contact.activity}</td>
                        <td className={`${mono.className} px-5 py-2.5 text-right text-[12px] tabular-nums`}>
                          {contact.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right rail */}
          <aside className="space-y-6">
            <section
              aria-label="Activity"
              className="border"
              style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
            >
              <div className="border-b px-4 py-3" style={{ borderColor: CRM_COLORS.line }}>
                <h2 className="text-[13px] font-medium">Today&apos;s ledger</h2>
              </div>
              <ol className="px-4 py-3">
                {CRM_ACTIVITY.map((entry) => (
                  <li
                    key={entry.time}
                    className="flex gap-3 border-b py-2.5 last:border-b-0"
                    style={{ borderColor: "#EAE6DB" }}
                  >
                    <span className={`${mono.className} pt-0.5 text-[10px] tabular-nums opacity-50`}>
                      {entry.time}
                    </span>
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor:
                          entry.kind === "win"
                            ? CRM_COLORS.green
                            : entry.kind === "flag"
                              ? CRM_COLORS.amber
                              : CRM_COLORS.line,
                      }}
                    />
                    <p className="text-[12px] leading-relaxed opacity-80">{entry.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section
              aria-label="Tasks"
              className="border"
              style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
            >
              <div
                className="flex items-baseline justify-between border-b px-4 py-3"
                style={{ borderColor: CRM_COLORS.line }}
              >
                <h2 className="text-[13px] font-medium">Tasks due</h2>
                <span className={`${mono.className} text-[10px] opacity-50`}>4</span>
              </div>
              <ul className="px-4 py-2">
                {CRM_TASKS.map((task) => (
                  <li
                    key={task.text}
                    className="flex items-start gap-2.5 border-b py-2.5 last:border-b-0"
                    style={{ borderColor: "#EAE6DB" }}
                  >
                    <span
                      className="mt-1 h-3 w-3 shrink-0 border"
                      style={{ borderColor: task.urgent ? CRM_COLORS.amber : "#B5AE9C" }}
                    />
                    <div className="min-w-0">
                      <p className="text-[12px] leading-snug">{task.text}</p>
                      <p
                        className={`${mono.className} mt-0.5 text-[10px] uppercase tracking-[0.1em]`}
                        style={{ color: task.urgent ? CRM_COLORS.amber : undefined, opacity: task.urgent ? 1 : 0.5 }}
                      >
                        {task.due}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <p className={`${mono.className} px-1 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
              {CRM_SITE.version} &middot; {CRM_SITE.sync}
            </p>
          </aside>
        </div>
      </div>
    </TemplateChrome>
  );
}
