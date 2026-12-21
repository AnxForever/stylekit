"use client";

import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function LayoutMode({ styled, onChange }: { styled: boolean; onChange: (styled: boolean) => void }) {
  const { locale } = useI18n();
  const zh = locale === "zh";
  return (
    <div
      role="group"
      aria-label={zh ? "预览方式" : "Preview mode"}
      className="inline-flex shrink-0 rounded-md border border-border bg-background p-0.5"
    >
      {[false, true].map((example) => (
        <button
          key={String(example)}
          type="button"
          aria-pressed={styled === example}
          onClick={() => onChange(example)}
          className={cn(
            "min-h-[38px] rounded px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2",
            styled === example ? "bg-foreground text-background" : "hover:bg-foreground/5"
          )}
        >
          {example ? (zh ? "实例" : "Example") : (zh ? "线框" : "Wireframe")}
        </button>
      ))}
    </div>
  );
}
