import type { CareKey } from "./care";

const TUB = "M1.5 3.5l1.8 9.5h10.4l1.8-9.5M1.5 3.5q1.6-1.8 3.4 0t3.6 0 3.6 0 3.4 0";
const IRON = "M2 12.5h13.2c0-4-1.2-7.6-4.4-7.6H6.2V3.4M2 12.5c.6-3 2.4-5.4 4.6-6.6";
const DOTS: Record<string, number> = { low: 1, normal: 2, medium: 2, high: 3 };

/** Care symbols as line drawings. A cross means do not. */
export function CareSymbol({ kind, value }: { kind: CareKey; value: string }) {
  const dots = kind === "dry" || kind === "iron" ? DOTS[value] ?? 0 : 0;
  const middle = kind === "iron" ? { x: 9.2, y: 9.6 } : { x: 8.5, y: 7.5 };
  return (
    <svg viewBox="0 0 17 15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".9" strokeLinejoin="round" strokeLinecap="round">
      {kind === "wash" && <path d={TUB} />}
      {kind === "bleach" && <path d="M8.5 1.8l7 11.6h-14z" />}
      {kind === "dry" && <><rect x="2" y="1.5" width="13" height="12" /><circle cx="8.5" cy="7.5" r="4.6" /></>}
      {kind === "iron" && <path d={IRON} />}
      {kind === "clean" && <circle cx="8.5" cy="7.5" r="5.8" />}
      {kind === "bleach" && value === "oxygen" && <path d="M7 4.6l-4.5 8.4M9.6 4.2l-4.8 9" />}
      {(kind === "wash" || kind === "clean") && value !== "no" && (
        <text x="8.5" y={kind === "wash" ? 11 : 10} textAnchor="middle" fontSize={kind === "wash" ? 5.6 : 7} fontWeight="600" fill="currentColor" stroke="none">{kind === "wash" ? value : "P"}</text>
      )}
      {Array.from({ length: dots }, (_, i) => (
        <circle key={i} cx={middle.x + (i - (dots - 1) / 2) * 2.4} cy={middle.y} r=".75" fill="currentColor" stroke="none" />
      ))}
      {value === "no" && <path d="M2.2 1.6l12.6 12M14.8 1.6l-12.6 12" />}
    </svg>
  );
}
