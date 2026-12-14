import { getAnimationMetaBySlug } from "@/lib/animations/meta";
import type { Locale } from "@/lib/i18n/translations";
import { getStyleMetaBySlug } from "@/lib/styles/meta";
import { animationPatterns } from "./animation-patterns";
import { interactionPatterns } from "./interaction-patterns";
import { interfacePatterns } from "./interface-patterns";
import { loaders } from "@/lib/animations/ui-moments/catalog";
import { layoutPatterns } from "./layout-patterns";
import { layouts } from "./layouts";
import { animations, interactions } from "./motion";
import type { MethodGuide } from "./types";

export const DESIGN_FOCUS = ["layout", "animation", "interaction"] as const;
export type DesignFocus = (typeof DESIGN_FOCUS)[number];

export interface DesignPromptOptions {
  query: string;
  focus?: DesignFocus;
  locale?: Locale;
  /** Return short names and IDs instead of full instructions. */
  browse?: boolean;
  limit?: number;
  offset?: number;
}

interface MethodRef {
  kind: DesignFocus;
  id: string;
  assetKind?: "style" | "animation";
}

export interface DesignPrompt {
  source: "bundled";
  locale: Locale;
  methods: (MethodRef & { name?: string })[];
  prompt: string;
  total?: number;
  nextOffset?: number;
}

interface Method {
  ref: MethodRef;
  guide: MethodGuide;
  name: Record<Locale, string>;
  terms: string[];
  duration?: string;
}

const labels = {
  en: { layout: "Layout", animation: "Animation", interaction: "Interaction" },
  zh: { layout: "布局", animation: "动画", interaction: "交互" },
};

// Latin word boundaries without requiring whitespace around Chinese text.
function normalize(text: string) {
  return text.normalize("NFKC").toLowerCase().replace(/\bdon['’]t\b/g, "do not").replace(/[a-z0-9]+/g, " $& ").replace(/[-_\s]+/g, " ");
}

// The style and animation catalogs own asset names and durations. Standalone
// methods describe compositions and must not promise downloadable code.
function indexMethods(kind: DesignFocus, ...sources: Record<string, MethodGuide>[]): Method[] {
  const methods: Method[] = [];
  for (const source of sources) {
    for (const [id, guide] of Object.entries(source)) {
      const ref: MethodRef = { id, kind };
      if (!guide.standalone) ref.assetKind = kind === "layout" ? "style" : "animation";
      const motion = ref.assetKind === "animation" ? getAnimationMetaBySlug(id) : undefined;
      const asset = ref.assetKind === "style" ? getStyleMetaBySlug(id) : motion;
      const name = {
        en: asset?.nameEn ?? guide.terms.find((term) => !/\p{Script=Han}/u.test(term)) ?? id,
        zh: asset?.name ?? guide.terms.find((term) => /\p{Script=Han}/u.test(term)) ?? id,
      };
      const terms = [id, name.en, name.zh, ...guide.terms].map(normalize);
      methods.push({ ref, guide, name, terms: [...new Set(terms)], duration: motion?.duration });
    }
  }
  return methods;
}

const loaderGuides = Object.fromEntries(loaders.map((item) => [item.slug, {
  terms: [item.name + "加载", item.nameEn + " loader"],
  zh: `异步任务开始时显示「${item.name}」加载指示。${item.description}预留 ${item.size}px，完成或失败后停止，状态文本只播报一次。`,
  en: `Show the ${item.nameEn} loader during the pending state. ${item.descriptionEn} Reserve ${item.size}px, announce loading once and stop on success or failure.`,
}]));

const catalog = [
  ...indexMethods("layout", layouts, layoutPatterns),
  ...indexMethods("animation", animations, animationPatterns, loaderGuides),
  ...indexMethods("interaction", interactions, interactionPatterns, interfacePatterns),
];

const excludedPrefix = /(?:不要|不用|不需要|无需|禁止|禁用|关闭|去掉|避免|无|\b(?:do not|not|no|without|avoid|disable|remove))(?:\s*(?:使用|添加|加入|采用|任何|use|using|add|adding|any))?\s*$/;

function isRequested(task: string, term: string): boolean {
  let from = 0;
  for (;;) {
    const at = task.indexOf(term, from);
    if (at < 0) return false;
    if (!excludedPrefix.test(task.slice(0, at))) return true;
    from = at + term.length;
  }
}

function matchTask(query: string, focus?: DesignFocus): Method[] {
  const task = normalize(query);
  const exact = catalog.find(({ ref }) => ref.id === query && (!focus || ref.kind === focus));
  if (exact) return [exact];

  let staticOnly = false;
  for (const match of task.matchAll(/动效|动画|\banimations?\b|\bmotion\b/g)) {
    if (excludedPrefix.test(task.slice(0, match.index))) {
      staticOnly = true;
      break;
    }
  }
  const matches: { method: Method; term: string }[] = [];
  for (const method of catalog) {
    const { kind } = method.ref;
    if (focus && kind !== focus) continue;
    if (staticOnly && (kind === "animation" || (kind === "interaction" && method.ref.assetKind))) continue;
    let best = "";
    for (const term of method.terms) {
      if (term.length <= best.length) continue;
      if (!isRequested(task, term)) continue;
      best = term;
    }
    if (best) matches.push({ method, term: best });
  }
  // Do not infer a second behavior from part of a more specific phrase.
  // For example, "滚动叙事动画" is one request, not also a layout change.
  matches.sort((a, b) => b.term.length - a.term.length);
  const selected: typeof matches = [];
  for (const match of matches) {
    if (selected.some(({ method, term }) => method.ref.kind === match.method.ref.kind || term.includes(match.term))) continue;
    selected.push(match);
    if (focus || selected.length === DESIGN_FOCUS.length) break;
  }
  return selected.map(({ method }) => method)
    .sort((a, b) => DESIGN_FOCUS.indexOf(a.ref.kind) - DESIGN_FOCUS.indexOf(b.ref.kind));
}

/** Each task yields at most one method per dimension, never untrusted query text. */
export function buildDesignPrompt(options: DesignPromptOptions): DesignPrompt | { error: string } {
  const { focus, browse, offset = 0, limit = 8 } = options;
  const query = options.query.trim();
  const locale = options.locale ?? (/\p{Script=Han}/u.test(query) ? "zh" : "en");
  const zh = locale === "zh";
  const label = labels[locale];
  if (browse) {
    const filter = normalize(query).trim();
    const matches = catalog.filter(({ ref, terms }) =>
      (!focus || ref.kind === focus) && (!filter || terms.some((term) => term.includes(filter))),
    );
    const page = matches.slice(offset, offset + Math.min(limit, 20));
    const methods = page.map(({ ref, name }) => ({ ...ref, name: name[locale] }));
    const next = offset + methods.length;
    const lines = methods.map(({ id, kind, name }) => `${label[kind]} · ${name} (${id})`);
    if (next < matches.length) lines.push(`${zh ? "下一页" : "Next"}: offset=${next}`);
    return {
      source: "bundled", locale, methods, total: matches.length,
      ...(next < matches.length ? { nextOffset: next } : {}),
      prompt: lines.join("\n") || (zh ? "本页没有匹配方法。" : "No matches on this page."),
    };
  }

  const selected = matchTask(query, focus);
  if (!selected.length) {
    return { error: zh
      ? "请描述具体布局或效果，例如分屏、依次淡入或按钮按压。也可先浏览方法目录。"
      : "No matching method. Try split screen, staggered entrance or button press, or browse the catalog." };
  }
  const lines = selected.map(({ ref, duration, guide }) => {
    const timing = duration && duration !== "continuous" ? ` (${duration})` : "";
    return `${label[ref.kind]}${timing}${zh ? "：" : ": "}${guide[locale]}`;
  });
  if (selected.some(({ ref }) => ref.kind === "animation" || ref.assetKind === "animation" || ref.id === "press-feedback")) {
    lines.push(zh
      ? "开启 prefers-reduced-motion: reduce 时直接显示最终状态，保留操作反馈。"
      : "With prefers-reduced-motion: reduce, show the final state immediately and retain action feedback.");
  }
  return { source: "bundled", locale, methods: selected.map(({ ref }) => ({ ...ref })), prompt: lines.join("\n") };
}
