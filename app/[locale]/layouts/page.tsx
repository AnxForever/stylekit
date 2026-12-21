import type { Metadata } from "next";
import LayoutsPage, { generateMetadata as baseGenerateMetadata } from "@/app/layouts/page";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return baseGenerateMetadata({ params: Promise.resolve({ locale }) });
}

export default LayoutsPage;
