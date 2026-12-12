import dynamicImport from "next/dynamic";
export const dynamic = "force-static";

export const metadata = {
  title: "Nightjar Almanac — Witchcore",
  description: "Explore a fictional lunar dial, choose an engraving and write a field note for any of 28 nights.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => <div className="min-h-screen bg-[#0d0b14]" />,
});

export default function Page() {
  return <ShowcaseContent />;
}
