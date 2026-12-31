import type { Metadata } from "next";
import { withBrandPreviews } from "@/lib/seo/social-metadata";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SupportContent } from "@/components/support/support-content";
import { Heart } from "lucide-react";
import { getPublishedThankYouEntries } from "@/lib/support/acknowledgments";
import { FriendPromoBanner } from "@/components/home/friend-promo-banner";

export const metadata: Metadata = withBrandPreviews({
  title: "Contact & Support",
  description:
    "Where to ask questions, report bugs, and support ongoing StyleKit maintenance.",
  openGraph: {
    title: "Contact & Support | StyleKit",
    description:
      "Where to ask questions, report bugs, and support ongoing StyleKit maintenance.",
  },
});

export default async function ContactPage({ params }: { params: Promise<{ locale?: string }> }) {
  const { locale } = await params;
  const zh = locale === "zh";
  const thankYouEntries = await getPublishedThankYouEntries();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 md:px-12">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border/80 py-4">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                <Heart className="h-3 w-3" />
                {zh ? "支持" : "Support"}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                {zh ? "SK / 联系方式" : "SK / Correspondence"}
              </p>
            </div>
            <div className="py-12 md:py-16">
              <h1 className="text-4xl leading-tight md:text-5xl">{zh ? "联系与支持" : "Contact & Support"}</h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
                {zh
                  ? "StyleKit 目前通过公开渠道提供支持。请根据你的需要选择下方入口，报告上线问题、反馈产品体验，或支持项目维护。"
                  : "StyleKit provides support through public channels. Choose a channel below to report a launch issue, share product feedback, or support ongoing maintenance."}
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-5xl px-6 md:px-12">
            <SupportContent thankYouEntries={thankYouEntries} />
          </div>
        </section>
        <FriendPromoBanner />
      </main>
      <Footer />
    </div>
  );
}
