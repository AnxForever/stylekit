import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Architectural Blueprint CAD Showcase | StyleKit",
  description:
    "Vellum Light and Prussian Blueprint Dark drafting system with 12px/48px coordinate grids and 45-degree chamfered tags.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB]">
      <div className="border border-[#0E2A4D] bg-white px-6 py-4 font-mono text-xs font-bold text-[#0E2A4D]">
        INITIALIZING DRAFTING SHEET...
      </div>
    </div>
  ),
});

export default function BlueprintCadShowcasePage() {
  return <ShowcaseContent />;
}
