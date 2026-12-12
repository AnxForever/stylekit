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
        title: "MCP 接入指南：在 AI 助手中调用网页设计风格",
        description: "通过一个 MCP 地址连接 StyleKit，在对话中组合风格、布局、动画与交互，无需单独安装或申请密钥。",
        keywords: ["StyleKit MCP", "AI 助手", "网页设计", "布局", "交互动效"],
      }
    : baseMetadata;
  return localizeMetadata(localized, locale, "/developers");
}

export default Page;
