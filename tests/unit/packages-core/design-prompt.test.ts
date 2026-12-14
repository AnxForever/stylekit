import { describe, expect, it } from "vitest";
import { buildDesignPrompt, type DesignPromptOptions } from "@/packages/core/src/prompt";
import { getAllAnimationsMeta } from "@/lib/animations/meta";
import { getAllStylesMeta } from "@/lib/styles/meta";
import { getAnimationBySlug } from "@/lib/animations";

function compose(query: string, options?: Omit<DesignPromptOptions, "query">) {
  const result = buildDesignPrompt({ query, ...options });
  if ("error" in result) throw new Error(result.error);
  return result;
}

describe("agent design prompts", () => {
  it("pages through unique bilingual IDs, including every linked catalog method", () => {
    const ids = new Set<string>();
    const styles = new Set(getAllStylesMeta().filter((s) => s.styleType === "layout").map((s) => s.slug));
    const motions = new Set(getAllAnimationsMeta().map((a) => a.slug));
    let offset = 0;
    for (;;) {
      const page = compose("", { browse: true, limit: 20, offset });
      for (const { id, kind, name, assetKind } of page.methods) {
        expect(ids.has(id), id).toBe(false);
        ids.add(id);
        expect(name?.trim()).toBeTruthy();
        const en = compose(id);
        const zh = compose(id, { locale: "zh" });
        expect(en.methods).toEqual([expect.objectContaining({ id, kind })]);
        expect(zh.methods).toEqual(en.methods);
        expect(zh.prompt).toMatch(/\p{Script=Han}/u);
        expect(en.prompt).not.toMatch(/\p{Script=Han}/u);
        if (!assetKind) continue;
        if (assetKind === "style") {
          expect(styles.delete(id), id).toBe(true);
        } else {
          expect(motions.delete(id), id).toBe(true);
          const effect = getAnimationBySlug(id)!;
          if (effect.duration !== "continuous") expect(en.prompt).toContain(effect.duration);
          expect(en.prompt).toContain("prefers-reduced-motion");
        }
      }
      if (page.nextOffset === undefined) {
        expect(ids.size).toBe(page.total);
        break;
      }
      expect(page.nextOffset).toBeGreaterThan(offset);
      offset = page.nextOffset;
    }
    expect([...styles]).toEqual([]);
    expect([...motions]).toEqual([]);
  });

  it("keeps discovery lightweight and reusable without an asset link", () => {
    const page = compose("地图", { browse: true, focus: "layout" });
    const entry = page.methods.find((m) => m.id === "property-map-list")!;
    expect(entry.name).toBe("地图找房");
    expect(entry).not.toHaveProperty("assetKind");
    expect(page.prompt).not.toContain("35svh");
    expect(compose(entry.id, { locale: "zh" }).prompt).toContain("35svh");
    expect(compose("地图", { browse: true, offset: page.total, focus: "layout" }).methods).toEqual([]);
  });

  it.each([
    ["地图找房，依次淡入，双指缩放", ["property-map-list", "stagger-children", "canvas-zoom"]],
    ["kanban, staggered cards, drag to reorder", ["kanban-board", "stagger-children", "drag-physics"]],
    ["AI 对话，停止生成", ["ai-conversation", "streaming-chat"]],
    ["数据表格，折线图动画，表格排序", ["grouped-report", "line-chart-reveal", "table-sort"]],
    ["只要滚动叙事动画", ["scrollytelling-scenes"]],
    ["FLIP animation", ["flip-reflow"]],
    ["滚动爆炸图", ["scroll-exploded-view"]],
    ["kanban without animation, drag to reorder", ["kanban-board"]],
    ["分屏，不要悬停", ["split-screen"]],
  ] as const)("resolves %s without adding unrelated instructions", (query, expected) => {
    expect(compose(query).methods.map(({ id }) => id)).toEqual(expected);
  });

  it.each([
    ["分屏，不要使用悬停发光", ["split-screen"]],
    ["分屏，不需要添加悬停发光", ["split-screen"]],
    ["split screen, do not use hover glow", ["split-screen"]],
    ["split screen, don't use hover glow", ["split-screen"]],
    ["split screen, don’t add hover glow", ["split-screen"]],
    ["split screen, avoid using hover glow", ["split-screen"]],
    ["分屏，不要使用动画，依次淡入", ["split-screen"]],
    ["split screen, don't use animation, staggered entrance", ["split-screen"]],
    ["分屏，不要悬停发光；按钮需要悬停发光", ["split-screen", "hover-glow"]],
    ["split screen, do not use hover glow on cards; use hover glow on buttons", ["split-screen", "hover-glow"]],
  ] as const)("honors scoped exclusions in %s", (query, expected) => {
    expect(compose(query).methods.map(({ id }) => id)).toEqual(expected);
  });

  it("picks specific feedback over generic hover and keeps the prompt concise", () => {
    const result = compose("商品列表用瀑布流，卡片依次淡入，悬停发光");
    expect(result.methods.map((m) => m.id)).toEqual(["masonry-flow", "stagger-children", "hover-glow"]);
    expect(result.prompt).toContain("75ms");
    expect(result.prompt).toContain("prefers-reduced-motion");
    expect(result.prompt).not.toContain("4px");
    const english = compose("masonry product grid with staggered entrances and hover lift");
    expect(english.methods.map((m) => m.id)).toEqual(["masonry-flow", "stagger-children", "hover-lift"]);
  });

  it("respects a layout-only task and explicit motion opt-out", () => {
    const result = compose("split screen, stagger, hover lift", { focus: "layout" });
    expect(result.prompt).toContain("768px");
    expect(result.prompt).not.toMatch(/opacity|motion|Animation|Interaction/);
    expect(compose("分屏，不要动画").methods).toEqual([{ kind: "layout", id: "split-screen", assetKind: "style" }]);
  });

  it("distinguishes gestures from timed animations and avoids substring matches", () => {
    const result = compose("drag to reorder", { locale: "zh" });
    expect(result.prompt).toContain("pointercancel");
    expect(result.prompt).toContain("键盘");
    expect(result.prompt).not.toContain("continuous");
    expect(buildDesignPrompt({ query: "dragon" })).toHaveProperty("error");
  });
});
