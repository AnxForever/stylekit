import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HomeContent } from "@/components/home/home-content";
import { FriendPromoBanner } from "@/components/home/friend-promo-banner";
import { getAllStylesMeta } from "@/lib/styles/meta";
import { buildHomeDiscovery } from "@/lib/home/discovery";
import { getAllAnimationsMeta } from "@/lib/animations/meta";
import { templateCatalog } from "@/lib/templates/catalog";
import { CURATED_STYLE_COUNT, LAYOUT_PATTERN_COUNT, VISUAL_STYLE_COUNT } from "@/lib/product/catalog-facts";
import { HOME_SOCIAL_IMAGE } from "@/lib/seo/site-metadata";
import { getPublishedThankYouContent } from "@/lib/support/acknowledgments";

export const metadata: Metadata = {
  // Use `absolute` so the root "%s | StyleKit" template does not append a second
  // "StyleKit" (the brand is already in the title). Kept under ~60 chars so it
  // renders in full in the SERP with the highest-value keywords front-loaded.
  title: {
    absolute: "StyleKit — UI Design Prompts, Styles, Motion & Layouts",
  },
  description:
    `Preview ${VISUAL_STYLE_COUNT} web design styles, try animations and compare ${LAYOUT_PATTERN_COUNT} layouts. Copy Tailwind code or UI prompts, or connect StyleKit to your AI assistant via MCP.`,
  keywords: [
    "UI design prompts",
    "web design prompts",
    "AI-friendly design system",
    "website style guides",
    "Tailwind UI prompts",
  ],
  openGraph: {
    images: [
      {
        url: HOME_SOCIAL_IMAGE.path,
        width: HOME_SOCIAL_IMAGE.width,
        height: HOME_SOCIAL_IMAGE.height,
        alt: HOME_SOCIAL_IMAGE.alt,
        type: "image/png",
      },
    ],
  },
};

export default async function Home() {
  const discovery = buildHomeDiscovery(getAllStylesMeta());
  const thankYouContent = await getPublishedThankYouContent();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <FriendPromoBanner placement="home" />
        <HomeContent
          discovery={discovery}
          stats={{
            styles: CURATED_STYLE_COUNT,
            animations: getAllAnimationsMeta().length,
            templates: templateCatalog.length,
          }}
          thankYouEntries={thankYouContent.entries}
          allowAutomaticThankYou={thankYouContent.source !== "fallback"}
        />
      </main>
      <Footer />
    </div>
  );
}
