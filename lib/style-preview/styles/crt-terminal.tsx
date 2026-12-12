import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  // Cover archetype: tmux split-pane workstation. Full-bleed phosphor CRT screen
  // with TTY header, neofetch identity + ANSI 8-color bar, numbered [1]-[2]
  // tmux sub-panes, subtle 4px scanlines, and [NORMAL] status strip.
  coverPreview: ({ locale } = {}) => (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A0F12] font-mono text-[#E6F1F5]">
      {/* Subtle 4px CRT scanline film (3.5% opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(230,241,245,0.035) 0px, rgba(230,241,245,0.035) 1px, transparent 1px, transparent 4px)",
        }}
      />

      {/* TTY Chrome Bar */}
      <div className="flex items-center justify-between border-b border-[#22313D] bg-[#11181E] px-3 py-1.5 text-[8.5px]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 bg-[#F87171]" aria-hidden="true" />
          <span className="h-2 w-2 bg-[#FBBF24]" aria-hidden="true" />
          <span className="h-2 w-2 bg-[#34D399]" aria-hidden="true" />
          <span className="ml-1 font-bold text-[#E6F1F5]">tty0://tui.zsh</span>
        </div>
        <span className="pr-[56px] text-[#34D399]">tmux 3.4</span>
      </div>

      {/* Main Split Panes */}
      <div className="grid flex-1 grid-cols-[0.95fr_1.05fr] divide-x divide-[#22313D]">
        {/* Pane 0: Identity & Neofetch */}
        <div className="flex flex-col justify-between bg-[#0E151A] p-2.5">
          <div>
            <div className="flex items-center justify-between border-b border-[#22313D] pb-1 text-[7.5px]">
              <span className="text-[#34D399]">[0] neofetch</span>
              <span className="text-[#9CB3C2]">zsh</span>
            </div>

            {/* Pixel monogram + telemetry */}
            <div className="mt-2 flex items-start gap-2">
              <div
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 grid-cols-5 gap-[2px] border border-[#34D399]/60 bg-[#0A0F12] p-1"
              >
                {[
                  0, 1, 1, 1, 0,
                  1, 0, 1, 0, 1,
                  1, 1, 1, 1, 1,
                  0, 1, 0, 1, 0,
                  1, 0, 0, 0, 1,
                ].map((bit, i) => (
                  <span
                    key={i}
                    className={bit ? "bg-[#34D399]" : "bg-[#192630]"}
                  />
                ))}
              </div>
              <div className="min-w-0 space-y-0.5 text-[7.5px] leading-tight">
                <div>
                  <span className="text-[#38BDF8]">os</span>{" "}
                  <span className="text-[#E6F1F5]">POSIX</span>
                </div>
                <div>
                  <span className="text-[#38BDF8]">sh</span>{" "}
                  <span className="text-[#34D399]">tmux+vim</span>
                </div>
                <div>
                  <span className="text-[#38BDF8]">up</span>{" "}
                  <span className="text-[#FBBF24]">14d 06h</span>
                </div>
              </div>
            </div>

            {/* Command prompt line */}
            <div className="mt-2.5 border border-[#22313D] bg-[#0A0F12] px-2 py-1 text-[7.5px]">
              <span className="text-[#34D399]">$</span>{" "}
              <span className="text-[#E6F1F5]">
                {previewCopy(locale, "status --all", "status --all")}
              </span>
              <span className="ml-0.5 inline-block h-2.5 w-1.5 bg-[#34D399] align-middle" />
            </div>
          </div>

          {/* ANSI 8-color swatch strip */}
          <div>
            <div className="mb-1 text-[6.5px] uppercase tracking-widest text-[#9CB3C2]">
              ANSI PALETTE
            </div>
            <div className="grid grid-cols-8 gap-0.5" aria-hidden="true">
              {[
                "#22313D",
                "#F87171",
                "#34D399",
                "#FBBF24",
                "#38BDF8",
                "#F472B6",
                "#2DD4BF",
                "#E6F1F5",
              ].map((hex) => (
                <span key={hex} className="h-2.5" style={{ backgroundColor: hex }} />
              ))}
            </div>
          </div>
        </div>

        {/* Pane 1: Stacked numbered sub-panes */}
        <div className="flex flex-col justify-between gap-2 bg-[#0A0F12] p-2.5">
          {/* Sub-pane [1] */}
          <div className="border border-[#22313D] border-l-[3px] border-l-[#38BDF8] bg-[#0E151A] p-2">
            <div className="flex items-center justify-between text-[7.5px]">
              <span className="font-bold text-[#38BDF8]">[1] cloudlink.rs</span>
              <span className="text-[#9CB3C2]">v0.6</span>
            </div>
            <p className="mt-1 text-[7.5px] leading-snug text-[#9CB3C2]">
              &gt; {previewCopy(locale, "SSH 护栏策略就绪", "SSH policy guardrail")}
            </p>
            <div className="mt-1.5 flex items-center gap-1.5 text-[7px]">
              <div className="h-1.5 flex-1 bg-[#1B2832]">
                <div className="h-full w-[82%] bg-[#34D399]" />
              </div>
              <span className="text-[#34D399]">82%</span>
            </div>
          </div>

          {/* Sub-pane [2] */}
          <div className="border border-[#22313D] border-l-[3px] border-l-[#F472B6] bg-[#0E151A] p-2">
            <div className="flex items-center justify-between text-[7.5px]">
              <span className="font-bold text-[#F472B6]">[2] telemetry.log</span>
              <span className="text-[#FBBF24]">LIVE</span>
            </div>
            <div className="mt-1 space-y-0.5 text-[7px] text-[#9CB3C2]">
              <div className="flex justify-between">
                <span>&gt; latency</span>
                <span className="text-[#34D399]">4.2ms</span>
              </div>
              <div className="flex justify-between">
                <span>&gt; mode</span>
                <span className="text-[#E6F1F5]">PHOSPHOR</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tmux status bar */}
      <div className="flex items-center justify-between border-t border-[#22313D] bg-[#11181E] px-2.5 py-1 text-[8px]">
        <div className="flex items-center gap-1.5">
          <span className="bg-[#34D399] px-1.5 py-0.5 font-bold text-[#0A0F12]">
            [NORMAL]
          </span>
          <span className="text-[#38BDF8]">0:work*</span>
          <span className="text-[#9CB3C2]">1:logs</span>
        </div>
        <span className="text-[#FBBF24]">UTF-8</span>
      </div>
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
