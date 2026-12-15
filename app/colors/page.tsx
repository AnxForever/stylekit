import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ColorsExplorer } from "@/components/colors/colors-explorer";
import { getAllStyleColors, getUniqueSwatchCount } from "@/lib/styles/colors";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { getSiteBaseUrl } from "@/lib/site-url";
import { DEFAULT_LOCALE, getAlternateLocalePath, getLocaleHtmlLang, isLocale } from "@/lib/i18n/routing";
import { CURATED_STYLE_COUNT } from "@/lib/product/catalog-facts";

const BASE_URL = getSiteBaseUrl();

export const metadata: Metadata = {
  title: `Color Palettes & Hex Codes for ${CURATED_STYLE_COUNT} Design Styles`,
  description:
    `Search and copy hex codes from ${CURATED_STYLE_COUNT} curated design styles — Glassmorphism, Bauhaus, Cyberpunk, and more. Every color is tagged with its style for Tailwind, CSS, and AI prompts.`,
  keywords: [
    "color palette",
    "hex codes",
    "design style colors",
    "UI color scheme",
    "Tailwind colors",
    "web design palette",
    "brand colors",
  ],
};

export const revalidate = 86400;

export default async function ColorsPage({ params }: { params: Promise<{ locale?: string }> }) {
  const { locale } = await params;
  const language = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const isZh = language === "zh";
  const canonical = `${BASE_URL}${getAlternateLocalePath("/colors", language)}`;
  const entries = getAllStyleColors();
  const swatchCount = getUniqueSwatchCount();

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonical}#collection-page`,
    name: isZh ? "设计风格配色与色值" : "Design Style Color Palettes",
    description: isZh
      ? `浏览 ${entries.length} 种设计风格的配色，搜索并复制 ${swatchCount} 个精选 Hex 色值。`
      : `Color palettes and hex codes from ${entries.length} design styles, ${swatchCount}+ curated swatches.`,
    url: canonical,
    inLanguage: getLocaleHtmlLang(language),
    isPartOf: {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: "StyleKit",
      url: BASE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: entries.length,
      itemListElement: entries.slice(0, 50).map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: isZh ? `${entry.name}色板` : `${entry.nameEn} palette`,
        url: `${BASE_URL}${getAlternateLocalePath(`/styles/${entry.slug}`, language)}`,
      })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <ColorsExplorer entries={entries} swatchCount={swatchCount} />
      </main>
      <Footer />
    </div>
  );
}
