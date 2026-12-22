import type { StylePreviewComponents } from "../types";

const nameFace = "font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif]";

function BookFonts() {
  return (
    <link
      rel="stylesheet"
      precedence="default"
      href="https://fonts.loli.net/css2?family=IM+Fell+Double+Pica:ital@0;1&family=Cabin:wght@400;600;700&family=Noto+Serif+SC:wght@700;900&display=swap"
    />
  );
}

const preview = {
  // Marbled by the showcase's own engine and saved as a still: a half-bound book seen close up.
  coverPreview: () => (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[#2d4a3a] bg-cover bg-center"
      style={{ backgroundImage: "url('/styles/marbled-paper/cover.webp')" }}
    />
  ),
  button: (context) => (
    <>
      <BookFonts />
      <button type="button" className={`bg-[#8e2a2e] relative before:absolute before:inset-x-0 before:top-1 before:border-t before:border-[#dcb765] after:absolute after:inset-x-0 after:bottom-1 after:border-b after:border-[#dcb765] min-h-12 rounded-[2px] px-8 py-2 ${nameFace} text-xl text-[#f6dea0] shadow-[0_2px_3px_rgba(30,12,6,0.5)] hover:bg-[#a5353a] active:translate-y-px focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2a2522]`}>
        {context?.locale === "zh" ? "铺纸，揭起来" : "Lay a sheet"}
      </button>
    </>
  ),
  card: (context) => {
    const zh = context?.locale === "zh";
    return (
      <article className="w-full max-w-72 rounded-[2px] bg-[#8e2a2e] bg-cover p-6 shadow-[0_12px_20px_-10px_rgba(42,30,16,0.7)]" style={{ backgroundImage: "url('/styles/marbled-paper/sheet-bouquet-library.webp')" }}>
        <BookFonts />
        <div className="border-4 border-double border-[#2a2522] bg-[#f2ecde] p-5 text-center text-[#2a2522]">
          <h3 className={`${nameFace} text-3xl`}>{zh ? "札记" : "Commonplace"}</h3>
          <p className="mt-2 text-sm">{zh ? "皮脊皮角，192 页" : "Half leather, 192 pages"}</p>
        </div>
      </article>
    );
  },
  input: (context) => (
    <label className="grid gap-1 bg-[#f2ecde] p-4 text-sm font-bold text-[#2a2522]">
      <BookFonts />
      {context?.locale === "zh" ? "书名" : "Title"}
      <input type="text" placeholder={context?.locale === "zh" ? "札记" : "Commonplace"} className={`min-h-11 w-full border-b-2 border-[#2a2522] bg-transparent ${nameFace} text-xl font-normal text-[#2a2522] placeholder:text-[#5d534a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2a2522]`} />
    </label>
  ),
} satisfies StylePreviewComponents;

export default preview;
