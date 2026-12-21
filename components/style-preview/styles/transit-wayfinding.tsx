import type { StylePreviewComponents } from "../types";

function HallSign({ zh }: { zh: boolean }) {
  return (
    <div className="flex h-full w-full items-center bg-[#101d32]">
      <svg viewBox="0 0 1200 630" role="img" aria-label={zh ? "潮汇站线路图和到站板" : "Tidecross routes and arrivals"} className="h-full w-full">
        <rect width="1200" height="630" fill="#101d32" />
        <g transform="translate(36 22) scale(1.25)" color="#ffda39">
          <path fill="currentColor" fillRule="evenodd" d="M16 4h32q8 0 8 9v29q0 8-8 8H16q-8 0-8-8V13q0-9 8-9Zm5 5v4h22V9Zm-7 9v15h36V18Zm7 23a4 4 0 1 0-8 0 4 4 0 1 0 8 0Zm30 0a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z" />
          <path fill="currentColor" d="M19 48h8L16 62H7Zm18 0h8l12 14h-9Z" />
        </g>
        <g fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fill="#f8f7ee">
          <text x="140" y="90" fontSize="82">{zh ? "潮汇站" : "Tidecross"}</text>
          <text x="1156" y="87" fontSize="65" textAnchor="end" fill="#ffda39">08:40</text>
          <path d="M0 128H1200" stroke="#f8f7ee" strokeWidth="4" />
          <rect y="128" width="600" height="382" fill="#f8f7ee" />
          <g fill="none" strokeWidth="22" strokeLinejoin="round">
            <path d="M54 206H148L225 283H375L452 206H546" stroke="#155cca" />
            <path d="M54 319H546" stroke="#cf302b" />
            <path d="M54 432H148L225 355H375L452 432H546" stroke="#007555" />
          </g>
          <g fill="#f8f7ee" stroke="#101d32" strokeWidth="7">
            <circle cx="148" cy="206" r="15" /><circle cx="452" cy="206" r="15" />
            <circle cx="148" cy="319" r="15" /><circle cx="452" cy="319" r="15" />
            <circle cx="148" cy="432" r="15" /><circle cx="452" cy="432" r="15" />
            <rect x="278" y="260" width="44" height="118" rx="22" />
          </g>
          <path fill="#101d32" d="M285 221h30l-15 24Z" />
          <g textAnchor="middle" fontSize="36">
            <path fill="#155cca" d="M26 178h56v56H26zM518 178h56v56h-56z" />
            <text x="54" y="219">B</text><text x="546" y="219">B</text>
            <path fill="#cf302b" d="M26 291h56v56H26zM518 291h56v56h-56z" />
            <text x="54" y="332">A</text><text x="546" y="332">A</text>
            <path fill="#007555" d="M26 404h56v56H26zM518 404h56v56h-56z" />
            <text x="54" y="445">C</text><text x="546" y="445">C</text>
          </g>
          <text x="638" y="199" fontSize="47">{zh ? "即将到站" : "Arrivals"}</text>
          <text x="1158" y="197" fontSize="33" textAnchor="end">{zh ? "分钟" : "min"}</text>
          <g transform="translate(638 227)" fontSize="44">
            <path stroke="#758194" strokeWidth="2" d="M0 0H520" />
            <rect y="16" width="60" height="60" fill="#cf302b" />
            <text x="30" y="62" textAnchor="middle">A</text>
            <text x="84" y="62">{zh ? "东码头" : "East Pier"}</text>
            <text x="520" y="62" textAnchor="end" fill="#ffda39">2</text>
          </g>
          <g transform="translate(638 319)" fontSize="44">
            <path stroke="#758194" strokeWidth="2" d="M0 0H520" />
            <rect y="16" width="60" height="60" fill="#155cca" />
            <text x="30" y="62" textAnchor="middle">B</text>
            <text x="84" y="62">{zh ? "老磨坊" : "Old Mill"}</text>
            <text x="520" y="62" textAnchor="end" fill="#ffda39">4</text>
          </g>
          <g transform="translate(638 411)" fontSize="44">
            <path stroke="#758194" strokeWidth="2" d="M0 0H520" />
            <rect y="16" width="60" height="60" fill="#007555" />
            <text x="30" y="62" textAnchor="middle">C</text>
            <text x="84" y="62">{zh ? "山顶公园" : "Hill Park"}</text>
            <text x="520" y="62" textAnchor="end" fill="#ffda39">6</text>
          </g>
          <rect y="510" width="1200" height="120" fill="#ffda39" />
          <g transform="translate(38 531) scale(1.2)" color="#101d32"><path fill="currentColor" d="M2 27h41L27 11l7-7 28 28-28 28-7-7 16-16H2Z" /></g>
          <text x="140" y="592" fontSize="64" fill="#101d32">{zh ? "2 号站台" : "Platform 2"}</text>
          <text x="1158" y="588" fontSize="48" fill="#101d32" textAnchor="end">{zh ? "步行 3 分钟" : "3 min walk"}</text>
        </g>
      </svg>
    </div>
  );
}

const preview = {
  coverPreview: (context) => <HallSign zh={context?.locale === "zh"} />,
  button: (context) => (
    <button type="button" className="min-h-11 rounded-none bg-[#ffda39] px-5 py-3 font-bold text-[#101d32] hover:underline active:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32]">
      {context?.locale === "zh" ? "全部线路" : "All lines"}
    </button>
  ),
  card: (context) => (
    <article className="rounded-none border-2 border-[#101d32] bg-[#101d32] p-5 text-[#f8f7ee]">
      <h3 className="text-3xl font-bold">A · {context?.locale === "zh" ? "东码头" : "East Pier"}</h3>
      <p>{context?.locale === "zh" ? "右转去 2 号站台 · 步行 3 分钟" : "Turn right for platform 2 · 3 min walk"}</p>
    </article>
  ),
  input: (context) => (
    <label className="grid gap-2 font-bold text-[#101d32]">
      {context?.locale === "zh" ? "查找车站" : "Find a stop"}
      <input type="search" className="min-h-11 w-full rounded-none border-2 border-[#101d32] bg-[#f8f7ee] px-3 text-base text-[#101d32] placeholder:text-[#40516a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32]" />
    </label>
  ),
} satisfies StylePreviewComponents;

export default preview;
