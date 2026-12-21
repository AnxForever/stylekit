"use client";

import { useRef } from "react";
import { ArrowUpRight, ChevronDown, Plug } from "lucide-react";
import { Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle, ModalTrigger } from "@/components/ui/modal";
import { AgentConnection, AgentExample, CopyRow } from "./agent-connection";
import { useI18n } from "@/lib/i18n/context";
import { trackEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";
import { buildAiStyleHandoff, type AiStyleHandoff } from "@/lib/ai-access/client-setups";

interface ConnectAiButtonProps {
  location?: string;
  className?: string;
  styleContext?: AiStyleHandoff;
  animation?: { name: string; slug: string };
}

export function ConnectAiButton({ location = "home_hero", className, styleContext, animation }: ConnectAiButtonProps) {
  const { t, locale } = useI18n();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const name = styleContext?.name ?? animation?.name;
  const label = name ? t("aiAccess.useWithAgent") : t("aiAccess.title");
  return (
    <Modal>
      <ModalTrigger asChild>
        <button
          type="button"
          onClick={() => trackEvent("cta_click", { label: "connect_ai", location })}
          className={cn(
            "inline-flex min-h-11 items-center justify-center gap-2 transition-[color,background-color,border-color,scale] duration-150 ease-sk-out motion-safe:active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            name ? "rounded-md bg-foreground px-3 text-xs text-background hover:bg-foreground/90" : "border border-foreground/30 px-4 text-sm hover:border-foreground",
            className,
          )}
        >
          {name ? <ArrowUpRight size={15} aria-hidden /> : <Plug size={16} aria-hidden />}
          {label}
        </button>
      </ModalTrigger>
      <ModalContent
        className="max-h-[90dvh] max-w-xl gap-5 overflow-y-auto p-5 sm:p-6"
        onOpenAutoFocus={(event) => {
          // Focusing the first logo would open its tooltip and consume Escape.
          event.preventDefault();
          titleRef.current?.focus();
        }}
      >
        <ModalHeader className="min-w-0 space-y-2 pr-8 text-left">
          <ModalTitle ref={titleRef} tabIndex={-1} className="break-words text-xl font-normal tracking-tight outline-none">
            {name ?? label}
          </ModalTitle>
          <ModalDescription className="leading-6">{t(name ? "aiAccess.alreadyConnected" : "aiAccess.description")}</ModalDescription>
        </ModalHeader>
        {styleContext || animation ? (
          <div className="@container min-w-0 space-y-4">
            <CopyRow
              text={styleContext ? buildAiStyleHandoff(styleContext) : locale === "zh"
                ? `用 StyleKit 的「${animation?.name}」（${animation?.slug}）实现这个效果。按需获取动画代码，保留现有布局，并适配减少动态效果设置。`
                : `Use StyleKit's ${animation?.name} (${animation?.slug}) effect. Get the animation code as needed, preserve the layout and respect reduced motion.`}
              label={t("aiAccess.copyForAgent")}
              prose
            />
            <details className="group border-t border-border">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm [&::-webkit-details-marker]:hidden">
                {t("aiAccess.firstSetup")} <ChevronDown size={16} className="group-open:rotate-180" aria-hidden />
              </summary>
              <AgentConnection />
            </details>
          </div>
        ) : (
          <>
            <AgentConnection />
            <AgentExample />
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
