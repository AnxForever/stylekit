import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: ({ locale } = {}) => (
    <svg
      viewBox="0 0 600 315"
      role="img"
      aria-label={locale === "zh" ? "图版三：山茶花、花苞与叶片" : "Plate III. Japanese camellia in flower and bud"}
      className="h-full w-full bg-[#faf5ef] font-serif"
    >
      <path stroke="#8b6914" fill="none" d="M20 16H580M20 20H580M20 295H580M20 299H580" />
      <use href="/styles/victorian-botanical.svg#plate" transform="translate(19 18) scale(.45)" />
      <g textAnchor="middle" fill="#2d4a2d">
        <text x="431" y="72" fontSize="18" letterSpacing="4" fill="#8b6914">PL. III.</text>
        <text x="431" y="130" fontSize="49" fontStyle="italic">Camellia</text>
        <text x="431" y="178" fontSize="49" fontStyle="italic">japonica<tspan fontStyle="normal" fontSize="20"> L.</tspan></text>
        <use href="/styles/victorian-botanical.svg#sprig" transform="translate(409 198) scale(.7)" />
        <text x="431" y="248" fontSize="19" fill="#6b3a3a" letterSpacing="2">
          {locale === "zh" ? "山茶科" : "THEACEAE"}
        </text>
      </g>
    </svg>
  ),
  button: ({ locale } = {}) => (
    <details className="text-center font-serif">
      <summary className="cursor-pointer list-none min-h-11 rounded-md border border-[#8b6914]/40 bg-[#2d4a2d] px-7 py-3 font-serif text-sm tracking-[.16em] text-[#faf5ef] hover:border-[#8b6914] hover:bg-[#3d5c3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6914]">
        {locale === "zh" ? "查阅图录" : "Consult index"}
      </summary>
      <p className="mt-2 max-w-60 text-sm leading-relaxed text-[#2d4a2d]">III. <i>Camellia japonica</i> L.</p>
    </details>
  ),
  card: ({ locale } = {}) => (
    <article className="flex items-center gap-4 rounded-lg border border-[#2d4a2d]/30 bg-[#faf5ef] p-5 font-serif text-[#2d4a2d] shadow-[0_2px_8px_rgba(45,74,45,.1)]">
      <svg viewBox="0 0 125 140" className="w-20 shrink-0" aria-hidden="true">
        <use href="/styles/victorian-botanical.svg#bud" transform="translate(45 120) rotate(20)" />
      </svg>
      <div>
        <p className="text-sm text-[#6b3a3a]">{locale === "zh" ? "图三 · 花苞" : "Pl. III · Bud"}</p>
        <p className="mt-2 text-xl"><i>Camellia japonica</i> L.</p>
      </div>
    </article>
  ),
  input: ({ locale } = {}) => (
    <label className="block bg-[#faf5ef] p-4 font-serif text-[#2d4a2d]">
      <i>{locale === "zh" ? "植物学名" : "Botanical name"}</i>
      <input defaultValue="Camellia japonica L." className="mt-2 block min-h-11 w-full rounded-md border border-[#3d5c3d] bg-transparent px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6914]" />
    </label>
  ),
} satisfies StylePreviewComponents;

export default preview;
