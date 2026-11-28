import dynamicImport from "next/dynamic";

export const dynamic = "force-static";
export const dynamicParams = false;

export const metadata = {
  title: "Retro CRT Terminal TUI Showcase | StyleKit",
  description:
    "tmux split-pane workstation with neofetch telemetry, ANSI 8-color palette, and Solarized Paper Light mode.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0F12]">
      <div className="border border-[#22313D] bg-[#0E151A] px-6 py-4 font-mono text-xs font-bold text-[#34D399]">
        ATTACHING TMUX SESSION...
      </div>
    </div>
  ),
});

export default function CrtTerminalShowcasePage() {
  return <ShowcaseContent />;
}
