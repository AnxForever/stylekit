import type { StylePreviewComponents } from "../types";

const nameFace = "font-['Stardos_Stencil','Noto_Sans_SC',serif]";
const dataFace = "font-['Allerta_Stencil','Noto_Sans_SC',sans-serif]";

function StencilFonts() {
  return (
    <link
      rel="stylesheet"
      precedence="default"
      href="https://fonts.loli.net/css2?family=Allerta+Stencil&family=Noto+Sans+SC:wght@900&family=Stardos+Stencil:wght@700&display=swap"
    />
  );
}

const preview = {
  // Rendered per pixel and saved as a still: plywood grain, paint film and runs need more than CSS.
  coverPreview: () => (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[#dcc49c] bg-cover bg-center"
      style={{ backgroundImage: "url('/styles/crate-stencil/cover.webp')" }}
    />
  ),
  button: (context) => (
    <>
      <StencilFonts />
      <button type="button" className={`min-h-12 rounded-[3px] border-4 border-[#c99d62] bg-[#e0b11c] px-6 py-2 ${dataFace} text-lg tracking-wide text-[#171512] shadow-[0_3px_0_#80592a] hover:bg-[#efc331] active:translate-y-[3px] active:shadow-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]`}>
        {context?.locale === "zh" ? "揭开模板" : "Lift the plate"}
      </button>
    </>
  ),
  card: (context) => (
    <article className="w-full max-w-80 rounded-[3px] border-4 border-[#c99d62] bg-[#dcc49c] bg-cover p-6 text-[#171512]" style={{ backgroundImage: "url('/styles/crate-stencil/ply.webp')" }}>
      <StencilFonts />
      <h3 className={`${nameFace} text-4xl font-bold uppercase leading-none`}>{context?.locale === "zh" ? "北码头" : "North Quay"}</h3>
      <p className={`mt-4 ${dataFace} text-xl uppercase tracking-wide`}>{context?.locale === "zh" ? "鹿特丹" : "Rotterdam"}</p>
      <p className={`${dataFace} tracking-wide`}>C/NO. 4/6 · G.W. 48 KG</p>
    </article>
  ),
  input: (context) => (
    <label className="grid gap-1 text-sm font-bold text-[#171512]">
      <StencilFonts />
      {context?.locale === "zh" ? "目的港" : "Port of discharge"}
      <input type="text" placeholder="ROTTERDAM" className={`min-h-11 w-full rounded-[2px] border-2 border-[#171512] bg-[#fbf6e6] px-3 ${dataFace} text-xl uppercase tracking-wide text-[#171512] placeholder:text-[#4b3a22] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]`} />
    </label>
  ),
} satisfies StylePreviewComponents;

export default preview;
