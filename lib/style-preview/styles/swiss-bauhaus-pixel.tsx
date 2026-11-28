import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  // Cover archetype: Swiss-Bauhaus graphic poster. Full-bleed 0px architectural
  // grid with 6px orthogonal pixel weaves, Bauhaus primaries, hard 4px offset
  // shadow specimen, and 4-column metric strip.
  coverPreview: ({ locale } = {}) => (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#FAF9F5] text-[#0A0A0A]">
      {/* Top Architectural Header Rule */}
      <div className="flex items-center justify-between border-b border-[#0A0A0A] bg-white px-3 py-1.5 font-mono text-[8px]">
        <div className="flex items-center gap-1.5">
          <span className="bg-[#0A0A0A] px-1.5 py-0.5 font-bold text-[#FAF9F5]">01</span>
          <span className="font-extrabold tracking-tight">SWISS / BAUHAUS</span>
        </div>
        <span className="pr-[56px] text-[#52525B]">0PX · 6PX WEAVE</span>
      </div>

      {/* Hero Split: Typographic Left + Orthogonal Pixel Weave Right */}
      <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] divide-x divide-[#0A0A0A] border-b border-[#0A0A0A]">
        {/* Left: Bold poster headline & hard-shadow CTA */}
        <div className="flex flex-col justify-between bg-[#FAF9F5] p-3">
          <div>
            <div className="inline-block border border-[#0A0A0A] bg-[#F5B700] px-1.5 py-0.5 font-mono text-[7px] font-bold tracking-wider">
              POSTER GRID
            </div>
            <p className="mt-1.5 font-mono text-[18px] font-black leading-[0.98] tracking-tight">
              PIXEL
              <br />
              FORM.
            </p>
            <p className="mt-1.5 text-[8.5px] leading-snug text-[#52525B]">
              {previewCopy(
                locale,
                "零圆角网格与正交像素编织。",
                "0px architectural rules & hard shadows.",
              )}
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1 border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[7.5px] font-bold text-[#FAF9F5] shadow-[2px_2px_0_#2370E8]">
              <span className="h-1.5 w-1.5 bg-[#7CC4FA]" aria-hidden="true" />
              SPEC
            </span>
            <span className="border border-[#0A0A0A] bg-white px-2 py-1 font-mono text-[7.5px] font-bold">
              04
            </span>
          </div>
        </div>

        {/* Right: 6px orthogonal weave field with floating hard-shadow Bauhaus card */}
        <div
          className="relative flex flex-col justify-between p-2.5"
          style={{
            backgroundColor: "#7CC4FA",
            backgroundImage:
              "linear-gradient(90deg, rgba(35,112,232,0.34) 6px, transparent 6px), linear-gradient(rgba(35,112,232,0.34) 6px, transparent 6px)",
            backgroundSize: "12px 12px",
          }}
        >
          <div className="flex justify-between">
            <span className="bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#FAF9F5]">
              WEAVE-A
            </span>
            <span className="h-3.5 w-3.5 border border-[#0A0A0A] bg-[#F3ACF0]" />
          </div>

          <div className="border border-[#0A0A0A] bg-white p-2 shadow-[3px_3px_0_#0A0A0A]">
            <div className="flex items-center justify-between font-mono text-[7px]">
              <span className="font-bold text-[#2370E8]">(02)</span>
              <span className="bg-[#2BA676] px-1 font-bold text-white">OK</span>
            </div>
            <div className="mt-1 font-mono text-[10px] font-extrabold leading-tight">
              CloudLink
            </div>
            <div className="mt-1.5 flex gap-1" aria-hidden="true">
              <span className="h-2 flex-1 bg-[#2370E8]" />
              <span className="h-2 flex-1 bg-[#F3ACF0]" />
              <span className="h-2 flex-1 bg-[#F5B700]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-column Bauhaus primary metric strip */}
      <div className="grid grid-cols-4 divide-x divide-[#0A0A0A] font-mono text-[7.5px]">
        <div className="bg-white px-2 py-1.5">
          <div className="text-[6px] text-[#52525B]">RADIUS</div>
          <div className="font-black">0PX</div>
        </div>
        <div className="bg-[#2370E8] px-2 py-1.5 text-white">
          <div className="text-[6px] text-white/80">GRID</div>
          <div className="font-black">6PX</div>
        </div>
        <div className="bg-[#F3ACF0] px-2 py-1.5">
          <div className="text-[6px] text-[#0A0A0A]/70">SHADOW</div>
          <div className="font-black">4PX</div>
        </div>
        <div className="bg-[#F5B700] px-2 py-1.5">
          <div className="text-[6px] text-[#0A0A0A]/70">THEME</div>
          <div className="font-black">DUAL</div>
        </div>
      </div>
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
