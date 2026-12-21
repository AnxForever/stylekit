import type { Metadata } from "next";
import HomePage, { metadata as baseMetadata } from "@/components/home/home-page";
import { isLocale } from "@/lib/i18n/routing";
import { localizeMetadata } from "@/lib/i18n/metadata";
import { LAYOUT_PATTERN_COUNT, VISUAL_STYLE_COUNT } from "@/lib/product/catalog-facts";

export const dynamic = "force-static";
export const revalidate = 3600;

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
        title: {
          absolute: "StyleKit — AI 前端设计风格、动效、布局与 UI 提示词",
        },
        description:
          `预览 ${VISUAL_STYLE_COUNT} 种网页与 UI 设计风格，试用动效，对比 ${LAYOUT_PATTERN_COUNT} 种页面布局。按场景搭配设计，复制组件代码和 AI 提示词，或通过 MCP 接入开发工具。`,
        keywords: [
          "StyleKit",
          "AI 前端设计",
          "UI 提示词工具",
          "网页设计风格库",
          "Cursor 前端设计",
          "Claude Code UI",
        ],
      }
    : baseMetadata;

  return localizeMetadata(localized, locale, "/");
}

export default HomePage;
