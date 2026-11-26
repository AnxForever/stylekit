import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#F7F3EA] p-4">
      <article className="w-full max-w-[236px] rounded-none border border-[#D9D1C1] border-t-[3px] border-t-[#C93B2B] bg-[#FBF8F1] p-3.5 text-[#141311]">
        <div className="border-t-2 border-[#141311] pt-0.5">
          <div className="flex justify-between border-b border-[#141311] border-t border-t-[#141311] py-1 font-mono text-[9px] tracking-wider">
            <span className="font-bold text-[#C93B2B]">PLATE I</span>
            <span className="text-[#59544B]">VOL. IV · 2026</span>
          </div>
        </div>
        <p className="mt-2.5 font-serif text-lg font-bold tracking-tight">
          Monograph<span className="text-[#C93B2B]">.</span>
        </p>
        <p className="mt-1 font-serif text-[11px] italic text-[#3B3832]">
          Archival broadsheet rules &amp; colophon index.
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-[#D9D1C1] pt-2 font-mono text-[9px] text-[#59544B]">
          <span>FOLIO I–IV</span>
          <span className="font-bold text-[#141311]">#C93B2B</span>
        </div>
      </article>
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
