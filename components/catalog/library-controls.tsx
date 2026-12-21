"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCompositionInput } from "@/lib/hooks/use-composition-input";
import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function LibraryHeading({
  title, description, children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 md:py-7">
      <div className="max-w-2xl">
        <h1 className="text-[1.7rem] leading-tight md:text-4xl">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70 md:text-base">{description}</p>
      </div>
      {children}
    </div>
  );
}

export function LibrarySearch({
  id, placeholder, value, onChange,
}: {
  id: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const { locale } = useI18n();
  const field = useCompositionInput(value, onChange);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key !== "/" || event.isComposing || event.metaKey || event.altKey || event.ctrlKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && (
        target.isContentEditable || target.closest("input, textarea, [role=dialog], [role=listbox]")
      )) return;
      event.preventDefault();
      input.current?.focus();
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  return (
    <div className="relative min-w-0 flex-1 sm:max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} aria-hidden />
      <Input
        {...field}
        id={id}
        ref={input}
        type="text"
        aria-label={placeholder}
        aria-keyshortcuts="/"
        placeholder={placeholder}
        onKeyDown={(event) => {
          if (event.key === "Escape" && !event.nativeEvent.isComposing) onChange("");
        }}
        className="h-11 rounded-md pl-10 pr-10 text-base placeholder:text-sm sm:text-sm"
      />
      {field.value ? (
        <button
          type="button"
          aria-label={locale === "zh" ? "清空搜索" : "Clear search"}
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
          className="absolute inset-y-0 right-0 grid w-10 place-items-center text-muted hover:text-foreground focus-visible:outline-2"
        >
          <X size={16} aria-hidden />
        </button>
      ) : (
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-border px-1.5 text-xs text-muted sm:block" aria-hidden>/</kbd>
      )}
    </div>
  );
}

export function FilterRow<T extends string>({
  label, options, selected, onSelect,
}: {
  label: string;
  options: readonly { key: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Reveal a filter restored from a shared URL without scrolling the page.
    const parent = row.current;
    const active = parent?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!parent || !active || parent.scrollWidth <= parent.clientWidth) return;
    const left = active.offsetLeft;
    if (left < parent.scrollLeft || left + active.offsetWidth > parent.scrollLeft + parent.clientWidth) {
      parent.scrollLeft = left - (parent.clientWidth - active.offsetWidth) / 2;
    }
  }, [selected]);

  return (
    <div
      ref={row}
      role="group"
      aria-label={label}
      className="relative flex min-w-0 items-center gap-1.5 overflow-x-auto py-1 xl:flex-wrap"
    >
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          aria-pressed={selected === option.key}
          onClick={() => onSelect(option.key)}
          className={cn(
            "min-h-10 shrink-0 whitespace-nowrap rounded-md px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 sm:min-h-9",
            selected === option.key
              ? "bg-foreground text-background focus-visible:outline-background"
              : "text-foreground/75 hover:bg-foreground/5 hover:text-foreground"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
