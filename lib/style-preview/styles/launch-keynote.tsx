import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  button: () => (
    <div className="relative p-6 rounded-xl overflow-hidden bg-black">
      <div className="flex items-center gap-4">
        <button className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#2997FF] text-white font-medium tracking-tight text-sm hover:bg-[#0071E3] transition-all">
          Buy
        </button>
        <a className="inline-flex items-center gap-1 text-[#2997FF] font-medium tracking-tight text-sm">
          Learn more <span aria-hidden>&rsaquo;</span>
        </a>
      </div>
    </div>
  ),
  card: () => (
    <div className="p-4 bg-black rounded-xl">
      <div className="rounded-2xl bg-[#1D1D1F] p-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#2997FF] mb-2">
          Chip
        </p>
        <h3 className="text-[#F5F5F7] text-lg font-semibold tracking-tight mb-1">
          A17 performance
        </h3>
        <p className="text-[#86868B] text-sm leading-relaxed">
          The fastest ever, and it is only getting started.
        </p>
      </div>
    </div>
  ),
  input: () => (
    <div className="relative p-6 rounded-xl overflow-hidden bg-black">
      <input
        type="email"
        placeholder="Email for launch updates"
        className="w-full px-5 py-3 rounded-xl bg-[#1D1D1F] border border-white/10 text-[#F5F5F7] placeholder-[#86868B] focus:outline-none focus:border-[#2997FF] transition-colors"
      />
    </div>
  ),
  // Cover archetype: dark stage, one hero device with a rim light, promise line on
  // the left. No spec chips floating in corners — the device carries the frame.
  coverPreview: ({ locale } = {}) => (
    <div className="relative flex h-full w-full items-center justify-between overflow-hidden bg-black px-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(220px circle at 72% 50%, rgba(41,151,255,0.28), transparent 65%)",
        }}
      />

      <div className="relative">
        <p className="font-mono text-[7px] font-semibold uppercase tracking-[0.28em] text-[#2997FF]">
          {previewCopy(locale, "现已发布", "Now revealed")}
        </p>
        <h3 className="mt-1 text-[22px] font-bold leading-none tracking-tight text-[#F5F5F7]">
          Vertex Pro
        </h3>
        <p className="mt-1.5 text-[8.5px] leading-relaxed text-[#86868B]">
          {previewCopy(
            locale,
            "钛金属，29 小时续航。",
            "Titanium. 29-hour battery.",
          )}
        </p>
        <span className="mt-3 inline-flex items-center rounded-full bg-[#2997FF] px-3 py-1 text-[8px] font-semibold text-white">
          {previewCopy(locale, "购买", "Buy")}
        </span>
      </div>

      <div className="relative mr-1 h-[164px] w-[92px]">
        <div className="absolute inset-0 rounded-[24px] bg-[#0A0A0C] ring-1 ring-inset ring-[#2997FF]/60" />
        <div
          className="absolute inset-[3px] rounded-[21px]"
          style={{
            background:
              "radial-gradient(70px circle at 50% 42%, rgba(41,151,255,0.34), transparent 70%)",
          }}
        />
        <div className="absolute left-[10px] top-[10px] h-[28px] w-[28px] rounded-[9px] bg-[#17181C]">
          <span className="absolute left-[5px] top-[5px] h-[7px] w-[7px] rounded-full bg-[#0B0B0D] ring-1 ring-[#3A3D45]" />
          <span className="absolute right-[5px] top-[5px] h-[7px] w-[7px] rounded-full bg-[#0B0B0D] ring-1 ring-[#3A3D45]" />
        </div>
      </div>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
