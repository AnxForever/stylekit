import { useId } from "react";
import type { StylePreviewComponents } from "../types";

// A fixed shoreline with separate exposures for each cassette in the archive.
const exposures = [
  ["#27215d", "#dc518a", "#ffa16e", "#fff4ac"],
  ["#174069", "#3bbeca", "#ffdd90", "#fff3d2"],
  ["#180f32", "#71319c", "#fc467d", "#76ecff"],
  ["#0c193b", "#235390", "#59b4cc", "#bedfff"],
  ["#1b1238", "#502e7f", "#af6cd8", "#ffcca6"],
  ["#251741", "#9e3746", "#ff9d57", "#ffedb1"],
];

export function Shoreline({ tape = 0, position = 0.4 }: { tape?: number; position?: number }) {
  const id = useId();
  const [night, cloud, horizon, light] = exposures[tape];
  const sun = 522 - 72 * position;
  return (
    <svg aria-hidden="true" viewBox="0 0 720 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor={night} />
          <stop offset=".46" stopColor={cloud} />
          <stop offset=".62" stopColor={horizon} />
          <stop offset=".64" stopColor={cloud} />
          <stop offset=".9" stopColor={night} />
          <stop offset="1" stopColor="#0b0821" />
        </linearGradient>
        <pattern id={`${id}-lines`} width="8" height="5" patternUnits="userSpaceOnUse">
          <path stroke="#110923" strokeOpacity=".35" strokeWidth="1.7" d="M0 0h8" />
        </pattern>
        <pattern id={`${id}-windows`} width="18" height="14" patternUnits="userSpaceOnUse">
          <path stroke={light} opacity=".79" strokeWidth="2.5" d="M0 2h5m4 6h4" />
        </pattern>
        <g id={`${id}-pole`} fill="#130e26" stroke="#130e26">
          <path d="M-5 0H5L9 392H-8zM-47 15H44v5h-91zM-33 43H32v4h-65zM-17 60H0v39h-17z" />
          <path d="M-40 7v10m13-10v10m52-10v10m11-10v10M-26 36v8m50-8v8" strokeWidth="5" />
          <path d="M-36 17L0 48l34-31M3 119Q-65 39-68 102" strokeWidth="3" fill="none" />
          <path d="M-80 103h24" stroke={light} strokeWidth="4" />
        </g>
      </defs>
      <rect width="720" height="450" fill={`url(#${id}-sky)`} />
      <circle cx={sun} cy={160 + 77 * position} r="69" fill={light} />
      <path fill={horizon} opacity=".66" d="M290 160l111-6 56 6 117 3-169 5zM105 121l200-5 59 7-171 2zM420 223l100-8 157-4-71 8zM0 202l184-11 238 12-150 1z" />
      <path fill={night} opacity=".6" d="M0 200l122 39 22-3 25 9 26-1 76 19 34-7 46 12 61-5 36 12 88-17 32-20 43 2 109-49v90H0z" />
      <path fill="#21163c" d="M0 232h70v-33h47v24h26v-9h20v40h20v-26h26v-21h26v47h13v-16h20v21h22v-48h22v26h14v-13h32v34h32v-15h11v23h17v15H0zM557 281v-18h24v-34h22v14h42v-34h44v-36h31v108z" />
      <path fill={`url(#${id}-windows)`} d="M74 203h34v58H74zM214 214h14v51h-14zM295 219h13v45h-13zM332 228h19v40h-19zM581 249h62v20h-62zM654 214h21v47h-21z" />
      <g transform={`translate(${sun} 0)`} fill={light} opacity=".8">
        <path d="M-35 284h66l-10 3h-56zM-22 290h64l-29 3h-51zM-45 299h73l-16 3h-39zM0 306h51l-17 2h-47zM-56 314h91l-47 4h-19zM-9 327h63l-15 3H-8zM-41 339h43l-10 3h-42z" />
      </g>
      <path stroke={horizon} strokeWidth="2" opacity=".6" d="M0 284h240m10 0h90m-166 7h228m-398 5h137m151 5h77m182-11h136m-102 9h145M35 310h246m-81 7h170m192-2h170m-395 11h71m-397 8h232" />
      <g fill="none" stroke="#140e28" strokeWidth="2.5">
        <path d="M-50 -20Q235 200 580 32Q710 6 822-71M-50 -7Q235 209 593 32Q741 4 788-44M-50 51Q265 245 605 61L740 6M-40 121Q206 270 620 62L755 22M-60 -41Q72 300 165 174Q284 331 363 240Q460 332 611 41L770-2" />
      </g>
      <use href={`#${id}-pole`} transform="translate(620 25) rotate(-3)" />
      <use href={`#${id}-pole`} transform="translate(165 168) scale(.59)" />
      <use href={`#${id}-pole`} transform="translate(363 236) scale(.35)" />
      <path fill="#0d0b1f" d="M0 323l720 29v98H0z" />
      <path d="M0 326l720 29M0 362l720 26M-40 300l800 37M-40 311l800 36" stroke="#0b0920" strokeWidth="6" />
      <path d="M0 329l720 28M0 373l720 4" stroke={cloud} strokeWidth="2" />
      <path stroke="#100c22" strokeWidth="9" d="M36 302v36m96-31v36m104-31v36m117-31v36m133-29v36m142-29v36" />
      <path d="M0 354l216 5M197 388l201-3M471 397l249-2" stroke={light} opacity=".7" strokeWidth="3" />
      <path stroke="#ff00ff" opacity=".55" d="M0 181h172m196 120h178m-240 79h414M0 438h517" strokeWidth="3" />
      <path stroke="#00ffff" opacity=".58" d="M0 178h171m327 122h137M0 434h523m-94 6h245" strokeWidth="2" />
      <rect width="720" height="450" fill={`url(#${id}-lines)`} />
    </svg>
  );
}

const preview = {
  coverPreview: ({ locale } = {}) => (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[#100b22] px-[8%] font-mono font-bold text-white [container-type:size] [text-shadow:1px_2px_#120a21]">
      <Shoreline />
      <div className="absolute inset-x-[8%] top-[9%] flex justify-between text-[11px] tracking-wider">
        <span>STILL</span><span>SP &nbsp; A-01</span>
      </div>
      <span className="relative text-[min(12cqw,19cqh)] leading-[.94] font-black italic [text-shadow:-2px_0_#00ffff,2px_1px_#ff00ff,2px_3px_#140c23]">
        {locale === "zh" ? <>午夜<br />公路</> : <>MIDNIGHT<br />DRIVE</>}
      </span>
      <div className="absolute inset-x-[8%] bottom-[9%] flex justify-between border-b-2 border-white/40 pb-1 text-[11px]">
        <span>AUG 24 1989</span><span className="text-[#fff684]">00:53:47</span>
        <span className="absolute -bottom-0.5 h-0.5 w-[40%] bg-[#fff684]" />
      </div>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
