import type { Metadata } from "next";
import HomePage, { metadata as baseMetadata } from "@/components/home/home-page";
import { isLocale } from "@/lib/i18n/routing";
import { localizeMetadata } from "@/lib/i18n/metadata";
import { CURATED_STYLE_COUNT } from "@/lib/product/catalog-facts";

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
          absolute: "StyleKit — AI 前端设计风格与 UI 提示词工具",
        },
        description:
          `StyleKit 是开源的前端设计风格库。预览 ${CURATED_STYLE_COUNT} 种网页与 UI 风格，复制配色、组件代码和 AI 提示词，或通过 MCP 在对话中组合布局、动画与交互。`,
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
