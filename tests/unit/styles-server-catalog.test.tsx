import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { ComponentProps, ReactNode } from "react";
import type { StyleMeta } from "@/lib/styles/meta";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/en/styles",
}));
vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ locale: "en", t: (key: string) => key }),
}));
vi.mock("@/lib/favorites/context", () => ({ useFavorites: () => ({ favorites: [] }) }));
vi.mock("@/lib/swr", () => ({ useStyleStats: () => ({ data: undefined, isLoading: false }) }));
vi.mock("@/components/home/style-card", () => ({
  StyleCard: ({ style }: { style: StyleMeta }) => (
    <article data-style-slug={style.slug}>{style.nameEn}</article>
  ),
}));
vi.mock("@/components/i18n/localized-link", () => ({
  LocalizedLink: ({ href, children, ...props }: ComponentProps<"a"> & { href: string; children: ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));
vi.mock("@/components/ui/select", () => ({
  Select: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectContent: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectItem: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectTrigger: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectValue: () => null,
}));

import { StylesContent } from "@/components/styles/styles-content";
import { getAllStylesMeta } from "@/lib/styles/meta";

describe("server-rendered style catalog", () => {
  it("puts the first catalog page in the initial HTML without URL hooks", () => {
    const html = renderToStaticMarkup(<StylesContent allStyles={getAllStylesMeta()} />);
    expect(html.match(/data-style-slug=/g)).toHaveLength(24);
    expect(html).toContain("Quantized Line Field");
    expect(html).toContain('href="/styles/');
  });
});
