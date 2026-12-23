import type { StylePreviewComponents } from "../types";

const nameFace = "font-['Fraunces','Noto_Serif_SC',serif] font-black";
const dataFace = "font-['IBM_Plex_Mono',ui-monospace,monospace] font-semibold";

function LabelFonts() {
  return (
    <link
      rel="stylesheet"
      precedence="default"
      href="https://fonts.loli.net/css2?family=Fraunces:opsz,wght@9..144,900&family=IBM+Plex+Mono:wght@500;600&family=Noto+Serif+SC:wght@900&display=swap"
    />
  );
}

const preview = {
  // Rendered yarn by yarn and saved as a still: weave, thread and light need more than CSS.
  coverPreview: () => (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[#26365a] bg-cover bg-center"
      style={{ backgroundImage: "url('/styles/woven-label/cover.webp')" }}
    />
  ),
  button: (context) => (
    <>
      <LabelFonts />
      <button type="button" className={`relative min-h-12 rounded-[1px] bg-[#1d1b18] px-8 py-2 ${nameFace} text-lg text-[#f3ecdd] shadow-[0_3px_5px_rgba(40,24,6,0.5)] before:absolute before:inset-y-1.5 before:left-2 before:border-l-2 before:border-dashed before:border-[#e0b56c] after:absolute after:inset-y-1.5 after:right-2 after:border-r-2 after:border-dashed after:border-[#e0b56c] hover:bg-[#3a332c] active:translate-y-px active:shadow-[0_1px_2px_rgba(40,24,6,0.7)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d1b18]`}>
        {context?.locale === "zh" ? "缝到布上" : "Sew it on"}
      </button>
    </>
  ),
  card: (context) => {
    const zh = context?.locale === "zh";
    return (
      <article className="w-full max-w-64 rounded-[1px] bg-[#f3f0ea] bg-[length:100%_100%] p-6 text-[#1d1b18] shadow-[0_14px_18px_-10px_rgba(40,24,6,0.7)]" style={{ backgroundImage: "url('/styles/woven-label/satin.webp')" }}>
        <LabelFonts />
        <h3 className={`text-center ${nameFace} text-3xl`}>Osier</h3>
        <dl className={`mt-4 border-y-2 border-[#1d1b18] py-3 ${dataFace} text-sm`}>
          <div className="flex justify-between"><dt>{zh ? "棉" : "Cotton"}</dt><dd>98%</dd></div>
          <div className="flex justify-between"><dt>{zh ? "氨纶" : "Elastane"}</dt><dd>2%</dd></div>
        </dl>
        <p className="mt-3 text-sm">{zh ? "30 度以下水洗，不可漂白。" : "Wash at 30°C or below. Do not bleach."}</p>
      </article>
    );
  },
  input: (context) => (
    <label className="grid gap-1 bg-[#c9a772] p-4 text-sm font-bold text-[#1d1b18]">
      <LabelFonts />
      {context?.locale === "zh" ? "织什么名字" : "Name to weave"}
      <input type="text" placeholder="Osier" className={`min-h-11 w-full border-b-2 border-dashed border-[#1d1b18] bg-transparent ${dataFace} text-lg text-[#1d1b18] placeholder:text-[#332a1e] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d1b18]`} />
    </label>
  ),
} satisfies StylePreviewComponents;

export default preview;
