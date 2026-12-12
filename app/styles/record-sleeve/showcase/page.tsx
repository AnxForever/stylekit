import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Record Sleeve — Splay",
  description: "A two-ink cut-paper jacket with six track notes for an imaginary jazz pressing.",
};

const Showcase = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div className="grid min-h-screen place-items-center bg-[#f6edcf]" aria-busy="true">
      <div aria-hidden="true" className="aspect-square w-2/3 max-w-md border-2 border-[#161510] border-t-[5rem] bg-[#ff5026]" />
    </div>
  ),
});

export default function Page() {
  return <Showcase />;
}
