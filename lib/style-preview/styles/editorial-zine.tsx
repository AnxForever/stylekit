import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  // Cover archetype: Swiss broadsheet monograph. Full-bleed archival newsprint
  // with 2.5px + 1px double-rule masthead, monumental serif nameplate with
  // vermilion square stop, colophon ledger, and 4 print-ink plate cards.
  coverPreview: ({ locale } = {}) => (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden bg-[#F7F3EA] px-4 py-3 text-[#141311]">
      {/* Double-rule broadsheet masthead */}
      <div>
        <div className="border-t-[2.5px] border-[#141311] pt-[2px]">
          <div className="flex items-center justify-between border-y border-[#141311] py-1 font-mono text-[7.5px] tracking-[0.14em]">
            <span className="font-bold text-[#C93B2B]">VOL. IV · NO. 12</span>
            <span className="pr-[56px] text-[#59544B]">ARCHIVAL PRESS · 2026</span>
          </div>
        </div>

        {/* Nameplate + Colophon Split */}
        <div className="mt-2.5 grid grid-cols-[1.28fr_0.72fr] gap-3 border-b border-[#D9D1C1] pb-2.5">
          <div>
            <p className="font-serif text-[21px] font-bold leading-[1.02] tracking-tight text-[#141311]">
              Monograph<span className="text-[#C93B2B]">.</span>
            </p>
            <p className="mt-1.5 font-serif text-[9.5px] italic leading-snug text-[#3B3832]">
              {previewCopy(
                locale,
                "独立技术刊物与瑞士报刊版式专论。",
                "Independent technical broadsheet & monograph index.",
              )}
            </p>
          </div>
          <div className="border-l border-[#D9D1C1] pl-2.5 font-mono text-[7px] leading-tight">
            <div className="flex justify-between border-b border-[#D9D1C1] py-0.5">
              <span className="text-[#59544B]">PAPER</span>
              <span className="font-bold">#F7F3EA</span>
            </div>
            <div className="flex justify-between border-b border-[#D9D1C1] py-0.5">
              <span className="text-[#59544B]">PLATES</span>
              <span className="font-bold text-[#C93B2B]">I — IV</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-[#59544B]">TYPE</span>
              <span className="font-bold">SERIF</span>
            </div>
          </div>
        </div>
      </div>

      {/* Four editorial print-ink plate index */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { roman: "PLATE I", title: "CloudLink", meta: "GUARDRAIL", ink: "#C93B2B" },
          { roman: "PLATE II", title: "OpenPet", meta: "COMPANION", ink: "#1F4E79" },
          { roman: "PLATE III", title: "GitSkins", meta: "STUDIO", ink: "#2D6A4F" },
          { roman: "PLATE IV", title: "Virtual", meta: "CIRCUIT", ink: "#B07D2B" },
        ].map((plate) => (
          <div
            key={plate.roman}
            className="border border-[#D9D1C1] bg-[#FBF8F1] px-2 py-1.5"
            style={{ borderTopWidth: "2.5px", borderTopColor: plate.ink }}
          >
            <div className="flex items-center justify-between font-mono text-[6.5px] tracking-wider">
              <span className="font-bold" style={{ color: plate.ink }}>
                {plate.roman}
              </span>
              <span className="text-[#59544B]">{plate.meta}</span>
            </div>
            <p className="mt-0.5 font-serif text-[10.5px] font-bold leading-tight text-[#141311]">
              {plate.title}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom colophon footer rule */}
      <div className="flex items-center justify-between border-t border-[#141311] pt-1.5 font-mono text-[7px] text-[#59544B]">
        <span>FOLIO I–IV · BROADSHEET</span>
        <span className="bg-[#141311] px-1.5 py-0.5 font-bold text-[#F7F3EA]">
          {previewCopy(locale, "阅读专刊", "READ ISSUE")}
        </span>
      </div>
    </div>
  ),
  button: () => (
    <button className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#141311] bg-[#141311] px-4 py-2.5 font-mono text-xs font-semibold text-[#F7F3EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B] focus-visible:ring-offset-2">
      <span className="font-serif italic text-[#E45847]">I.</span>
      <span>READ DISPATCH</span>
    </button>
  ),
  card: () => (
    <article className="rounded-none border border-[#D9D1C1] border-t-[3px] border-t-[#C93B2B] bg-[#FBF8F1] p-3.5 text-[#141311]">
      <p className="font-mono text-[10px] font-bold text-[#C93B2B]">PLATE I</p>
      <p className="mt-1 font-serif text-base font-bold">Open-Source Almanac</p>
      <p className="mt-1 font-mono text-xs text-[#59544B]">Archival paper · Vermilion ink</p>
    </article>
  ),
  input: () => (
    <input
      aria-label="Search monograph plates"
      placeholder="Search plates or issues..."
      className="min-h-11 w-full rounded-none border border-[#141311] bg-[#FBF8F1] px-3 py-2 font-mono text-xs text-[#141311] placeholder:text-[#59544B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]"
    />
  ),
} satisfies StylePreviewComponents;

export default preview;
