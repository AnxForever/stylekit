"use client";

import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { ClipboardFeedback } from "@/components/ui/clipboard-feedback";
import { useI18n } from "@/lib/i18n/context";
import { useClipboard } from "@/lib/hooks/use-clipboard";
import type { interactionGroups } from "@/lib/animations/interaction-atlas";
import { InteractionDemo } from "./interaction-demos";

export function SelectedInteraction({ groups }: { groups: typeof interactionGroups }) {
  return <InteractionAtlas groups={groups} current={useSearchParams().get("pattern")} />;
}

export function InteractionAtlas({ groups, current }: { groups: typeof interactionGroups; current: string | null }) {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const group = groups.find((g) => g.items.some(({ id }) => id === current)) ?? groups[0];
  const item = group.items.find(({ id }) => id === current) ?? group.items[0];
  const { name, hint, prompt } = item[locale];
  const { copy, isCopied, result } = useClipboard();
  const copied = isCopied(item.id, prompt);

  function select(id: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("pattern", id);
    window.history.replaceState(null, "", url);
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <LocalizedLink href="/animations" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-foreground">
        <ArrowLeft size={15} />{zh ? "动画集合" : "Animations"}
      </LocalizedLink>
      <h1 className="mt-2 text-4xl tracking-tight sm:text-5xl">{zh ? "交互图鉴" : "Interaction atlas"}</h1>
      <p className="mt-3 leading-7 text-foreground/70">
        {zh
          ? "试用拖拽排序、图片对比滑块等交互，复制包含触发条件、反馈和减少动态效果方案的 AI 提示词。"
          : "Try drag-to-reorder, image comparison and other UI patterns. Copy a prompt that specifies triggers, feedback and reduced motion."}
      </p>
      <div role="group" aria-label={zh ? "交互类别" : "Interaction category"} className="mt-7 flex flex-wrap gap-x-5 border-b border-border sm:gap-x-7">
        {groups.map((g) => (
          <button key={g.en} type="button" aria-pressed={group === g} onClick={() => select(g.items[0].id)}
            className="min-h-12 border-b-2 border-transparent text-sm text-muted hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground">
            {g[locale]}
          </button>
        ))}
      </div>
      <div className="grid gap-6 pt-6 md:grid-cols-[minmax(11rem,1fr)_minmax(0,3fr)] md:gap-10">
        <div role="group" aria-label={zh ? "交互示例" : "Examples"} className="grid grid-cols-2 content-start gap-1 md:grid-cols-1">
          {group.items.map((entry) => (
            <button type="button" key={entry.id} aria-pressed={item === entry} onClick={() => select(entry.id)}
              className="min-h-12 px-3 py-2 text-left text-sm hover:bg-foreground/5 aria-pressed:bg-foreground aria-pressed:text-background">
              {entry[locale].name}
            </button>
          ))}
        </div>
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-2xl" aria-live="polite">{name}</h2>
            {zh && <span lang="en" className="font-mono text-xs text-muted">{item.en.name}</span>}
          </div>
          <div className="grid min-h-64 min-w-0 place-items-center border border-border bg-foreground/[0.025] px-2 py-6 sm:px-6">
            <InteractionDemo key={item.id} id={item.id} zh={zh} />
          </div>
          <p className="mt-3 text-sm text-muted">{hint}</p>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <h3 className="text-lg">{zh ? "实现提示词" : "Implementation prompt"}</h3>
            <div className="flex items-center gap-4">
              {item.hasCode && (
                <LocalizedLink className="inline-flex min-h-11 items-center gap-1 text-sm hover:underline" href={`/animations/${item.id}`}>
                  {zh ? "查看代码" : "Code"} <ArrowUpRight size={14} />
                </LocalizedLink>
              )}
              <button type="button" onClick={() => void copy(prompt, item.id)} className="inline-flex min-h-11 items-center gap-2 bg-foreground px-4 text-sm text-background hover:bg-accent">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span aria-live="polite">{copied ? (zh ? "已复制" : "Copied") : (zh ? "复制给 Agent" : "Copy for agent")}</span>
              </button>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-foreground/80">{prompt}</p>
          {result?.state === "failed" && result.text === prompt && <ClipboardFeedback result={result} locale={locale} />}
        </div>
      </div>
    </article>
  );
}
