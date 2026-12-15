import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PromptClusterLinks } from "@/components/seo/prompt-cluster-links";
import { PromptTemplatePreviewSection } from "@/components/seo/prompt-template-preview-section";
import { getTopicBySlug } from "@/lib/prompts";
import { getAllStylesMeta } from "@/lib/styles/meta";
import { CURATED_STYLE_COUNT } from "@/lib/product/catalog-facts";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { dashboardTemplates } from "@/lib/seo/prompt-template-previews";
import { PromptTopicContent } from "@/app/prompts/[topic]/_content";
import { getRequestLocaleContext } from "@/lib/i18n/request";
import { generatePromptPageSchemas } from "@/lib/seo/prompt-schema";
import { DashboardPromptGuide } from "./_dashboard-guide";
import type { Locale } from "@/lib/i18n/translations";

const TOPIC_SLUG = "dashboard-design";

export async function DashboardPromptsContent({
  locale: providedLocale,
}: { locale?: Locale } = {}) {
  const topic = getTopicBySlug(TOPIC_SLUG);
  if (!topic) notFound();
  const locale = providedLocale ?? (await getRequestLocaleContext()).locale;

  const allStyles = getAllStylesMeta();
  const relatedStyles = topic.relatedStyleSlugs
    .map((slug) => allStyles.find((style) => style.slug === slug))
    .filter(Boolean);

  const { prompts: promptSchema, faq: faqSchema, breadcrumb: breadcrumbSchema } =
    generatePromptPageSchemas(topic, locale, "/dashboard-prompts");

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
        <PromptTopicContent
          locale={locale}
          topic={topic}
          relatedStyles={relatedStyles}
          curatedStyleCount={CURATED_STYLE_COUNT}
          topicIndexHref="/ui-prompts"
          lead={
            <DashboardPromptGuide
              locale={locale}
              promptCount={topic.prompts.length}
            />
          }
        >
          <PromptTemplatePreviewSection
            title="Example previews and starter templates"
            description="Use these examples to anchor your dashboard prompt in real KPI cards, charts, tables, and filter layouts instead of vague dashboard language."
            templates={dashboardTemplates}
          />
        </PromptTopicContent>
        <PromptClusterLinks current="/dashboard-prompts" locale={locale} />
      </main>
      <Footer />
    </div>
  );
}
