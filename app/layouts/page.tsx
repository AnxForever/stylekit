import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LayoutCatalog } from "@/components/layouts/layout-catalog";
import { getAllStylesMeta } from "@/lib/styles/meta";
import { getRequestLocaleContext } from "@/lib/i18n/request";
import { applyRequestMetadata } from "@/lib/i18n/metadata";
import { getAlternateLocalePath, isLocale } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/translations";

export const dynamic = "force-static";

const layouts = getAllStylesMeta().filter((item) => item.styleType === "layout");

/**
 * Title and description per locale. Localized routes pair this with
 * `localizeMetadata(..., "/layouts")`; the request header path is not available
 * during static generation, which made every layout route canonicalize to /en.
 */
export function getLayoutsMetadata(locale: Locale): Metadata {
  return locale === "zh"
    ? {
        title: `网页布局模式：${layouts.length} 种页面结构`,
        description: "按内容组织方式比较网页布局：侧栏、便当网格、杂志网格、瀑布流、全屏滚动与横向画廊。",
      }
    : {
        title: `Web Layout Patterns: ${layouts.length} Page Structures`,
        description: "Compare page structure independently from visual style: sidebars, bento grids, editorial grids, masonry, full-page scroll, and more.",
      };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const { locale: routeLocale } = await params;
  const context = await getRequestLocaleContext();
  const locale = isLocale(routeLocale) ? routeLocale : context.locale;

  return applyRequestMetadata(getLayoutsMetadata(locale), context);
}

export default async function LayoutsPage({
  params,
}: {
  params: Promise<{ locale?: string }>;
}) {
  const { locale: routeLocale } = await params;
  const context = await getRequestLocaleContext();
  const locale = isLocale(routeLocale) ? routeLocale : context.locale;
  const zh = locale === "zh";
  const home = getAlternateLocalePath("/", locale);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-4">
        <Breadcrumb
          items={[
            { label: zh ? "首页" : "Home", href: home },
            { label: zh ? "布局" : "Layouts" },
          ]}
        />
      </div>

      <main className="flex-1">
        <LayoutCatalog layouts={layouts} />

        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-12">
            <h2 className="text-xl md:text-2xl">{zh ? "如何选择布局" : "How to choose a layout"}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/70">
              {zh
                ? "需要频繁切换任务的后台适合固定侧栏。图片尺寸不一的作品集可以试试瀑布流。选好结构后，再为它搭配字体和颜色。"
                : "Try a fixed sidebar when people switch between tasks. A masonry grid suits portfolios with mixed image sizes. Once the structure works, choose typography and color."}
            </p>
            <div className="mt-3 flex gap-5 text-sm underline underline-offset-4">
              <LocalizedLink href="/styles">{zh ? "选择视觉风格" : "Choose a visual style"}</LocalizedLink>
              <LocalizedLink href="/templates">{zh ? "浏览完整模板" : "Browse templates"}</LocalizedLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
