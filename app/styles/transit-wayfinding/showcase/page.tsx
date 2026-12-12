import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Tidecross · Transit Wayfinding",
  description: "A fictional rail interchange with a linked route diagram and sample arrivals.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div aria-hidden className="min-h-screen bg-[#f8f7ee]">
      <div className="h-32 border-b-8 border-[#ffda39] bg-[#101d32]" />
      <div className="mx-auto mt-8 h-96 max-w-7xl border-2 border-[#101d32]" />
    </div>
  ),
});

export default function Page() {
  return <ShowcaseContent />;
}
