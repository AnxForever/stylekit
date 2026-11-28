import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  button: () => (
    <div className="flex flex-wrap items-center gap-3">
      <button className="px-5 py-2.5 rounded-xl bg-[#2d5b63] text-white text-sm font-medium hover:bg-[#234b52] active:scale-[0.98] transition-all">
        Complete task
      </button>
      <button className="px-4 py-2.5 rounded-xl bg-[#e3f1ed] text-[#203b40] text-sm font-medium border border-[#2d5b63]/15 hover:bg-[#d5ebe5] transition-colors">
        Snooze
      </button>
    </div>
  ),
  card: () => (
    <section className="rounded-xl bg-white border border-[#2d5b63]/14 p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <span className="h-8 w-8 rounded-lg bg-[#e3f1ed] flex items-center justify-center text-xs font-semibold text-[#2d5b63]">
            3/5
          </span>
          <div>
            <h3 className="font-semibold text-[#203b40] text-sm">Today</h3>
            <p className="text-xs text-[#4b656b]">2 items remaining</p>
          </div>
        </div>
        <span className="text-xs font-mono text-[#557077]">65%</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#e3f1ed] overflow-hidden">
        <div className="h-full w-3/5 rounded-full bg-[#2d5b63]" />
      </div>
    </section>
  ),
  input: () => (
    <input
      type="text"
      placeholder="Add a quick task..."
      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#2d5b63]/20 text-[#203b40] placeholder:text-[#557077]/65 focus:outline-none focus:border-[#2d5b63] focus:ring-4 focus:ring-[#a9d8cc]/40 transition-all"
    />
  ),
  // Cover archetype: calm task workspace. Compact cards keep the task sheet
  // readable by reducing spacing and secondary copy, not clipping its contents.
  coverPreview: ({ locale } = {}) => (
    <div
      className="h-full w-full bg-[#f4f8f6] text-[#203b40]"
      style={{ containerType: "size", containerName: "soft-utility-cover" }}
    >
      <div className="soft-utility-cover-content flex h-full w-full flex-col gap-3 p-4">
        <div>
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-[7px] font-semibold uppercase tracking-[0.24em] text-[#557077]">
              {previewCopy(locale, "小步清单", "SMALL STEPS")}
            </p>
            <span className="soft-utility-cover-palette font-mono text-[7px] text-[#557077]/70">
              {previewCopy(locale, "深青 / 米白", "TEAL / CREAM")}
            </span>
          </div>
          <h3 className="soft-utility-cover-heading mt-2 text-[20px] font-bold leading-[1.06] tracking-tight">
            {previewCopy(locale, "安静的工具，", "Calm tools,")}
            <br />
            {previewCopy(locale, "清楚的状态。", "clear states.")}
          </h3>

          <div className="soft-utility-cover-summary mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[#dff0e9] px-2 py-0.5 text-[7px] font-semibold text-[#245c53]">
              {previewCopy(locale, "62% 完成", "62% done")}
            </span>
            <span className="rounded-full bg-[#f8e7c9] px-2 py-0.5 text-[7px] font-semibold text-[#7a5a1c]">
              {previewCopy(locale, "2 项逾期", "2 overdue")}
            </span>
            <span className="rounded-full bg-[#f6dee2] px-2 py-0.5 text-[7px] font-semibold text-[#7c4450]">
              {previewCopy(locale, "5 个任务", "5 tasks")}
            </span>
          </div>
        </div>

        <div className="soft-utility-cover-sheet mt-auto rounded-2xl border border-[#2d5b63]/12 bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold">
              {previewCopy(locale, "今日清单", "Today")}
            </span>
            <span className="font-mono text-[7.5px] text-[#557077]">3 / 5</span>
          </div>
          <div className="soft-utility-cover-progress mt-2 h-1 rounded-full bg-[#e3f1ed]">
            <div className="h-full w-3/5 rounded-full bg-[#2d5b63]" />
          </div>

          <div className="soft-utility-cover-tasks mt-2.5 space-y-1.5">
            <div className="soft-utility-cover-task flex items-center justify-between gap-1 rounded-lg bg-[#f7fbf9] px-2 py-1.5">
              <span className="flex items-center gap-1.5">
                <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-[#2d5b63] text-[6px] text-white">
                  ✓
                </span>
                <span className="text-[8.5px] text-[#4b656b] line-through">
                  {previewCopy(locale, "晨间回顾", "Morning review")}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-[#dff0e9] px-1.5 py-0.5 text-[6.5px] font-semibold text-[#245c53]">
                {previewCopy(locale, "完成", "Done")}
              </span>
            </div>

            <div className="soft-utility-cover-task flex items-center justify-between gap-1 px-2 py-0.5">
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 shrink-0 rounded-[3px] border-[1.25px] border-[#2d5b63]/40" />
                <span className="text-[8.5px] font-medium">
                  {previewCopy(locale, "处理发票 #204", "Invoice #204")}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-[#f8e7c9] px-1.5 py-0.5 text-[6.5px] font-semibold text-[#7a5a1c]">
                {previewCopy(locale, "待办", "Due")}
              </span>
            </div>

            <div className="soft-utility-cover-task flex items-center justify-between gap-1 px-2 py-0.5">
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 shrink-0 rounded-[3px] border-[1.25px] border-[#2d5b63]/40" />
                <span className="text-[8.5px] font-medium">
                  {previewCopy(locale, "整理本周计划", "Weekly plan")}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-[#dde7f8] px-1.5 py-0.5 text-[6.5px] font-semibold text-[#3c527d]">
                {previewCopy(locale, "专注", "Focus")}
              </span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @container soft-utility-cover (max-height: 260px) {
          .soft-utility-cover-content { gap: 8px; padding: 12px; }
          .soft-utility-cover-heading { margin-top: 4px; font-size: 16px; }
          .soft-utility-cover-summary { display: none; }
          .soft-utility-cover-sheet { padding: 8px; }
          .soft-utility-cover-progress { margin-top: 6px; }
          .soft-utility-cover-tasks { margin-top: 4px; }
          .soft-utility-cover-task { padding-block: 2px; }
        }
        @container soft-utility-cover (max-width: 240px) {
          .soft-utility-cover-palette { display: none; }
        }
        @container soft-utility-cover (max-width: 180px) or (max-height: 180px) {
          .soft-utility-cover-content { gap: 4px; padding: 8px; }
          .soft-utility-cover-heading { margin-top: 3px; font-size: 13px; }
          .soft-utility-cover-summary { display: none; }
          .soft-utility-cover-sheet { padding: 6px; }
          .soft-utility-cover-progress { margin-top: 4px; }
          .soft-utility-cover-tasks { margin-top: 4px; }
          .soft-utility-cover-task { margin: 0; padding: 2px; }
        }
      `}</style>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
