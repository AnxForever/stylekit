import type { ReactNode } from "react";

import { CRM_COLORS, type CrmDeal, type CrmKpi, type CrmStage } from "../_data";
import { mono } from "../_fonts";

const STAGE_STYLES: Record<CrmStage, { bg: string; fg: string }> = {
  Qualified: { bg: "#E9E5D9", fg: CRM_COLORS.ink },
  Proposal: { bg: "#DFE8E3", fg: CRM_COLORS.green },
  Negotiation: { bg: "#F0E6D2", fg: CRM_COLORS.amber },
  Closing: { bg: CRM_COLORS.green, fg: CRM_COLORS.paper },
};

export function StageChip({ stage }: { stage: CrmStage }) {
  const style = STAGE_STYLES[stage];
  return (
    <span
      className={`${mono.className} inline-block px-2 py-0.5 text-[10px] uppercase tracking-[0.08em]`}
      style={{ backgroundColor: style.bg, color: style.fg }}
    >
      {stage}
    </span>
  );
}

export function OwnerDot({ initials }: { initials: string }) {
  return (
    <span
      className={`${mono.className} flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px]`}
      style={{ backgroundColor: CRM_COLORS.ink, color: CRM_COLORS.paper }}
    >
      {initials}
    </span>
  );
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className="relative shrink-0 transition-colors"
      style={{ width: 34, height: 18, backgroundColor: checked ? CRM_COLORS.green : "#CFC9BA" }}
    >
      <span
        aria-hidden="true"
        className="absolute top-0.5 transition-transform"
        style={{
          left: 2,
          width: 14,
          height: 14,
          backgroundColor: CRM_COLORS.paper,
          transform: checked ? "translateX(16px)" : "translateX(0)",
        }}
      />
    </button>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`border ${className}`}
      style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
    >
      {children}
    </section>
  );
}

export function PanelHeader({ title, meta }: { title: string; meta?: ReactNode }) {
  return (
    <div
      className="flex items-baseline justify-between gap-3 border-b px-5 py-3"
      style={{ borderColor: CRM_COLORS.line }}
    >
      <h2 className="text-[13px] font-medium">{title}</h2>
      {meta ? (
        <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>{meta}</p>
      ) : null}
    </div>
  );
}

export function DealCard({ deal }: { deal: CrmDeal }) {
  return (
    <article
      className="border px-3 py-2.5 transition-transform motion-safe:hover:-translate-y-0.5"
      style={{
        borderColor: CRM_COLORS.line,
        backgroundColor: CRM_COLORS.paper,
        boxShadow: deal.hot ? `2px 2px 0 ${CRM_COLORS.green}` : "none",
      }}
    >
      <p className="text-[13px] leading-snug">{deal.company}</p>
      <div className="mt-2 flex items-center justify-between">
        <p className={`${mono.className} text-[12px] tabular-nums`}>{deal.value}</p>
        <div className="flex items-center gap-1.5">
          <span className={`${mono.className} text-[9px] uppercase opacity-45`}>{deal.days}</span>
          <OwnerDot initials={deal.owner} />
        </div>
      </div>
    </article>
  );
}

export function KpiCard({ kpi, index }: { kpi: CrmKpi; index: number }) {
  return (
    <div
      className={`px-4 py-4 md:px-5 md:py-5 ${index % 2 === 1 ? "border-l" : ""} ${index >= 2 ? "border-t xl:border-t-0 xl:border-l" : ""}`}
      style={{ borderColor: CRM_COLORS.line }}
    >
      <p className={`${mono.className} text-[10px] uppercase tracking-[0.18em] opacity-55`}>{kpi.label}</p>
      <p className={`${mono.className} mt-2 text-xl tabular-nums md:text-2xl`}>{kpi.value}</p>
      <p className="mt-1.5 flex items-baseline gap-2 text-[11px]">
        <span className={mono.className} style={{ color: kpi.up ? CRM_COLORS.green : CRM_COLORS.amber }}>
          {kpi.delta}
        </span>
        <span className="opacity-50">{kpi.note}</span>
      </p>
    </div>
  );
}
