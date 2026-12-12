import dynamicImport from "next/dynamic";
export const dynamic = "force-static";


export const metadata = {
  title: "Zen Garden Showcase",
  description: "Compare three rake patterns around six stones, enter quiet view and compose a garden note.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => <div className="min-h-screen bg-[#f5f3ee]" />,
});

export default function Page() {
  return <ShowcaseContent />;
}
