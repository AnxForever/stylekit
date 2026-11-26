import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#0A0F12] p-4">
      <article className="w-full max-w-[236px] rounded-none border border-[#22313D] bg-[#0E151A] font-mono text-[#E6F1F5]">
        <div className="flex items-center justify-between border-b border-[#22313D] bg-[#11181E] px-2.5 py-1.5 text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 bg-[#F87171]" aria-hidden="true" />
            <span className="h-2 w-2 bg-[#FBBF24]" aria-hidden="true" />
            <span className="h-2 w-2 bg-[#34D399]" aria-hidden="true" />
            <span className="ml-1 font-bold">[1] tui.zsh</span>
          </div>
          <span className="text-[#34D399]">tmux 3.4</span>
        </div>
        <div className="space-y-1.5 p-3 text-[10px]">
          <div className="flex justify-between">
            <span className="text-[#38BDF8]">role</span>
            <span>Systems / CLI</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#38BDF8]">mode</span>
            <span className="text-[#34D399]">Phosphor / Paper</span>
          </div>
          <div className="flex gap-1 pt-1" aria-hidden="true">
            <span className="h-2 w-4 bg-[#34D399]" />
            <span className="h-2 w-4 bg-[#38BDF8]" />
            <span className="h-2 w-4 bg-[#FBBF24]" />
            <span className="h-2 w-4 bg-[#F472B6]" />
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#22313D] bg-[#11181E] px-2.5 py-1 text-[9px]">
          <span className="bg-[#34D399] px-1.5 py-0.5 font-bold text-[#0A0F12]">[NORMAL]</span>
          <span className="text-[#9CB3C2]">0:profile*</span>
        </div>
      </article>
    </div>
  ),
  button: () => (
    <button className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#34D399] bg-[#34D399] px-4 py-2.5 font-mono text-xs font-bold text-[#0A0F12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F12]">
      <span>$</span>
      <span>open pane</span>
    </button>
  ),
  card: () => (
    <article className="rounded-none border border-[#22313D] border-l-4 border-l-[#38BDF8] bg-[#0E151A] p-3.5 font-mono text-[#E6F1F5]">
      <p className="text-xs font-bold text-[#38BDF8]">[1] cloudlink.rs</p>
      <p className="mt-1 text-xs text-[#9CB3C2]">&gt; tmux split-pane workstation</p>
    </article>
  ),
  input: () => (
    <input
      aria-label="Shell filter prompt"
      placeholder="$ grep --pane tmux..."
      className="min-h-11 w-full rounded-none border border-[#22313D] bg-[#0E151A] px-3 py-2 font-mono text-xs text-[#E6F1F5] placeholder:text-[#9CB3C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
    />
  ),
} satisfies StylePreviewComponents;

export default preview;
