import type { Metadata } from "next";
import Page, { metadata } from "@/app/animations/interactions/page";
import { isLocale } from "@/lib/i18n/routing";
import { localizeMetadata } from "@/lib/i18n/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return metadata;
  return localizeMetadata(locale === "zh" ? {
    title: "UI 交互图鉴：24 种动效演示与 AI 实现提示词",
    description: "动手体验 24 种界面交互，找到准确的中英文名称，复制包含触发条件、动效和降级方案的实现提示词。",
  } : metadata, locale, "/animations/interactions");
}

export default Page;
