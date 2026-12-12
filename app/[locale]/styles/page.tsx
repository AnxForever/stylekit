import type { Metadata } from "next";
import StylesPage, { metadata as baseMetadata } from "@/app/styles/page";
import { isLocale } from "@/lib/i18n/routing";
import { localizeMetadata } from "@/lib/i18n/metadata";
import { CURATED_STYLE_COUNT } from "@/lib/product/catalog-facts";

// Prerender the localized catalog per locale instead of SSR per request. The
// page body is a client component that resolves its locale from the pathname.
export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return baseMetadata;

  const localized = locale === "zh"
    ? {
        ...baseMetadata,
        title: `${CURATED_STYLE_COUNT} 种网页与 UI 设计风格`,
        description:
          `按产品场景浏览 ${CURATED_STYLE_COUNT} 种网页与 UI 设计风格。对比瑞士风格、玻璃拟态等实际界面，查看配色、字体和组件代码，复制 AI 提示词或下载 design.md。`,
        keywords: [
          "前端风格",
          "网页设计风格",
          "UI 风格",
          "设计风格大全",
          "AI 前端设计",
          "网站风格参考",
        ],
        openGraph: {
          ...(baseMetadata.openGraph ?? {}),
          title: `${CURATED_STYLE_COUNT} 种网页与 UI 设计风格 | StyleKit`,
          description:
            `浏览 ${CURATED_STYLE_COUNT} 种网页设计风格与 UI 风格，以及可供 AI 编码工具使用的设计约束和前端提示词。`,
        },
      }
    : baseMetadata;

  return localizeMetadata(localized, locale, "/styles");
}

export default StylesPage;
