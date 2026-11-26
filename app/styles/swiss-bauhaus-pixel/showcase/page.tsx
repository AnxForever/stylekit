import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Swiss-Bauhaus Pixel Poster Showcase | StyleKit",
  description:
    "0px architectural grid, 6px orthogonal pixel weaves, hard Bauhaus shadows, and Light/Dark parity.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F5]">
      <div className="border border-[#0A0A0A] bg-white px-6 py-4 font-mono text-xs font-bold text-[#0A0A0A] shadow-[4px_4px_0_#0A0A0A]">
        LOADING POSTER GRID...
      </div>
    </div>
  ),
});

export default function SwissBauhausPixelShowcasePage() {
  return <ShowcaseContent />;
}
