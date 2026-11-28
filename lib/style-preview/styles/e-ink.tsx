import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  // Cover archetype: e-paper reading & telemetry dashboard. Full-bleed warm
  // archival paper with crisp hairline rules, tabular sensor readings, reading
  // queue list, and a restrained halftone chart band.
  coverPreview: ({ locale } = {}) => (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#f5f3ea] font-sans text-[#20211e]">
      {/* Top quiet paper header */}
      <div className="flex items-center justify-between border-b border-[#8a8b82] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9.5px] font-bold tracking-[0.14em]">E / INK</span>
          <span className="border border-[#555750] px-1.5 py-0.5 font-mono text-[6.5px] uppercase tracking-wider text-[#555750]">
            {previewCopy(locale, "纸面灰阶", "PAPER SPEC")}
          </span>
        </div>
        <span className="pr-[56px] font-mono text-[8px] tabular-nums text-[#555750]">09:40</span>
      </div>

      {/* Main 2-column reading & tabular data surface */}
      <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] divide-x divide-[#bab9b0]">
        {/* Left: Reading Queue */}
        <div className="flex flex-col justify-between p-3">
          <div>
            <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-widest text-[#555750]">
              <span>{previewCopy(locale, "阅读队列", "READING QUEUE")}</span>
              <span className="tabular-nums">04 / 12</span>
            </div>

            <div className="mt-2 space-y-2">
              <div className="border-l-2 border-[#20211e] bg-[#e6e4da] px-2 py-1.5">
                <div className="flex items-center justify-between font-mono text-[7px]">
                  <span className="font-bold">01 · ACTIVE</span>
                  <span className="text-[#555750]">08m</span>
                </div>
                <p className="mt-0.5 text-[10.5px] font-semibold leading-tight">
                  {previewCopy(locale, "无色印刷的层次秩序", "Print without color")}
                </p>
              </div>

              <div className="border-t border-[#bab9b0] pt-1.5">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="font-medium">
                    {previewCopy(locale, "对齐数值与单位", "Align numbers & units")}
                  </span>
                  <span className="font-mono text-[7.5px] tabular-nums text-[#555750]">06m</span>
                </div>
              </div>

              <div className="border-t border-[#bab9b0] pt-1.5">
                <div className="flex items-center justify-between text-[9px] text-[#555750]">
                  <span>{previewCopy(locale, "再减少一层表面", "Reduce one surface")}</span>
                  <span className="font-mono text-[7.5px] tabular-nums">12m</span>
                </div>
              </div>
            </div>
          </div>

          {/* Restrained halftone footer texture band */}
          <div className="mt-2 flex items-center gap-2 border-t border-[#bab9b0] pt-2">
            <div
              aria-hidden="true"
              className="h-3.5 flex-1 border border-[#8a8b82] bg-[radial-gradient(#555750_0.7px,transparent_0.8px)] bg-[length:4px_4px]"
            />
            <span className="font-mono text-[7px] font-semibold uppercase tracking-wider">
              HALFTONE
            </span>
          </div>
        </div>

        {/* Right: Tabular ambient fixtures */}
        <div className="flex flex-col justify-between bg-[#e6e4da] p-3">
          <div>
            <p className="font-mono text-[7px] uppercase tracking-widest text-[#555750]">
              {previewCopy(locale, "示例读数", "FIXTURES")}
            </p>

            <div className="mt-2 border-b border-[#bab9b0] pb-2">
              <div className="flex items-baseline gap-1 font-mono">
                <span className="text-[20px] font-semibold leading-none tabular-nums">21.4</span>
                <span className="text-[9px] text-[#555750]">°C</span>
              </div>
              <p className="mt-1 text-[8px] text-[#555750]">
                {previewCopy(locale, "室温 · 正常", "Room · Nominal")}
              </p>
            </div>

            <div className="mt-2 space-y-1.5 font-mono text-[8px]">
              <div className="flex items-center justify-between">
                <span className="text-[#555750]">HUMID</span>
                <span className="font-semibold tabular-nums">47%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#555750]">QUEUE</span>
                <span className="font-semibold tabular-nums">82%</span>
              </div>
            </div>
          </div>

          <div className="mt-2 border border-[#20211e] bg-[#20211e] px-2 py-1 text-center font-mono text-[7.5px] font-semibold text-[#f5f3ea]">
            {previewCopy(locale, "打开条目", "OPEN ITEM")}
          </div>
        </div>
      </div>
    </div>
  ),
  button: () => (
    <button className="rounded-none border border-[#20211e] bg-[#20211e] px-4 py-3 font-mono text-sm font-semibold text-[#f5f3ea] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#20211e]">
      Open item
    </button>
  ),
  card: () => (
    <article className="rounded-none border border-[#bab9b0] bg-[#e6e4da] p-5 text-[#20211e]">
      <p className="font-mono text-xs font-semibold uppercase text-[#555750]">Sample data</p>
      <p className="mt-2 text-xl font-semibold tabular-nums">21.4 °C</p>
    </article>
  ),
  input: () => (
    <input
      aria-label="Search sample archive"
      placeholder="Search sample archive"
      className="min-h-11 w-full rounded-none border border-[#77786f] bg-[#f5f3ea] px-3 py-2.5 text-[#20211e] placeholder:text-[#555750] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20211e]"
    />
  ),
} satisfies StylePreviewComponents;

export default preview;
