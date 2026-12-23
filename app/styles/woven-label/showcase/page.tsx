import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Woven Label · Osier sampling room",
  description: "Set a name, choose the yarns, watch the label weave itself and stitch it onto denim.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div aria-hidden className="min-h-screen bg-[#ece5d6]">
      <div className="h-16 bg-[#1d1b18]" />
      <div className="h-[44rem] bg-[#26365a]" />
    </div>
  ),
});

export default function Page() {
  return <ShowcaseContent />;
}
