import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#FAF9F5] p-4">
      <article className="w-full max-w-[236px] rounded-none border border-[#0A0A0A] bg-white text-[#0A0A0A] shadow-[4px_4px_0_#0A0A0A]">
        <div
          className="flex items-center justify-between border-b border-[#0A0A0A] px-3 py-2.5"
          style={{
            backgroundColor: "#7CC4FA",
            backgroundImage:
              "linear-gradient(90deg, rgba(35,112,232,0.28) 6px, transparent 6px), linear-gradient(rgba(35,112,232,0.28) 6px, transparent 6px)",
            backgroundSize: "18px 18px",
          }}
        >
          <span className="bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
            (01) POSTER
          </span>
          <span className="flex h-6 w-6 items-center justify-center bg-[#0A0A0A] font-mono text-[10px] font-bold text-[#7CC4FA]">
            PX
          </span>
        </div>
        <div className="p-3">
          <p className="font-mono text-base font-extrabold tracking-tight">CLOUDLINK</p>
          <p className="mt-1 text-[11px] leading-snug text-[#52525B]">
            0px grid, 6px orthogonal weaves, hard offset rules.
          </p>
          <div className="mt-3 grid grid-cols-3 border border-[#0A0A0A] font-mono text-[10px]">
            <span className="border-r border-[#0A0A0A] px-1.5 py-1 font-bold">04</span>
            <span className="border-r border-[#0A0A0A] bg-[#F3ACF0] px-1.5 py-1 font-bold">0px</span>
            <span className="bg-[#F5B700] px-1.5 py-1 font-bold">28x28</span>
          </div>
        </div>
      </article>
    </div>
  ),
  button: () => (
    <button className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2.5 font-mono text-xs font-bold text-[#FAF9F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] focus-visible:ring-offset-2">
      <span className="inline-block h-2 w-2 bg-[#7CC4FA]" aria-hidden="true" />
      <span>DEPLOY SPEC</span>
    </button>
  ),
  card: () => (
    <article className="rounded-none border border-[#0A0A0A] bg-white text-[#0A0A0A] shadow-[4px_4px_0_#0A0A0A]">
      <div className="flex items-center justify-between border-b border-[#0A0A0A] bg-[#2370E8] px-3 py-2 text-white">
        <span className="bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[10px] font-bold">(01) Repo</span>
        <span className="font-mono text-[10px]">MIT</span>
      </div>
      <div className="p-3.5">
        <p className="text-sm font-bold">Guardrail Core</p>
        <p className="mt-1 text-xs text-[#52525B]">Rust · TypeScript · Local-first</p>
      </div>
    </article>
  ),
  input: () => (
    <input
      aria-label="Filter poster grid"
      placeholder="Filter skins or repository..."
      className="min-h-11 w-full rounded-none border border-[#0A0A0A] bg-white px-3 py-2 font-mono text-xs text-[#0A0A0A] placeholder:text-[#52525B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8]"
    />
  ),
} satisfies StylePreviewComponents;

export default preview;
