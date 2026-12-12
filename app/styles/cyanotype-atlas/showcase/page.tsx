import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Cyanotype Atlas Showcase",
  description: "A folio of original seaweed and fern impressions on Prussian blue paper.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => <div className="min-h-screen border-8 border-[#f3f1de] bg-[#083e78]" />,
});

export default function Page() {
  return <ShowcaseContent />;
}
