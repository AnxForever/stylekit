import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const SERIF = '"Playfair Display", "Times New Roman", Georgia, serif';

const preview = {
  button: () => (
    <div className="flex flex-wrap items-center gap-3">
      <button className="px-5 py-3 rounded-full bg-[#e97b61] text-white text-sm font-medium hover:bg-[#d9644e] active:scale-[0.98] transition-colors">
        Read the issue
      </button>
      <button className="px-5 py-3 rounded-full border border-[#24211f]/25 text-[#24211f] text-sm font-medium hover:border-[#24211f] transition-colors">
        Archive
      </button>
    </div>
  ),
  card: () => (
    <article className="bg-[#fffdf8] border-y border-[#24211f]/18 py-4 px-1">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#d9644e]">
          Field Note · 06 Min
        </span>
        <span className="text-[11px] font-mono text-[#24211f]/55">PRINT</span>
      </div>
      <h3
        className="text-xl font-normal text-[#24211f] mb-1.5 leading-snug"
        style={{ fontFamily: SERIF }}
      >
        The quiet rhythm of warm paper
      </h3>
      <p className="text-sm leading-relaxed text-[#24211f]/70">
        Serif display headlines anchored by hairline dividers and unhurried
        whitespace.
      </p>
    </article>
  ),
  input: () => (
    <input
      type="text"
      placeholder="Search the archive..."
      className="w-full bg-[#fffdf8] border-b border-[#24211f]/30 px-1 py-3 text-[#24211f] placeholder:text-[#24211f]/45 focus:outline-none focus:border-[#e97b61] transition-colors"
    />
  ),
  // Cover archetype: print spread compressed to a card. Masthead, oversized
  // serif promise, one lead sentence, and a sunlit plate — all at legible size.
  coverPreview: ({ locale } = {}) => (
    <div className="flex h-full w-full flex-col bg-[#fffdf8] p-4 text-[#24211f]">
      <div className="flex items-baseline justify-between border-b border-[#24211f]/18 pb-1.5">
        <span
          className="text-[10px] font-semibold tracking-[0.18em]"
          style={{ fontFamily: SERIF }}
        >
          MOBILE EDITORIAL
        </span>
        <span className="font-mono text-[6.5px] tracking-[0.16em] text-[#24211f]/50">
          ISSUE 14 · 2026
        </span>
      </div>

      <div className="mt-3 flex min-h-0 flex-1 gap-3">
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <p className="font-mono text-[6.5px] font-semibold uppercase tracking-[0.2em] text-[#e97b61]">
              {previewCopy(
                locale,
                "每周读者 · 6 分钟",
                "WEEKLY READER · 06 MIN",
              )}
            </p>
            <h3
              className="mt-1.5 text-[20px] font-normal leading-[1.05] tracking-tight"
              style={{ fontFamily: SERIF }}
            >
              {previewCopy(locale, "读进", "Reading,")}
              <br />
              {previewCopy(locale, "口袋里。", "in your pocket.")}
            </h3>
            <p className="mt-2 text-[8px] leading-[1.55] text-[#5c5347]">
              {previewCopy(
                locale,
                "衬线大标、暖纸与细线，把纸刊的呼吸节奏塞进一屏。",
                "Serif headlines and warm paper — a print rhythm that survives the scroll.",
              )}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#24211f]/12 pt-1.5 font-mono text-[6px] tracking-[0.14em] text-[#24211f]/55">
            <span>{previewCopy(locale, "第 14 期", "NO. 14")}</span>
            <span className="font-semibold text-[#e97b61]">READ →</span>
          </div>
        </div>

        <div className="w-[36%] overflow-hidden border border-[#24211f]/12 bg-[#EFE8DA]">
          <svg
            viewBox="0 0 110 130"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect width="110" height="130" fill="#EFE8DA" />
            <polygon points="0,0 74,0 38,130 0,130" fill="#E4D9C4" />
            <circle cx="68" cy="40" r="15" fill="#e97b61" />
            <path
              d="M22 114 L22 64 A28 28 0 0 1 78 64 L78 114 Z"
              fill="#FFFDF8"
              stroke="#24211f"
              strokeWidth="1"
            />
            <polygon
              points="22,114 48,74 78,74 78,114"
              fill="#D4C7B0"
              fillOpacity="0.65"
            />
            <line
              x1="12"
              y1="114"
              x2="98"
              y2="114"
              stroke="#24211f"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
