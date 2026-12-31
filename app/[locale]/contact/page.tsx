import type { Metadata } from "next";
import Page, { metadata as baseMetadata } from "@/app/contact/page";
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
  if (locale === "en") return localizeMetadata(baseMetadata, locale, "/contact");
  const title = "联系与支持";
  const description = "了解如何向 StyleKit 团队提问、报告问题和支持项目维护。";
  return localizeMetadata({
    title,
    description,
    openGraph: { title: `${title} | StyleKit`, description },
  }, locale, "/contact");
}

export default Page;
