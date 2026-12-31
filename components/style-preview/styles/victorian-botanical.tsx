import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: () => (
    <div className="w-full h-full bg-[#faf5ef] flex items-center justify-center p-4">
      <div className="w-full max-w-[200px] border-2 border-[#2d4a2d]/30 bg-white p-4 rounded">
        <div className="text-[#2d4a2d] text-sm font-serif mb-2">Victorian Botanical</div>
        <div className="h-px bg-[#8b6914]/30 mb-3" />
        <p className="text-[#2d4a2d]/60 text-xs font-serif mb-3">Ornate natural beauty</p>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-[#2d4a2d]/20" />
          <div className="w-3 h-3 rounded-full bg-[#8b6914]/20" />
        </div>
      </div>
    </div>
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
