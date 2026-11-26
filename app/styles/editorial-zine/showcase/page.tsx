import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Editorial Broadsheet Zine Showcase | StyleKit",
  description:
    "Double-rule broadsheet masthead, archival paper and obsidian press modes, Roman folios, and colophon ledgers.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F3EA]">
      <div className="border border-[#141311] bg-[#FBF8F1] px-6 py-4 font-mono text-xs font-bold text-[#141311]">
        SETTING MONOGRAPH TYPE...
      </div>
    </div>
  ),
});

export default function EditorialZineShowcasePage() {
  return <ShowcaseContent />;
}
