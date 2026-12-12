"use client";

import { useId, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Ellipsis } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ClipboardFeedback } from "@/components/ui/clipboard-feedback";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AI_CLIENT_SETUPS, getAiClientSetupContent, getClientSetupLink } from "@/lib/ai-access/client-setups";
import { useClipboard } from "@/lib/hooks/use-clipboard";
import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function CopyRow({ text, label, prose = false }: { text: string; label: string; prose?: boolean }) {
  const { t, locale } = useI18n();
  const { copy, result, isCopied } = useClipboard();
  const copied = isCopied("value", text);
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-3 border border-border bg-foreground/[0.025] p-3">
        <div className="min-w-0 flex-[1_1_16rem] select-all whitespace-pre-wrap [overflow-wrap:anywhere]">
          {prose ? <p className="text-sm leading-6">{text}</p> : <code className="font-mono text-[13px] leading-5">{text}</code>}
        </div>
        <button
          className={cn("inline-flex min-h-11 grow items-center justify-center gap-2 bg-foreground px-4 text-sm text-background hover:bg-foreground/90 @min-[27rem]:grow-0", focus)}
          type="button"
          onClick={() => void copy(text, "value")}
        >
          {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
          <span>{copied ? t("aiAccess.copied") : label}</span>
        </button>
      </div>
      {copied && <span role="status" className="sr-only">{t("aiAccess.copied")}</span>}
      {result?.state === "failed" && <ClipboardFeedback result={result} locale={locale} className="mt-2 mb-0" />}
    </div>
  );
}

type Client = (typeof AI_CLIENT_SETUPS)[number];
const pinned = AI_CLIENT_SETUPS.slice(0, 3);
const remaining = AI_CLIENT_SETUPS.slice(3);
const iconButton = "flex size-11 items-center justify-center rounded-md border transition-colors";

/** The default is the hosted URL, not a package or a particular vendor. */
export function AgentConnection() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<Client>(AI_CLIENT_SETUPS[0]);
  const [moreOpen, setMoreOpen] = useState(false);
  const morePanel = useRef<HTMLDivElement>(null);
  const fourth = pinned.includes(selected) ? remaining[0] : selected;
  const labelId = useId();
  const { id, format } = selected;
  const content = getAiClientSetupContent(id);
  const link = getClientSetupLink(id);
  const copyLabel = format === "command" ? t("aiAccess.copyCommand")
    : format === "json" ? t("aiAccess.copyConfiguration") : t("aiAccess.copyUrl");

  function renderLogo(item: Client) {
    const name = item.id === "http" ? t("aiAccess.generic") : item.name;
    return (
      <Tooltip key={item.id}>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label={name}
            aria-pressed={id === item.id}
            onClick={() => {
              setSelected(item);
              setMoreOpen(false);
            }}
            className={cn(iconButton, focus, id === item.id
              ? "border-foreground bg-foreground text-background"
              : "border-border hover:border-foreground/70")}
          >
            <span
              aria-hidden="true"
              className="size-6 bg-current"
              style={{ mask: `url(/ai-clients/${item.icon}.svg) center / contain no-repeat` }}
            />
          </button>
        </TooltipTrigger>
        <TooltipContent className="z-[70]">{name}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div className="@container min-w-0">
      <div className="mb-3 flex items-baseline justify-between gap-2 text-sm">
        <span id={labelId} className="font-medium">{t("aiAccess.clientsLabel")}</span>
        <span aria-live="polite" className="text-right text-foreground/70 pointer-fine:sr-only">
          {id === "http" ? t("aiAccess.generic") : selected.name}
        </span>
      </div>
      <TooltipProvider delayDuration={200}>
        <div role="group" aria-labelledby={labelId} className="flex gap-1.5">
          {pinned.map(renderLogo)}
          {renderLogo(fourth)}
          <Popover open={moreOpen} onOpenChange={setMoreOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label={t("aiAccess.moreAgents")}
                title={t("aiAccess.moreAgents")}
                className={cn(iconButton, focus, "border-border hover:border-foreground/70 data-[state=open]:bg-foreground/5")}
              >
                <Ellipsis size={20} aria-hidden />
              </button>
            </PopoverTrigger>
            <PopoverContent
              ref={morePanel}
              aria-label={t("aiAccess.moreAgents")}
              align="end"
              sideOffset={8}
              collisionPadding={12}
              className="z-[60] grid max-h-[var(--radix-popover-content-available-height)] w-fit grid-cols-4 gap-1.5 overflow-y-auto rounded-lg border border-border p-2"
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                morePanel.current?.focus();
              }}
            >
              {moreOpen && remaining.map((item) => item !== fourth && renderLogo(item))}
            </PopoverContent>
          </Popover>
        </div>
      </TooltipProvider>
      <div className="mt-5 space-y-3">
        <p className="text-sm leading-6 text-foreground/75">{t(`aiAccess.setup.${id}`)}</p>
        {link && (
          <a href={link} target={link.startsWith("https:") ? "_blank" : undefined} rel="noreferrer"
            className={cn("inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline underline-offset-4", focus)}>
            {format === "json" ? t("aiAccess.review") : t("aiAccess.openSettings")} <ArrowUpRight size={15} aria-hidden />
          </a>
        )}
        <CopyRow key={id} text={content} label={copyLabel} />
      </div>
    </div>
  );
}

export function AgentExample() {
  const { t } = useI18n();
  return (
    <div className="@container min-w-0 border-t border-border pt-5">
      <p className="mb-3 text-sm font-medium">{t("aiAccess.tryInChat")}</p>
      <CopyRow text={t("aiAccess.example")} label={t("aiAccess.copyForAgent")} prose />
    </div>
  );
}
