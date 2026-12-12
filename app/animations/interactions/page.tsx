import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { InteractionAtlas, SelectedInteraction } from "@/components/animations/interaction-atlas";
import { interactionGroups } from "@/lib/animations/interaction-atlas";

export const metadata: Metadata = {
  title: "Interaction Atlas: 24 UI Demos and Implementation Prompts",
  description: "Try 24 interaction patterns, from a magnifying dock to keyboard-accessible sorting. Copy a focused implementation prompt for your agent.",
};

export default function InteractionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="min-w-0 flex-1">
        <Suspense fallback={<InteractionAtlas groups={interactionGroups} current={null} />}>
          <SelectedInteraction groups={interactionGroups} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
