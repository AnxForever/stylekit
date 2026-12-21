import type { Metadata } from "next";
import type { RequestLocaleContext } from "@/lib/i18n/request";
import { LAYOUT_PATTERN_COUNT, VISUAL_STYLE_COUNT } from "@/lib/product/catalog-facts";
import { BRAND_ASSETS, BRAND_SOCIAL_CREATOR } from "@/lib/brand/assets";

export const HOME_SOCIAL_IMAGE = {
  path: BRAND_ASSETS.socialPreview,
  width: 1200,
  height: 630,
  alt: "StyleKit — visual styles, design tokens, components, and AI prompts",
} as const;

export function buildSiteMetadata(context: RequestLocaleContext): Metadata {
  const description = `StyleKit is an open-source reference library for AI-generated web interfaces. Browse ${VISUAL_STYLE_COUNT + LAYOUT_PATTERN_COUNT} curated styles and layouts, including ${VISUAL_STYLE_COUNT} visual styles and ${LAYOUT_PATTERN_COUNT} layouts, try animations, then export design tokens, component recipes, and AI prompts.`;
  const socialDescription = `An open-source design reference library for AI-generated web interfaces with styles, motion, layouts, design tokens, and AI prompts.`;
  return {
    metadataBase: new URL(context.baseUrl),
    title: {
      default: "StyleKit - UI Design Prompts, Styles, Motion & Layouts",
      template: "%s | StyleKit",
    },
    description,
    keywords: [
      "UI design prompts",
      "web design prompts",
      "website design prompts",
      "AI UI prompt library",
      "design system",
      "UI components",
      "Tailwind CSS",
      "Neo-Brutalist",
      "Glassmorphism",
      "Neumorphism",
      "AI coding",
      "AI coding assistants",
      "design tokens",
      "React components",
      "shadcn/ui",
      "web design",
    ],
    authors: [{ name: "StyleKit Team", url: context.baseUrl }],
    creator: "StyleKit",
    publisher: "StyleKit",
    formatDetection: {
      email: false,
      telephone: false,
    },
    alternates: {
      types: {
        "application/rss+xml": [
          { url: "/feed.xml", title: "StyleKit Blog" },
          { url: "/feed/styles.xml", title: "StyleKit - New Styles" },
        ],
      },
    },
    openGraph: {
      type: "website",
      locale: context.openGraphLocale,
      alternateLocale: context.locale === "zh" ? ["en_US"] : ["zh_CN"],
      siteName: "StyleKit",
      title: "StyleKit - UI Design Prompts, Visual Styles & AI-Friendly Design System",
      description: socialDescription,
      images: [
        {
          url: `${context.baseUrl}${HOME_SOCIAL_IMAGE.path}`,
          width: HOME_SOCIAL_IMAGE.width,
          height: HOME_SOCIAL_IMAGE.height,
          alt: HOME_SOCIAL_IMAGE.alt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "StyleKit - UI Design Prompts, Visual Styles & AI-Friendly Design System",
      description: socialDescription,
      creator: BRAND_SOCIAL_CREATOR,
      images: [
        {
          url: `${context.baseUrl}${HOME_SOCIAL_IMAGE.path}`,
          alt: HOME_SOCIAL_IMAGE.alt,
          width: HOME_SOCIAL_IMAGE.width,
          height: HOME_SOCIAL_IMAGE.height,
        },
      ],
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || "2f16e5aff2dd3b60",
      other: {
        "msvalidate.01": process.env.BING_SITE_VERIFICATION || "",
        "baidu-site-verification": process.env.BAIDU_SITE_VERIFICATION || "",
      },
    },
    category: "technology",
  };
}
