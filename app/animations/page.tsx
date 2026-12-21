import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnimationsContent } from "@/components/animations/animations-content";
import { getAllAnimationsMeta } from "@/lib/animations/meta";
import { interactionGroups } from "@/lib/animations/interaction-atlas";
import { getRequestLocaleContext } from "@/lib/i18n/request";
import { applyRequestMetadata } from "@/lib/i18n/metadata";

export const dynamic = "force-static";

export const animationsMetadata: Metadata = {
  title: "CSS Animations & UI Interactions with Live Examples",
  description: "Try UI interactions, tune loading indicators and copy CSS or React examples for web projects.",
};

export async function generateMetadata(): Promise<Metadata> {
  const context = await getRequestLocaleContext();
  const localized = context.locale === "zh"
    ? {
        title: "CSS 动画效果与可复制代码",
        description: "体验交互图鉴、调节加载动效，复制 CSS 或 React 示例到项目中。",
      }
    : animationsMetadata;

  return applyRequestMetadata(localized, context);
}

export default function AnimationsPage() {
  const allAnimations = getAllAnimationsMeta();
  const interactionCount = interactionGroups.reduce((count, group) => count + group.items.length, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Suspense>
          <AnimationsContent allAnimations={allAnimations} interactionCount={interactionCount} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
