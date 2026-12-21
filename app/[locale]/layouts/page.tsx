import type { Metadata } from "next";
import LayoutsPage, { generateMetadata as baseGenerateMetadata, getLayoutsMetadata } from "@/app/layouts/page";
import { localizeMetadata } from "@/lib/i18n/metadata";
import { isLocale } from "@/lib/i18n/routing";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  // Prerendered per locale: headers() carries no visible path here, so the
  // canonical must come from the route param instead of the request context.
  if (!isLocale(locale)) return baseGenerateMetadata({ params: Promise.resolve({ locale }) });

  return localizeMetadata(getLayoutsMetadata(locale), locale, "/layouts");
}

export default LayoutsPage;
