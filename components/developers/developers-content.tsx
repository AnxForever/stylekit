"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AgentConnection, AgentExample, CopyRow } from "@/components/ai/agent-connection";
import { useI18n } from "@/lib/i18n/context";

interface DevelopersContentProps {
  localConfig: string;
  resources: { name: string; docsUrl: string }[];
}

export function DevelopersContent({ localConfig, resources }: DevelopersContentProps) {
  const { t } = useI18n();
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-5 py-10 sm:px-10 sm:py-16" data-cursor-aura="off">
      <header>
        <h1 className="text-4xl leading-tight sm:text-5xl">{t("aiAccess.title")}</h1>
        <p className="mt-3 max-w-prose leading-7 text-foreground/70">{t("aiAccess.description")}</p>
      </header>
      <AgentConnection />
      <AgentExample />
      <details className="group border-y border-border">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-sm [&::-webkit-details-marker]:hidden">
          {t("aiAccess.advanced")} <ChevronDown size={16} className="group-open:rotate-180" aria-hidden />
        </summary>
        <div className="@container space-y-3 pb-5">
          <p className="text-sm leading-6 text-foreground/70">{t("aiAccess.stdioNote")}</p>
          <CopyRow text={localConfig} label={t("aiAccess.copyConfiguration")} />
          <div className="flex flex-wrap gap-x-5">
            {resources.map(({ name, docsUrl }) => (
              <a key={name} className="inline-flex min-h-11 items-center gap-1 text-sm hover:underline" href={docsUrl} target="_blank" rel="noreferrer">
                {name} <ArrowUpRight size={14} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </details>
    </main>
  );
}
