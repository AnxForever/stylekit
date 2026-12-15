import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import ColorsPage, { generateMetadata } from "@/app/[locale]/colors/page";
import { getSiteBaseUrl } from "@/lib/site-url";
import { getAllStyleColors } from "@/lib/styles/colors";

vi.mock("@/components/layout/header", () => ({ Header: () => null }));
vi.mock("@/components/layout/footer", () => ({ Footer: () => null }));
vi.mock("@/components/colors/colors-explorer", () => ({ ColorsExplorer: () => null }));

describe("color catalog structured data", () => {
  it.each(["en", "zh"] as const)("matches the %s canonical and localized palette links", async (locale) => {
    const params = Promise.resolve({ locale });
    const metadata = await generateMetadata({ params });
    const html = renderToStaticMarkup(await ColorsPage({ params }));
    const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
    if (!match) throw new Error("Color catalog schema missing");
    const schema = JSON.parse(match[1]);
    const baseUrl = `${getSiteBaseUrl()}/${locale}`;
    const entries = getAllStyleColors();

    expect(schema.url).toBe(metadata.alternates?.canonical);
    expect(schema).toMatchObject({
      "@type": "CollectionPage",
      url: `${baseUrl}/colors`,
      inLanguage: locale === "zh" ? "zh-CN" : "en",
      name: locale === "zh" ? "设计风格配色与色值" : "Design Style Color Palettes",
    });
    expect(schema.mainEntity.numberOfItems).toBe(entries.length);
    expect(schema.mainEntity.itemListElement).toMatchObject(
      entries.slice(0, 50).map((entry) => ({
        name: locale === "zh" ? `${entry.name}色板` : `${entry.nameEn} palette`,
        url: `${baseUrl}/styles/${entry.slug}`,
      }))
    );
  });
});
