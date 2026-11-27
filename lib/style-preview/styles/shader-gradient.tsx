import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const FIELD =
  "radial-gradient(60% 60% at 28% 32%, rgba(124,92,255,0.55), transparent 68%), radial-gradient(55% 55% at 74% 60%, rgba(34,211,238,0.4), transparent 66%), radial-gradient(52% 60% at 55% 86%, rgba(244,114,182,0.35), transparent 66%), #08090D";

const preview = {
  button: () => (
    <div
      className="relative p-6 rounded-2xl overflow-hidden"
      style={{ background: FIELD }}
    >
      <div className="flex gap-3">
        <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7C5CFF] text-white font-medium text-sm shadow-[0_8px_30px_rgba(124,92,255,0.35)] hover:bg-[#8f72ff] transition-all">
          Start building
        </button>
        <button className="px-6 py-3 rounded-xl bg-white/8 backdrop-blur-xl border border-white/12 text-white text-sm hover:bg-white/12 transition-all">
          View docs
        </button>
      </div>
    </div>
  ),
  card: () => (
    <div className="p-5 rounded-2xl" style={{ background: FIELD }}>
      <div className="relative rounded-2xl p-5 bg-white/[0.06] backdrop-blur-2xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
        <div className="w-9 h-9 rounded-lg bg-[#7C5CFF]/20 border border-[#7C5CFF]/30 mb-3" />
        <h3 className="text-white text-base font-semibold mb-1">
          Realtime by default
        </h3>
        <p className="text-white/60 text-xs leading-relaxed">
          Every frame is computed on the GPU. Nothing is baked.
        </p>
      </div>
    </div>
  ),
  input: () => (
    <div
      className="relative p-6 rounded-2xl overflow-hidden"
      style={{ background: FIELD }}
    >
      <input
        type="email"
        placeholder="you@company.com"
        className="relative w-full px-4 py-3 rounded-xl bg-white/[0.06] backdrop-blur-xl border border-white/12 text-white placeholder-white/40 focus:outline-none focus:border-[#7C5CFF]/70 transition-all"
      />
    </div>
  ),
  // Cover archetype: the shader is the hero. A real gradient field, one promise
  // line, and a glass panel exposing live uniforms at a readable size.
  coverPreview: ({ locale } = {}) => (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#08090D] p-4 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{ background: FIELD }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_50%,transparent_20%,rgba(8,9,13,0.55)_100%)]" />

      <div className="relative">
        <p className="font-mono text-[6.5px] font-semibold tracking-[0.26em] text-[#22D3EE]">
          {previewCopy(locale, "实时 WEBGL", "REALTIME WEBGL")}
        </p>
        <h3 className="mt-1.5 text-[21px] font-semibold leading-[1.03] tracking-tight">
          {previewCopy(locale, "会呼吸的", "The living")}
          <br />
          {previewCopy(locale, "渐变。", "gradient.")}
        </h3>
        <p className="mt-1.5 text-[8px] leading-relaxed text-white/65">
          {previewCopy(
            locale,
            "每一帧都由着色器在 GPU 上计算，没有视频、没有图片。",
            "Every frame is computed on the GPU. No video, no images.",
          )}
        </p>
      </div>

      <div className="relative rounded-2xl border border-white/14 bg-white/[0.06] p-2.5 backdrop-blur-xl">
        <div className="h-14 rounded-lg" style={{ background: FIELD }} />
        <div className="mt-1.5 flex items-center justify-between font-mono text-[6px] tracking-[0.12em] text-white/60">
          <span>u_time · 0.42</span>
          <span className="text-[#22D3EE]">60.0 fps</span>
        </div>
      </div>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
