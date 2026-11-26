import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: () => (
    <div
      className="flex h-full w-full items-center justify-center p-4"
      style={{
        backgroundColor: "#F4F7FB",
        backgroundImage:
          "linear-gradient(to right, #DCE8F7 1px, transparent 1px), linear-gradient(to bottom, #DCE8F7 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      <article className="w-full max-w-[236px] rounded-none border border-[#0E2A4D] bg-[#F4F7FB] p-1 text-[#0E2A4D]">
        <div className="border border-[#94B3D8] p-3">
          <div className="flex items-center justify-between border-b border-[#94B3D8] pb-2">
            <span
              className="bg-[#0E2A4D] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F4F7FB]"
              style={{ clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)" }}
            >
              DWG-01
            </span>
            <span className="font-mono text-[10px] font-semibold text-[#1D5BB8]">SCALE 1:1</span>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold tracking-tight">CloudLink</p>
              <p className="mt-0.5 font-mono text-[10px] text-[#355377]">ORTHO · REV 0.6</p>
            </div>
            <div className="flex h-10 w-12 items-center justify-center border border-[#94B3D8] bg-[#EDF3FA]">
              <div className="h-5 w-5 rounded-none border border-[#1D5BB8]" />
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-2 border-t border-dashed border-[#94B3D8] pt-1.5 font-mono text-[9px] text-[#355377]">
            <span>VELLUM LIGHT</span>
            <span className="text-right font-bold text-[#0F766E]">PASS</span>
          </div>
        </div>
      </article>
    </div>
  ),
  button: () => (
    <button
      style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)" }}
      className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#0E2A4D] bg-[#0E2A4D] px-4 py-2.5 font-mono text-xs font-bold text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8] focus-visible:ring-offset-2"
    >
      <span className="text-[#7CC4FA]">[01]</span>
      <span>INSPECT SHEET</span>
    </button>
  ),
  card: () => (
    <article className="rounded-none border border-[#0E2A4D] bg-[#F4F7FB] p-3 text-[#0E2A4D]">
      <p className="font-mono text-[10px] font-bold text-[#1D5BB8]">DWG-01 · REV 2026</p>
      <p className="mt-1 text-sm font-extrabold">Schematic Module</p>
      <p className="mt-1 font-mono text-xs text-[#355377]">12px / 48px coordinate grid</p>
    </article>
  ),
  input: () => (
    <input
      aria-label="Drafting identifier"
      placeholder="DWG-NO or subsystem..."
      className="min-h-11 w-full rounded-none border border-[#0E2A4D] bg-[#F4F7FB] px-3 py-2 font-mono text-xs text-[#0E2A4D] placeholder:text-[#355377] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]"
    />
  ),
} satisfies StylePreviewComponents;

export default preview;
