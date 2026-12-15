import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PromptClusterLinks } from "@/components/seo/prompt-cluster-links";
import { getTopicBySlug } from "@/lib/prompts";
import { getAllStylesMeta } from "@/lib/styles/meta";
import { CURATED_STYLE_COUNT } from "@/lib/product/catalog-facts";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { darkModeTemplates } from "@/lib/seo/prompt-template-previews";
import { darkMode } from "@/lib/styles/dark-mode";
import { DarkModeFlagshipContent } from "./_content";
import { getRequestLocaleContext } from "@/lib/i18n/request";
import { generatePromptPageSchemas } from "@/lib/seo/prompt-schema";
import type { Locale } from "@/lib/i18n/translations";

const TOPIC_SLUG = "dark-mode";

export async function DarkModeUiPromptsContent({
  locale: providedLocale,
}: { locale?: Locale } = {}) {
  const topic = getTopicBySlug(TOPIC_SLUG);
  if (!topic) notFound();
  const locale = providedLocale ?? (await getRequestLocaleContext()).locale;

  const allStyles = getAllStylesMeta();
  const relatedStyles = topic.relatedStyleSlugs
    .map((slug) => allStyles.find((style) => style.slug === slug))
    .filter((style): style is NonNullable<typeof style> => Boolean(style));

  const { prompts: promptSchema, faq: faqSchema, breadcrumb: breadcrumbSchema } =
    generatePromptPageSchemas(topic, locale, "/dark-mode-ui-prompts");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main lang={locale === "zh" ? "zh-CN" : "en"} className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(promptSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
        />
        <DarkModeFlagshipContent
          ssrLocale={locale}
          topic={topic}
          relatedStyles={relatedStyles}
          curatedStyleCount={CURATED_STYLE_COUNT}
          doList={locale === "zh" ? darkMode.doList : (darkMode.doListEn ?? darkMode.doList)}
          dontList={locale === "zh" ? darkMode.dontList : (darkMode.dontListEn ?? darkMode.dontList)}
          templates={darkModeTemplates}
        />
        <PromptClusterLinks current="/dark-mode-ui-prompts" locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
