import type { StylePreviewComponents } from "../types";
import { previewCopy } from "../copy";

const preview = {
  button: () => (
    <div className="flex flex-wrap items-center gap-3">
      <button className="px-5 py-2.5 rounded-xl bg-[#66508f] text-white text-sm font-medium hover:bg-[#57427e] active:scale-[0.98] transition-all">
        Add block
      </button>
      <button className="px-4 py-2.5 rounded-xl bg-[#cbefdf]/75 text-[#264b3b] text-sm font-medium hover:bg-[#cbefdf] transition-colors">
        Save
      </button>
    </div>
  ),
  card: () => (
    <div className="p-4 rounded-2xl bg-[#fff8f0] border border-[#332d3d]/10">
      <div className="rounded-xl border-l-2 border-[#66508f] bg-[#d9c7ff]/35 px-3.5 py-2.5">
        <div className="flex items-center justify-between text-xs text-[#5b5364]">
          <span>11:00 — 12:00</span>
          <span className="h-2 w-2 rounded-full bg-[#ffb5a7]" />
        </div>
        <h3 className="mt-1 text-sm font-semibold text-[#332d3d]">
          Studio Focus Block
        </h3>
      </div>
    </div>
  ),
  input: () => (
    <input
      type="text"
      placeholder="Schedule a quiet block..."
      className="w-full px-4 py-2.5 rounded-xl bg-[#fff8f0] border border-[#332d3d]/15 text-[#332d3d] placeholder:text-[#5b5364]/65 focus:outline-none focus:border-[#66508f] transition-all"
    />
  ),
  // Cover archetype: soft community feed. Big lilac promise, then one real post
  // card — avatar, caption, image, like row and a Save pill — nothing decorative.
  coverPreview: ({ locale } = {}) => (
    <div
      className="h-full w-full bg-[#fff8f0] text-[#3d3346]"
      style={{ containerType: "size", containerName: "pastel-cover" }}
    >
      <div className="pastel-cover-content flex h-full w-full flex-col p-4">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-[6.5px] font-semibold tracking-[0.22em] text-[#9d8bbd]">
            {previewCopy(locale, "桃桃小圈", "PEACH CIRCLE")}
          </span>
          <span className="pastel-cover-palette font-mono text-[6.5px] text-[#b5a6c4]">
            {previewCopy(locale, "奶油 / 淡紫", "CREAM / LILAC")}
          </span>
        </div>

        <h3 className="pastel-cover-heading mt-1.5 text-[21px] font-bold leading-[1.05] tracking-tight text-[#66508f]">
          {previewCopy(locale, "柔和的颜色，", "Soft color,")}
          <br />
          {previewCopy(locale, "明确的心情。", "clear mood.")}
        </h3>

        <div className="pastel-cover-post mt-2.5 flex min-h-0 flex-1 flex-col rounded-2xl border border-[#332d3d]/10 bg-white p-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ffe49a] text-[6.5px] font-bold text-[#7b6420]">
              MC
            </span>
            <div className="min-w-0">
              <p className="text-[8.5px] font-semibold text-[#3d3346]">
                Mia Chen
              </p>
              <p className="text-[6.5px] text-[#a396ae]">
                {previewCopy(locale, "2 分钟前 · 烘焙", "2m ago · baking")}
              </p>
            </div>
          </div>

          <div className="pastel-cover-image relative mt-2 min-h-[54px] flex-1 overflow-hidden rounded-xl bg-gradient-to-br from-[#cbefdf] to-[#ffe49a]">
            <span className="absolute bottom-[-14px] left-4 h-14 w-14 rounded-full bg-[#ffb5a7]" />
            <span className="absolute right-3 top-3 h-5 w-5 rounded-full bg-white/85" />
          </div>

          <div className="pastel-cover-actions mt-2 flex shrink-0 items-center justify-between gap-1">
            <p className="pastel-cover-count text-[7.5px] font-semibold text-[#66508f]">
              {previewCopy(
                locale,
                "128 喜欢 · 12 评论",
                "128 likes · 12 comments",
              )}
            </p>
            <span className="shrink-0 rounded-full bg-[#66508f] px-2.5 py-1 text-[7px] font-semibold text-white">
              {previewCopy(locale, "收藏", "Save")}
            </span>
          </div>
        </div>
      </div>
      <style>{`
        @container pastel-cover (max-height: 260px) {
          .pastel-cover-content { padding: 12px; }
          .pastel-cover-heading { margin-top: 4px; font-size: 17px; }
          .pastel-cover-post { margin-top: 8px; padding: 8px; }
          .pastel-cover-image { margin-top: 6px; min-height: 24px; }
          .pastel-cover-actions { margin-top: 6px; }
        }
        @container pastel-cover (max-width: 240px) {
          .pastel-cover-palette { display: none; }
        }
        @container pastel-cover (max-width: 180px) or (max-height: 180px) {
          .pastel-cover-content { padding: 8px; }
          .pastel-cover-heading { margin-top: 3px; font-size: 13px; }
          .pastel-cover-post { margin-top: 4px; padding: 6px; }
          .pastel-cover-image { margin-top: 4px; min-height: 16px; }
          .pastel-cover-actions { margin-top: 4px; }
          .pastel-cover-count { font-size: 6px; }
        }
      `}</style>
    </div>
  ),
} satisfies StylePreviewComponents;

export default preview;
