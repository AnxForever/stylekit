import type { Metadata } from "next";
import Page, { metadata as baseMetadata } from "@/app/developers/page";
import { isLocale } from "@/lib/i18n/routing";
import { localizeMetadata } from "@/lib/i18n/metadata";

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
        title: "接入 StyleKit MCP、CLI 与 Agent Skill",
        description: "把 StyleKit 接入 AI 客户端，在对话里使用网页布局、动画、交互动效和视觉风格。",
        keywords: ["shadcn 主题", "StyleKit 开发者", "React 设计系统", "Tailwind 主题", "设计 tokens"],
      }
    : baseMetadata;
  return localizeMetadata(localized, locale, "/developers");
}

export default Page;
