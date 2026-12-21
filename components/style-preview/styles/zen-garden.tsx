import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: ({ locale } = {}) => (
    <svg
      viewBox="0 0 600 315"
      role="img"
      aria-label={locale === "zh" ? "白砂中的三组苔石与环形耙纹" : "Three islands of moss and stone in raked gravel"}
      className="h-full w-full bg-[#f5f3ee] font-serif"
    >
      <use href="/styles/zen-garden.svg#study" transform="translate(90 -15) scale(.55)" />
      <g fill="#4a5548">
        <text x="33" y="98" fontSize="44">砂<tspan x="33" dy="53">紋</tspan></text>
        <path stroke="#718367" strokeWidth="2" fill="none" d="M41 176h25v25H41zM44 182h12m-7-3v19m-5-5 5-9 6 7m0-10 8 16m-8 0 7-18" />
        <text x="36" y="291" fontSize="19" letterSpacing="3">01 / 03</text>
        <text x="558" y="291" textAnchor="end" fontSize="23" fontStyle="italic">
          {locale === "zh" ? "涟漪" : "Ripples"}
        </text>
      </g>
    </svg>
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
