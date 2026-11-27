import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const SERIF = '"Playfair Display", "Times New Roman", Georgia, serif';

const preview = {
  button: () => (
    <div className="relative p-6 bg-[#F7F5F1]">
      <div className="flex flex-wrap gap-3">
        <button className="px-7 py-3.5 bg-[#141210] text-[#F7F5F1] uppercase tracking-[0.2em] text-[11px] hover:bg-[#9A7B4F] transition-colors duration-500">
          Book appointment
        </button>
        <button className="px-7 py-3.5 bg-transparent text-[#141210] border border-[#141210] uppercase tracking-[0.2em] text-[11px] hover:bg-[#141210] hover:text-[#F7F5F1] transition-colors duration-500">
          View collection
        </button>
      </div>
    </div>
  ),
  card: () => (
    <div className="p-4 bg-[#F7F5F1]">
      <article className="group bg-[#F7F5F1]">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#ECE7DF] border border-[#141210]/12 flex items-center justify-center p-6">
          <svg
            viewBox="0 0 160 200"
            className="w-full h-full"
            aria-hidden="true"
          >
            <path
              d="M50 22 C64 46, 96 46, 110 22 L126 52 L118 178 L42 178 L34 52 Z"
              fill="#141210"
            />
            <path
              d="M66 34 L80 96 L94 34"
              fill="#2A241E"
              stroke="#9A7B4F"
              strokeWidth="1.2"
            />
            <line
              x1="80"
              y1="96"
              x2="80"
              y2="178"
              stroke="#F7F5F1"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
          </svg>
        </div>
        <div className="pt-4 border-t border-[#141210]/15 mt-4">
          <p className="uppercase tracking-[0.3em] text-[10px] text-[#9A7B4F] mb-1">
            Look 01
          </p>
          <h3 className="text-xl text-[#141210]" style={{ fontFamily: SERIF }}>
            The Camel Coat
          </h3>
        </div>
      </article>
    </div>
  ),
  input: () => (
    <div className="relative p-6 bg-[#F7F5F1]">
      <input
        type="email"
        placeholder="Your email"
        className="w-full px-0 py-3 bg-transparent border-b border-[#141210]/25 text-[#141210] placeholder-[#141210]/40 uppercase tracking-[0.15em] text-xs focus:outline-none focus:border-[#9A7B4F] transition-colors duration-500"
      />
    </div>
  ),
  // Cover archetype: couture spread. Porcelain paper, gold hairlines, oversized
  // Didone headline and one 4:5 fabric plate — no gradients, no soft shadows.
  coverPreview: ({ locale } = {}) => (
    <div className="flex h-full w-full flex-col bg-[#F7F5F1] p-4 text-[#141210]">
      <div className="flex items-baseline justify-between border-b border-[#9A7B4F]/50 pb-1.5">
        <span
          className="text-[10px] font-semibold tracking-[0.28em]"
          style={{ fontFamily: SERIF }}
        >
          MAISON
        </span>
        <span className="font-mono text-[6px] tracking-[0.2em] text-[#6B6259]">
          {previewCopy(locale, "型录 · 第四期", "LOOKBOOK · VOL. IV")}
        </span>
      </div>

      <div className="mt-3 flex min-h-0 flex-1 gap-3">
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <p className="font-mono text-[6.5px] font-semibold tracking-[0.24em] text-[#9A7B4F]">
              {previewCopy(locale, "2026 秋冬", "AUTUMN 2026")}
            </p>
            <h3
              className="mt-1.5 text-[21px] leading-[1.02] tracking-tight"
              style={{ fontFamily: SERIF }}
            >
              {previewCopy(locale, "丝绸", "The Silk")}
              <br />
              {previewCopy(locale, "季节", "Season")}
            </h3>
            <p
              className="mt-2 text-[8px] leading-[1.55] text-[#6B6259]"
              style={{ fontFamily: SERIF }}
            >
              {previewCopy(
                locale,
                "象牙丝绸、黑色墨线与一根金线，只留下经得起时间的单品。",
                "Ivory silk, black ink and a single gold thread — only the pieces that last.",
              )}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#141210]/12 pt-1.5">
            <span className="text-[6.5px] font-semibold uppercase tracking-[0.2em] text-[#141210]">
              {previewCopy(locale, "查看型录", "VIEW THE LOOKS")}
            </span>
            <span className="font-mono text-[6px] tracking-[0.18em] text-[#9A7B4F]">
              IV
            </span>
          </div>
        </div>

        <div className="relative w-[38%] overflow-hidden bg-[#E8E3DB]">
          <svg
            viewBox="0 0 160 200"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect width="160" height="200" fill="#E8E3DB" />
            <path
              d="M0 60 C 40 90, 70 40, 100 80 C 130 120, 150 90, 160 110 L160 200 L0 200 Z"
              fill="#DCD4C7"
            />
            <path
              d="M50 22 C64 46, 96 46, 110 22 L126 52 L118 178 L42 178 L34 52 Z"
              fill="#141210"
            />
            <path
              d="M66 34 L80 96 L94 34"
              fill="#2A241E"
              stroke="#9A7B4F"
              strokeWidth="1.2"
            />
            <line
              x1="80"
              y1="96"
              x2="80"
              y2="178"
              stroke="#F7F5F1"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <rect
              x="118"
              y="0"
              width="1.5"
              height="200"
              fill="#9A7B4F"
              opacity="0.8"
            />
          </svg>
        </div>
      </div>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
