"use client";

import { useI18n } from "@/lib/i18n/context";
import { trackEvent } from "@/lib/analytics/events";
import { useClipboard } from "@/lib/hooks/use-clipboard";
import { ClipboardFeedback } from "@/components/ui/clipboard-feedback";

interface CodeBlockProps {
  code: string;
  language?: string;
  slug?: string;
  onCopySuccess?: () => void;
}

export function CodeBlock({
  code,
  language = "tsx",
  slug,
  onCopySuccess,
}: CodeBlockProps) {
  const { t, locale } = useI18n();
  const { copy, result, isCopied } = useClipboard();
  const copied = isCopied("code-block", code);

  const handleCopy = async () => {
    const success = await copy(code, "code-block");
    if (!success) return;
    trackEvent("code_copy", { slug: slug ?? null, language });
    onCopySuccess?.();
  };

  return (
    <div className="border border-border">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <span className="text-xs text-muted font-mono uppercase tracking-wider">{language}</span>
        <button
          onClick={handleCopy}
          className="text-xs text-muted hover:text-foreground transition-colors px-2 py-1"
        >
          {copied ? t("export.copied") : t("export.copyCode")}
        </button>
      </div>
      <pre className="!mt-0 !rounded-none !bg-transparent p-4 overflow-auto max-h-[400px]">
        <code className="text-sm text-foreground">{code.trim()}</code>
      </pre>
      {result?.state === "failed" && result.text === code && (
        <div className="px-4 pb-4">
          <ClipboardFeedback result={result} locale={locale} className="mb-0" />
        </div>
      )}
    </div>
  );
}
