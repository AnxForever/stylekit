import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import CollectionPage from "@/app/collections/[theme]/page";
import { generateMetadata } from "@/app/[locale]/collections/[theme]/page";

vi.mock("@/components/layout/header", () => ({ Header: () => null }));
vi.mock("@/components/layout/footer", () => ({ Footer: () => null }));
vi.mock("@/components/collections/collection-content", () => ({ CollectionContent: () => null }));

it.each(["en", "zh"] as const)("keeps %s collection breadcrumbs and members in the canonical language", async (locale) => {
  const params = Promise.resolve({ locale, theme: "anime-manga" });
  const metadata = await generateMetadata({ params });
  const html = renderToStaticMarkup(await CollectionPage({ params }));
  const schemas = Array.from(html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g), ([, value]) => JSON.parse(value));
  const collection = schemas.find((schema) => schema["@type"] === "CollectionPage");
  const crumbs = schemas.find((schema) => schema["@type"] === "BreadcrumbList");
  expect(collection.name).toBe(metadata.title);
  expect(collection.url).toBe(metadata.alternates?.canonical);
  expect(crumbs.itemListElement.map(({ item }: { item: string }) => new URL(item).pathname)).toEqual([
    `/${locale}`, `/${locale}/collections`, `/${locale}/collections/anime-manga`,
  ]);
  const paths = collection.mainEntity.itemListElement.map(({ url }: { url: string }) => new URL(url).pathname);
  expect(paths).toContain(`/${locale}/styles/pixel-anime`);
  for (const path of paths) expect(path.startsWith(`/${locale}/styles/`)).toBe(true);
});
