import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Marbled Paper · Oxgall marblers and binders",
  description: "Float paint on a bath of size, comb it, lift the pattern onto a sheet, and bind a book in it.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div aria-hidden className="min-h-screen bg-[#e9e2d2]">
      <div className="h-16 bg-[#22372c]" />
      <div className="h-[44rem] bg-[#767d82]" />
    </div>
  ),
});

export default function Page() {
  return <ShowcaseContent />;
}
