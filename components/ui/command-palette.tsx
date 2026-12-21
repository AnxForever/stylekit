"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, FileText, LayoutTemplate, Palette, PlayCircle, Wrench, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { getCatalogSearchItems, groupSearchResults, type SearchResult } from "@/lib/search/catalog-items";
import { useI18n } from "@/lib/i18n/context";
import { trackEvent } from "@/lib/analytics/events";
import { localizeHref } from "@/lib/i18n/routing";
import { getToolSearchItems } from "@/lib/search/tool-pages";
import { useCompositionInput } from "@/lib/hooks/use-composition-input";

const icons = {
  tool: Wrench,
  page: FileText,
  style: Palette,
  animation: PlayCircle,
  layout: LayoutTemplate,
};

export function CommandPalette() {
  // Default to open since component is only mounted after Cmd+K activation
  const [open, setOpen] = React.useState(true);
  const [query, setQuery] = React.useState("");
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const router = useRouter();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const resultsRef = React.useRef<HTMLDivElement>(null);
  const resultsId = React.useId();
  const { t, locale } = useI18n();
  const searchInput = useCompositionInput(query, (nextQuery) => {
    setQuery(nextQuery);
    setSelectedIndex(0);
  });

  const toolItems = React.useMemo(() => getToolSearchItems(locale), [locale]);

  // Page items for search (i18n aware)
  const pageItems: SearchResult[] = React.useMemo(() => [
    { id: "styles", type: "page", title: t("search.page.styles"), description: t("search.page.stylesDesc"), href: "/styles", keywords: ["style", "styles", "风格", "风格库", "catalog"] },
    { id: "animations", type: "page", title: t("nav.animationLibrary"), description: t("animations.description"), href: "/animations", keywords: ["motion", "animation", "animations", "动效", "动效库", "动画", "动画库"] },
    { id: "layouts", type: "page", title: t("nav.layouts"), description: locale === "zh" ? "比较页面线框和内容结构" : "Compare wireframes and page structure", href: "/layouts", keywords: ["layout", "layouts", "wireframe", "布局", "布局库", "线框"] },
    { id: "component-patterns", type: "page", title: t("search.page.componentPatterns"), description: t("search.page.componentPatternsDesc"), href: "/component-patterns", keywords: ["components", "patterns", "breadcrumb", "accordion", "tabs", "pagination"] },
    { id: "mobile-design", type: "page", title: t("search.page.mobileDesign"), description: t("search.page.mobileDesignDesc"), href: "/mobile", keywords: ["mobile", "responsive", "touch", "mobile ui", "移动端", "手机界面", "底部导航", "组件库", "chunui", "swiftui", "ios", "shipswift", "vant"] },
    { id: "templates", type: "page", title: t("search.page.templates"), description: t("search.page.templatesDesc"), href: "/templates", keywords: ["templates", "pages", "模板"] },
  ], [t, locale]);

  const catalogItems = React.useMemo(() => getCatalogSearchItems(locale), [locale]);
  const groupedResults = React.useMemo(
    () => groupSearchResults([...toolItems, ...pageItems, ...catalogItems], query),
    [toolItems, pageItems, catalogItems, query]
  );
  const groupLabels = {
    tool: t("search.group.tools"),
    page: t("search.group.pages"),
    style: t("search.group.styles"),
    animation: t("nav.animations"),
    layout: t("nav.layouts"),
  };

  // Flatten for keyboard navigation
  const flatResults = React.useMemo(
    () => groupedResults.flatMap((g) => g.items),
    [groupedResults]
  );
  const activeIndex = Math.max(0, Math.min(selectedIndex, flatResults.length - 1));
  const activeResultId = flatResults.length ? `${resultsId}-${activeIndex}` : undefined;

  React.useEffect(() => {
    if (open && activeResultId) {
      resultsRef.current?.querySelector('[aria-selected="true"]')
        ?.scrollIntoView?.({ block: "nearest" });
    }
  }, [open, activeResultId, query]);

  // Global keyboard shortcut
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        // Reset transient state alongside re-opening so the
        // previous query / selection don't bleed into the new session.
        setQuery("");
        setSelectedIndex(0);
        setOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click-outside to close is handled by Radix Dialog (the Overlay
  // triggers onOpenChange(false) on outside pointerdown). No custom
  // global listener needed — and any added one would need cleanup.

  function openResult(item: SearchResult) {
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      trackEvent("search", {
        query_present: true,
        query_length: trimmedQuery.length,
        results_count: flatResults.length,
      });
    }
    router.push(localizeHref(item.href, locale));
    setOpen(false);
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex(Math.min(activeIndex + 1, Math.max(0, flatResults.length - 1)));
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex(Math.max(activeIndex - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (flatResults[activeIndex]) openResult(flatResults[activeIndex]);
        break;
      case "Escape":
        setOpen(false);
        break;
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed top-[10dvh] sm:top-[20dvh] left-0 right-0 mx-auto z-50 w-[calc(100%-1rem)] max-w-lg bg-background shadow-surface-lg rounded-lg overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
          onKeyDown={handleKeyDown}
          onOpenAutoFocus={(e) => {
            // Take over focus management so we can target the search
            // input directly (Radix's default would focus the first
            // tabbable element, which is the close-X).
            e.preventDefault();
            inputRef.current?.focus();
          }}
        >
          <Dialog.Title className="sr-only">
            {locale === "zh" ? "搜索 StyleKit" : "Search StyleKit"}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            {t("search.description")}
          </Dialog.Description>

          {/* Search Input */}
          <div className="flex items-center border-b border-border px-4">
            <Search className="w-4 h-4 text-muted shrink-0" />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-label={t("search.placeholder")}
              aria-expanded={open}
              aria-controls={resultsId}
              aria-activedescendant={activeResultId}
              aria-autocomplete="list"
              placeholder={t("search.placeholder")}
              {...searchInput}
              className="min-w-0 flex-1 px-3 py-4 bg-transparent text-sm outline-none placeholder:text-muted"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 grid size-10 place-items-center hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded"
              aria-label={locale === "zh" ? "关闭搜索" : "Close search"}
            >
              <X className="w-4 h-4 text-muted" aria-hidden="true" />
            </button>
          </div>

          {/* Results */}
          <div
            ref={resultsRef}
            id={resultsId}
            role="listbox"
            aria-label={t("search.results")}
            className="max-h-[min(400px,55dvh)] overflow-y-auto p-2"
          >
            {groupedResults.length === 0 ? (
              <div role="status" className="py-8 text-center text-muted text-sm">
                {t("common.noResults")}
              </div>
            ) : (
              groupedResults.map((group) => (
                <div key={group.type} role="group" aria-labelledby={`${resultsId}-${group.type}`} className="mb-4 last:mb-0">
                  <div id={`${resultsId}-${group.type}`} className="px-2 py-1.5 text-xs font-medium text-muted uppercase tracking-wider">
                    {groupLabels[group.type]}
                  </div>
                  {group.items.map((item) => {
                    const globalIndex = flatResults.indexOf(item);
                    const isSelected = globalIndex === activeIndex;
                    const Icon = icons[item.type];
                    return (
                      <button
                        key={item.id}
                        id={`${resultsId}-${globalIndex}`}
                        type="button"
                        role="option"
                        tabIndex={-1}
                        aria-selected={isSelected}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => openResult(item)}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-left transition-colors ${
                          isSelected
                            ? "bg-foreground text-background"
                            : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        <span className={isSelected ? "text-background" : "text-muted"}>
                          <Icon size={16} aria-hidden />
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">
                            {item.title}
                          </div>
                          {item.description && (
                            <div className={`text-xs truncate ${isSelected ? "text-background/80" : "text-foreground/70"}`}>
                              {item.description}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="hidden border-t border-border px-4 py-2 text-xs text-foreground/70 sm:block">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px]">Up/Down</kbd>
                <span>{t("search.navigate")}</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px]">Enter</kbd>
                <span>{t("search.open")}</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px]">esc</kbd>
                <span>{t("search.close")}</span>
              </span>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
