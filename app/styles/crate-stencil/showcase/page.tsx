import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Crate Stencil · North Quay packing room",
  description: "Fill in a shipping mark, spray it through a cut plate and work through a six-case packing list.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div aria-hidden className="min-h-screen bg-[#c4c1b8]">
      <div className="h-16 bg-[#171512]" />
      <div className="mx-auto mt-6 aspect-[3/2] max-w-4xl border-[3rem] border-[#c99d62] bg-[#dcc49c]" />
    </div>
  ),
});

export default function Page() {
  return <ShowcaseContent />;
}
