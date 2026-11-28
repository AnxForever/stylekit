import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  // Cover archetype: architectural CAD sheet. Full-bleed dual-precision coordinate
  // grid with outer/inner drafting border, zone ruler, schematic drawing, and
  // Prussian blueprint title block strip.
  coverPreview: ({ locale } = {}) => (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden p-2.5 text-[#0E2A4D]"
      style={{
        backgroundColor: "#F4F7FB",
        backgroundImage:
          "linear-gradient(to right, rgba(29,91,184,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(29,91,184,0.13) 1px, transparent 1px), linear-gradient(to right, rgba(148,179,216,0.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,179,216,0.32) 1px, transparent 1px)",
        backgroundSize: "48px 48px, 48px 48px, 12px 12px, 12px 12px",
      }}
    >
      <div className="relative flex h-full w-full flex-col border border-[#0E2A4D] bg-[#F4F7FB]/80 p-1">
        {/* Corner registration crosshairs */}
        <span aria-hidden="true" className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-t-2 border-l-2 border-[#1D5BB8]" />
        <span aria-hidden="true" className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 border-t-2 border-r-2 border-[#1D5BB8]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border-b-2 border-l-2 border-[#1D5BB8]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border-b-2 border-r-2 border-[#1D5BB8]" />

        <div className="flex h-full flex-col border border-[#94B3D8]">
          {/* Zone ruler & revision bar */}
          <div className="flex items-center justify-between border-b border-[#0E2A4D] bg-[#EDF3FA] px-2.5 py-1.5 font-mono text-[8px]">
            <div className="flex items-center gap-1.5">
              <span
                className="bg-[#0E2A4D] px-1.5 py-0.5 font-bold tracking-wider text-[#F4F7FB]"
                style={{ clipPath: "polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%)" }}
              >
                DWG-01
              </span>
              <span className="font-semibold text-[#1D5BB8]">ZONE A-B</span>
            </div>
            <div className="flex items-center gap-2 pr-[54px] text-[#355377]">
              <span>1:1</span>
              <span className="font-bold text-[#0F766E]">REV 0.6</span>
            </div>
          </div>

          {/* Main schematic split: isometric blueprint frame + drafting telemetry */}
          <div className="grid flex-1 grid-cols-[1.22fr_0.78fr] divide-x divide-[#94B3D8]">
            {/* Left: orthographic schematic diagram */}
            <div className="relative flex flex-col justify-between p-2.5">
              <div>
                <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-[#1D5BB8]">
                  {previewCopy(locale, "正交投影 · 系统图", "ORTHOGRAPHIC · PLAN")}
                </p>
                <p className="mt-0.5 text-[13px] font-extrabold leading-tight tracking-tight text-[#0E2A4D]">
                  CloudLink Node
                </p>
              </div>

              {/* Technical CAD schematic SVG */}
              <svg viewBox="0 0 180 78" className="my-1 h-[68px] w-full" aria-hidden="true">
                {/* Dimension leader lines */}
                <line x1="12" y1="10" x2="168" y2="10" stroke="#1D5BB8" strokeWidth="0.8" strokeDasharray="2 2" />
                <line x1="12" y1="6" x2="12" y2="14" stroke="#1D5BB8" strokeWidth="1" />
                <line x1="168" y1="6" x2="168" y2="14" stroke="#1D5BB8" strokeWidth="1" />
                <rect x="70" y="4" width="40" height="11" fill="#F4F7FB" />
                <text x="90" y="12" textAnchor="middle" fill="#1D5BB8" fontSize="7" fontFamily="monospace">240 mm</text>

                {/* Primary assembly box */}
                <rect x="14" y="22" width="54" height="42" fill="#0A1E38" stroke="#0E2A4D" strokeWidth="1.2" />
                <rect x="19" y="27" width="44" height="32" fill="none" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="3 2" />
                <circle cx="41" cy="43" r="9" fill="none" stroke="#38BDF8" strokeWidth="1.1" />
                <line x1="30" y1="43" x2="52" y2="43" stroke="#EAF4FF" strokeWidth="0.7" />
                <line x1="41" y1="32" x2="41" y2="54" stroke="#EAF4FF" strokeWidth="0.7" />

                {/* Orthogonal bus connector */}
                <path d="M68 43 H94 V32 H112 M94 43 V56 H112" fill="none" stroke="#0E2A4D" strokeWidth="1.2" />
                <circle cx="94" cy="43" r="2.2" fill="#1D5BB8" />

                {/* Sub-modules */}
                <rect x="112" y="23" width="54" height="18" fill="#EDF3FA" stroke="#0E2A4D" strokeWidth="1" />
                <text x="139" y="34" textAnchor="middle" fill="#0E2A4D" fontSize="7" fontFamily="monospace" fontWeight="700">BUS-A</text>
                <rect x="112" y="47" width="54" height="18" fill="#EDF3FA" stroke="#0F766E" strokeWidth="1" />
                <text x="139" y="58" textAnchor="middle" fill="#0F766E" fontSize="7" fontFamily="monospace" fontWeight="700">CHK OK</text>
              </svg>

              <div className="flex items-center justify-between font-mono text-[7.5px] text-[#355377]">
                <span>X:12.0 Y:48.0</span>
                <span className="border border-[#0F766E] bg-[#0F766E]/10 px-1 text-[#0F766E]">TOL ±0.02</span>
              </div>
            </div>

            {/* Right: Prussian blue contrast specimen & BOM table */}
            <div className="flex flex-col justify-between bg-[#0A1E38] p-2.5 text-[#EAF4FF]">
              <div>
                <div className="flex items-center justify-between font-mono text-[7px] text-[#38BDF8]">
                  <span>PRUSSIAN</span>
                  <span>⊕</span>
                </div>
                <div className="mt-1.5 space-y-1.5 font-mono text-[7.5px]">
                  <div className="border-b border-[#1B4272] pb-1">
                    <div className="text-[#8AB4E1]">MEDIA</div>
                    <div className="font-bold">DUAL CAD</div>
                  </div>
                  <div className="border-b border-[#1B4272] pb-1">
                    <div className="text-[#8AB4E1]">GRID</div>
                    <div className="font-bold text-[#38BDF8]">12 / 48PX</div>
                  </div>
                  <div>
                    <div className="text-[#8AB4E1]">CORNER</div>
                    <div className="font-bold text-[#2DD4BF]">45° CHAMFER</div>
                  </div>
                </div>
              </div>
              <div
                className="mt-2 bg-[#38BDF8] px-2 py-1 text-center font-mono text-[7.5px] font-bold text-[#0A1E38]"
                style={{ clipPath: "polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%)" }}
              >
                {previewCopy(locale, "审图通过", "SPEC PASS")}
              </div>
            </div>
          </div>

          {/* Standard CAD 4-cell title block */}
          <div className="grid grid-cols-4 divide-x divide-[#94B3D8] border-t border-[#0E2A4D] bg-[#EDF3FA] font-mono text-[7px] text-[#355377]">
            <div className="px-2 py-1">
              <div className="text-[6px] opacity-75">SHEET</div>
              <div className="font-bold text-[#0E2A4D]">01 / 04</div>
            </div>
            <div className="px-2 py-1">
              <div className="text-[6px] opacity-75">PROJ</div>
              <div className="font-bold text-[#0E2A4D]">ORTHO</div>
            </div>
            <div className="px-2 py-1">
              <div className="text-[6px] opacity-75">UNITS</div>
              <div className="font-bold text-[#1D5BB8]">MM · PX</div>
            </div>
            <div className="px-2 py-1">
              <div className="text-[6px] opacity-75">STATUS</div>
              <div className="font-bold text-[#0F766E]">VERIFIED</div>
            </div>
          </div>
        </div>
      </div>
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
