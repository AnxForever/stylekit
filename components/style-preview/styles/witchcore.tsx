import { useId } from "react";
import type { StylePreviewComponents } from "../types";

// The imaginary month has four equal quarters. Index 0 is the dark moon.
export function moonPath(index: number) {
  const bend = Math.cos(index * Math.PI / 14);
  const side = index <= 14 ? 1 : 0;
  const sweep = bend < 0 ? side : 1 - side;
  return `M0 -100A100 100 0 0 ${side} 0 100A${Math.abs(bend * 100).toFixed(3)} 100 0 0 ${sweep} 0 -100Z`;
}

const star = "M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12";
const ticks = Array.from({ length: 28 }, (_, i) => i);

export function AlmanacDial({ index }: { index: number }) {
  const id = useId();
  return (
    <svg aria-hidden="true" viewBox="-250 -250 500 500" className="size-full" fill="none" stroke="#d4af69">
      <defs>
        <radialGradient id={`${id}-aura`}>
          <stop stopColor="#a177a7" stopOpacity=".64" />
          <stop offset="1" stopColor="#422558" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-stipple`} width="7" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 1h1m2 3h2" stroke="#5f3c59" strokeWidth="1.5" />
        </pattern>
        <g id={`${id}-wing`} strokeWidth="1.6" fill="#251932">
          <path d="M3 6Q16 -11 37 -14T89 -29C87 4 65 18 41 18C49 42 21 52 27 72Q3 49 3 6Z" />
          <path d="M4 9Q26 -3 83 -21M4 9Q32 13 66 2M4 9Q20 12 41 18M5 10Q21 24 26 57M5 10Q31 27 27 41M16 7Q50 3 54 -13M12 10Q24 15 28 26" fill="none" />
          <path d="M38 18Q74 7 87 -24M12 1Q44 -10 69 -17" strokeWidth="3" fill="none" />
          <circle cx="42" cy="0" r="7" fill="#c5a16c" /><circle cx="42" cy="0" r="4" />
          <path d="M32 20l3 6-6 9-1-10Z" fill="#d9b974" />
          <path d="M3 6Q9 -15 19 -17" fill="none" />
        </g>
      </defs>
      <circle r="246" fill={`url(#${id}-aura)`} stroke="none" />
      <g opacity=".6">
        <circle r="214" /><circle r="207" /><circle r="183" strokeDasharray="2 4" />
        <circle r="115" /><circle r="123" strokeDasharray="1 5" />
        <path d="M-241 0H241M0 -240V224M-150 -150L150 150M150 -150L-150 150" opacity=".5" />
        <ellipse rx="213" ry="94" transform="rotate(-32)" />
        <ellipse rx="213" ry="94" transform="rotate(32)" />
      </g>
      {ticks.map((i) => (
        <g key={i} transform={`rotate(${(i * 360 / 28).toFixed(3)})`}>
          <path d="M0 -207v14m-8-14v6m16-6v6" />
          {i === index ? <path fill="#ffdfa3" d="M0 -222l8 14-8 30-8-30z" /> : <circle cy="-190" r={i % 7 ? 1.6 : 4} fill="#e3c48c" />}
        </g>
      ))}
      <g fill="#ffde98" stroke="none">
        {[[0,-233],[-232,0],[232,0],[0,231],[101,-131],[159,44],[-104,116],[-156,-47],[-36,-151],[50,130]].map(([x,y]) => (
          <path key={`${x}:${y}`} d={star} transform={`translate(${x} ${y})`} />
        ))}
      </g>
      <circle r="100" fill="#322744" />
      <path d={moonPath(index)} fill="#f8e4b2" stroke="none" />
      <path d="M-69-45q3-23 28-14t36-6q17-25 31-14t7 28q-11 18 15 23t14 25q-8 11-28 8T6 23q-3 19-21 11t-9-25q8-16-19-22t-26-32M-60 34q13-8 18 12t-8 17q-20-9-10-29M12 60q5-13 24-8t9 17q-21 16-33-9" fill="#946872" opacity=".26" stroke="none" />
      <circle r="100" fill={`url(#${id}-stipple)`} opacity=".42" />
      <g stroke="#a5796d" opacity=".6">
        <circle cx="-36" cy="-33" r="16" /><circle cx="-44" cy="-42" r="5" />
        <circle cx="35" cy="45" r="9" /><circle cx="51" cy="55" r="5" /><circle cx="66" cy="-38" r="12" />
      </g>
      <g transform="translate(0 144)">
        <use href={`#${id}-wing`} /><use href={`#${id}-wing`} transform="scale(-1 1)" />
        <ellipse cy="14" rx="5" ry="20" fill="#d6b679" /><circle r="6" fill="#211529" />
      </g>
    </svg>
  );
}

const preview = {
  coverPreview: ({ locale } = {}) => (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_30%_50%,#40213e,#0d0b14_80%)] font-serif text-[#f7e8cb] [container-type:inline-size]">
      <div className="aspect-square w-[53%] shrink-0"><AlmanacDial index={10} /></div>
      <div className="w-[41%] pl-[2%]">
        <p className="text-[clamp(9px,3.4cqw,14px)] tracking-[.13em] text-[#e0bc7b]">{locale === "zh" ? "第十一夜" : "NIGHT XI"}</p>
        <p className="my-[3cqw] text-[10cqw] leading-[.98]">{locale === "zh" ? "盈凸月" : <>Waxing<br /><i>Gibbous</i></>}</p>
        <div className="flex gap-[2cqw] border-t border-[#d4af69]/50 pt-[3cqw]">
          {[0, 7, 10, 14, 21].map((phase) => (
            <svg key={phase} aria-hidden="true" className="size-[5cqw]" viewBox="-112 -112 224 224">
              <circle r="100" fill="#39264c" stroke="#d4af69" strokeWidth="12" />
              <path d={moonPath(phase)} fill="#f8e4b2" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
