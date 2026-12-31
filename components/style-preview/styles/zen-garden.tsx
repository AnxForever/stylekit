import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: () => (
    <div className="w-full h-full bg-[#f5f3ee] flex items-center justify-center p-4">
      <div className="w-full max-w-[200px] border border-[#c4bba8]/40 bg-[#f5f3ee] p-4 rounded-sm">
        <div className="text-[#4a5548] text-sm tracking-wide mb-2">Zen Garden</div>
        <div className="h-px bg-[#c4bba8]/40 mb-3" />
        <p className="text-[#7a7062] text-xs mb-3">Peaceful stone garden</p>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#4a5548]/20" />
          <div className="w-3 h-3 rounded-full bg-[#c4bba8]/30" />
        </div>
      </div>
    </div>
  ),
  button: ({ locale } = {}) => (
    <details className="text-center font-serif">
      <summary className="cursor-pointer list-none min-h-11 border border-transparent px-8 py-3 font-serif text-[15px] tracking-[.2em] text-[#4a5548] transition-colors duration-700 hover:border-[#8a9a7b] hover:bg-[#8a9a7b]/10 focus-visible:outline-2 focus-visible:outline-[#4a5548] motion-reduce:transition-none">
        {locale === "zh" ? "静观提示" : "Viewing note"}
      </summary>
      <p className="mt-2 max-w-60 text-sm leading-relaxed text-[#4a5548]">{locale === "zh" ? "从近处的双石看向远处的独石。" : "Look from the near pair to the single stone beyond."}</p>
    </details>
  ),
  card: ({ locale } = {}) => (
    <article className="border border-[#c4bba8]/30 bg-[#f5f3ee] px-7 py-5 font-serif text-[#4a5548]">
      <svg viewBox="32 362 350 175" aria-hidden="true" className="ml-auto w-32">
        <use href="/styles/zen-garden.svg#study" />
      </svg>
      <p className="text-lg tracking-wide">{locale === "zh" ? "前景双石" : "The near pair"}</p>
      <p className="mt-2 text-sm leading-loose">{locale === "zh" ? "两石共用一道砂纹。" : "One ring holds both stones."}</p>
    </article>
  ),
  input: ({ locale } = {}) => (
    <label className="block bg-[#f5f3ee] p-5 font-serif tracking-widest text-[#4a5548]">
      {locale === "zh" ? "观庭笔记" : "Garden notes"}
      <input className="mt-3 block min-h-11 w-full border-b border-[#7a7062] bg-transparent text-base tracking-normal focus-visible:outline-2 focus-visible:outline-offset-2" />
    </label>
  ),
} satisfies StylePreviewComponents;

export default preview;
