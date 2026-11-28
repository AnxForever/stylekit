"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useI18n } from "@/lib/i18n/context";

interface ColorPaletteProps {
  colors: {
    primary: string;
    secondary: string;
    accent: string[];
  };
}

const HEX_RE = /^#[0-9a-f]{6}$/i;

/**
 * Async Clipboard is unavailable outside secure contexts and can be denied by
 * permissions. Falling back keeps the copy affordance honest rather than
 * showing "copied" for a write that never landed.
 */
function legacyCopy(value: string): boolean {
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  document.body.removeChild(field);
  return copied;
}

/** Relative luminance, used to pick a legible overlay on the swatch itself. */
function luminance(hex: string): number {
  const value = parseInt(hex.slice(1), 16);
  const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map(
    (channel) => {
      const normalized = channel / 255;
      return normalized <= 0.03928
        ? normalized / 12.92
        : ((normalized + 0.055) / 1.055) ** 2.4;
    }
  );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function ColorPalette({ colors }: ColorPaletteProps) {
  const { locale } = useI18n();
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    },
    []
  );

  const copyValue = useCallback(async (value: string) => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      copied = legacyCopy(value);
    }
    if (!copied) return;
    setCopiedValue(value);
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => setCopiedValue(null), 1500);
  }, []);

  const labels = {
    primary: locale === "zh" ? "主色" : "Primary",
    secondary: locale === "zh" ? "辅助色" : "Secondary",
    accent: locale === "zh" ? "强调色" : "Accent",
    copy: locale === "zh" ? "复制色值" : "Copy color value",
    copied: locale === "zh" ? "已复制" : "Copied",
  };

  const allColors = [
    { name: labels.primary, value: colors.primary },
    { name: labels.secondary, value: colors.secondary },
    ...colors.accent.map((value, index) => ({
      name: `${labels.accent} ${index + 1}`,
      value,
    })),
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
        {allColors.map((color, index) => {
          const isLinkable = HEX_RE.test(color.value);
          const isCopied = copiedValue === color.value;
          const overlay =
            HEX_RE.test(color.value) && luminance(color.value) > 0.55
              ? "text-black/70"
              : "text-white/85";

          return (
            <div key={`${color.name}-${color.value}-${index}`}>
              <button
                type="button"
                onClick={() => void copyValue(color.value)}
                aria-label={`${labels.copy}: ${color.value}`}
                className="group relative block aspect-square w-full cursor-pointer overflow-hidden border border-border transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                style={{ backgroundColor: color.value }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${overlay}`}
                >
                  <Copy className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 flex items-center justify-center bg-black/55 text-white transition-opacity ${
                    isCopied ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <Check className="h-5 w-5" strokeWidth={2} />
                </span>
              </button>
              <p className="mt-2 text-xs text-muted">{color.name}</p>
              {isLinkable ? (
                <LocalizedLink
                  href={`/colors/${color.value.slice(1).toLowerCase()}`}
                  className="block font-mono text-xs uppercase transition-colors hover:text-foreground hover:underline hover:underline-offset-4"
                >
                  {color.value}
                </LocalizedLink>
              ) : (
                <p className="font-mono text-xs uppercase">{color.value}</p>
              )}
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        {copiedValue ? `${labels.copied}: ${copiedValue}` : ""}
      </p>
    </div>
  );
}
