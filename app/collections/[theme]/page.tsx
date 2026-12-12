import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withBrandPreviews } from "@/lib/seo/social-metadata";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CollectionContent } from "@/components/collections/collection-content";
import {
  getAllCollections,
  getCollectionBySlug,
  getCollectionStyles,
} from "@/lib/styles/collections";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { generateBreadcrumbJsonLd } from "@/lib/seo/json-ld";
import { getSiteBaseUrl } from "@/lib/site-url";
import { getAlternateLocalePath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/translations";

const BASE_URL = getSiteBaseUrl();

export function generateStaticParams() {
  return getAllCollections().map((collection) => ({ theme: collection.slug }));
}

export const revalidate = 86400;
export const dynamicParams = false;

export async function generateMetadata({
  params,
  locale = "en",
}: {
  params: Promise<{ theme: string }>;
  locale?: Locale;
}): Promise<Metadata> {
  const { theme } = await params;
  const collection = getCollectionBySlug(theme);
  if (!collection) return { title: "Collection Not Found" };

  const title = locale === "zh" ? collection.titleZh : collection.titleEn;
  const description =
    locale === "zh" ? collection.metaDescriptionZh : collection.metaDescriptionEn;

  return withBrandPreviews({
    title,
    description,
    openGraph: {
      title: `${title} — StyleKit`,
      description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — StyleKit`,
      description,
    },
  });
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ theme: string; locale?: Locale }>;
}) {
  const { theme, locale = "en" } = await params;
  const collection = getCollectionBySlug(theme);
  if (!collection) notFound();

  const isZh = locale === "zh";
  const title = isZh ? collection.titleZh : collection.titleEn;
  const url = BASE_URL + getAlternateLocalePath(`/collections/${theme}`, locale);
  const styles = getCollectionStyles(collection);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: isZh ? "首页" : "Home", url: BASE_URL + getAlternateLocalePath("/", locale) },
    { name: isZh ? "风格合集" : "Collections", url: BASE_URL + getAlternateLocalePath("/collections", locale) },
    { name: title, url },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description: isZh ? collection.metaDescriptionZh : collection.metaDescriptionEn,
    inLanguage: isZh ? "zh-CN" : "en",
    url,
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website`, name: "StyleKit", url: BASE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: styles.length,
      itemListElement: styles.map((style, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: isZh ? style.name : style.nameEn,
        url: BASE_URL + getAlternateLocalePath(`/styles/${style.slug}`, locale),
      })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <CollectionContent collection={collection} styles={styles} />
      </main>
      <Footer />
    </div>
  );
}
