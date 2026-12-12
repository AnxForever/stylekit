import dynamicImport from "next/dynamic";
export const dynamic = "force-static";


export const metadata = {
  title: "Victorian Botanical Showcase",
  description:
    "Explore an original Camellia japonica plate, inspect three engraved details and compose a specimen label.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => <div className="min-h-screen bg-[#faf5ef]" />,
});

export default function Page() {
  return <ShowcaseContent />;
}
