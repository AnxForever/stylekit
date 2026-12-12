"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClipboardFeedback } from "@/components/ui/clipboard-feedback";
import { useClipboard } from "@/lib/hooks/use-clipboard";
import { useI18n } from "@/lib/i18n/context";
import type { TranslationKey } from "@/lib/i18n/translations";
import {
  AI_CLIENT_SETUPS,
  getAiClientSetupContent,
  getCursorInstallReviewUrl,
  type AiClientSetupId,
} from "@/lib/ai-access/client-setups";
import { cn } from "@/lib/utils";

const instructions: Record<AiClientSetupId, TranslationKey> = {
  "claude-code": "aiAccess.claudeCodeSteps",
  cursor: "aiAccess.cursorSteps",
  "codex-cli": "aiAccess.codexCliSteps",
  vscode: "aiAccess.vsCodeSteps",
  "gemini-cli": "aiAccess.geminiCliSteps",
  "chatgpt-web": "aiAccess.chatGptInstructions",
};

// Key by content so changing client also discards any pending clipboard feedback.
function CopyRow({ text, label }: { text: string; label: string }) {
  const { t, locale } = useI18n();
  const { copy, result, isCopied } = useClipboard();
  const copied = isCopied("setup");
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border border-border bg-foreground/[0.025] p-3 sm:pl-5">
        <code className="min-w-0 flex-[1_1_18rem] select-all whitespace-pre-wrap break-words font-mono text-[13px] leading-6 [overflow-wrap:anywhere]">{text}</code>
        <Button type="button" variant="secondary" className="min-h-11 w-full gap-2 px-4 sm:w-auto" onClick={() => void copy(text, "setup")}>
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          <span aria-live="polite">{copied ? t("aiAccess.copied") : label}</span>
        </Button>
      </div>
      {result?.state === "failed" && <ClipboardFeedback result={result} locale={locale} className="mt-2 mb-0" />}
    </div>
  );
}

interface DevelopersContentProps {
  alternatives: { id: string; name: string; content: string; docsUrl: string }[];
}

export function DevelopersContent({ alternatives }: DevelopersContentProps) {
  const { locale, t } = useI18n();
  const zh = locale === "zh";
  const [client, setClient] = useState<(typeof AI_CLIENT_SETUPS)[number]>(AI_CLIENT_SETUPS[0]);
  const example = zh
    ? "用 StyleKit 改造商品列表：瀑布流布局，卡片依次淡入，悬停时轻微上移。保留现有配色。"
    : "Use StyleKit for a masonry product grid with staggered entrances and hover lift. Keep the current colors.";

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-10 sm:py-16" data-cursor-aura="off">
      <h1 className="text-4xl leading-tight sm:text-5xl">{zh ? "把 StyleKit 接入 AI" : "Connect StyleKit to your AI"}</h1>
      <p className="mt-3 leading-7 text-foreground/70">
        {zh ? "只需配置一次。之后在 AI 对话里描述页面布局、动画或交互，不用切回网站。" : "Set up once. Ask for layouts, animations or interactions in your AI chat without returning to this page."}
      </p>

      <section className="mt-10" aria-labelledby="client-setup">
        <h2 id="client-setup" className="mb-4 text-xl">{zh ? "1. 选择客户端" : "1. Choose your client"}</h2>
        <div role="group" aria-labelledby="client-setup" className="mb-5 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:flex">
          {AI_CLIENT_SETUPS.map((item) => (
            <button type="button" key={item.id} aria-pressed={client.id === item.id} onClick={() => setClient(item)}
              className={cn("min-h-11 border px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:flex-1",
                client.id === item.id ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground/60")}>
              {item.name}
            </button>
          ))}
        </div>
        <CopyRow key={client.id} text={getAiClientSetupContent(client.id)} label={client.format === "command" ? t("aiAccess.copyCommand") : t("aiAccess.copyConfiguration")} />
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 text-sm leading-6">
          <p className="text-foreground/70">{t(instructions[client.id])} {client.format === "steps" && t("aiAccess.chatGptPermissions")}</p>
          <a href={client.docsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1 underline-offset-4 hover:underline">
            {t("aiAccess.officialDocs")} <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
        {client.id === "cursor" && (
          <a className="inline-flex min-h-11 items-center gap-1 text-sm underline underline-offset-4" href={getCursorInstallReviewUrl()}>
            {t("aiAccess.cursorInstall")} <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
      </section>

      <section className="mt-8" aria-labelledby="first-request">
        <h2 id="first-request" className="mb-4 text-xl">{zh ? "2. 在 AI 对话中试一句" : "2. Try this in chat"}</h2>
        <CopyRow key={locale} text={example} label={t("aiAccess.copyForAgent")} />
      </section>

      <details className="group mt-10 border-y border-border">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-sm [&::-webkit-details-marker]:hidden">
          {zh ? "其他接入方式：本地 MCP、CLI、Skill" : "Other setups: local MCP, CLI, Skill"}
          <ChevronDown size={16} className="group-open:rotate-180" aria-hidden />
        </summary>
        <div className="space-y-5 pb-6">
          <p className="max-w-prose text-sm leading-6 text-foreground/70">
            {zh ? "以下方式按需选用，无需全部安装。已有配置请合并，更新 Skill 前先备份本地修改。" : "Choose just the setup you need. Merge existing settings and back up local edits before updating a Skill."}
          </p>
          {alternatives.map(({ id, name, content, docsUrl }) => (
            <div key={id}>
              <a className="inline-flex min-h-10 items-center gap-1 text-sm hover:underline" href={docsUrl} target="_blank" rel="noreferrer">
                {name} <ArrowUpRight size={14} aria-hidden />
              </a>
              <CopyRow text={content} label={t("aiAccess.copy")} />
            </div>
          ))}
        </div>
      </details>
    </main>
  );
}
