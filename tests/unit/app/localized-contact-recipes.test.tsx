import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import ContactPage, { generateMetadata } from "@/app/[locale]/contact/page";
import RecipesPage from "@/app/[locale]/recipes/page";
import { generateMetadata as advisorMetadata } from "@/app/[locale]/style-advisor/page";

vi.mock("@/components/layout/header", () => ({ Header: () => null }));
vi.mock("@/components/layout/footer", () => ({ Footer: () => null }));
vi.mock("@/components/home/friend-promo-banner", () => ({ FriendPromoBanner: () => null }));
vi.mock("@/components/support/support-content", () => ({ SupportContent: () => null }));
vi.mock("@/components/recipes/recipe-showcase", () => ({ RecipeShowcase: () => null }));
vi.mock("@/lib/support/acknowledgments", () => ({ getPublishedThankYouEntries: async () => [] }));

describe("localized page introductions", () => {
  it.each(["zh", "en"])("uses the %s route when rendering static page content", async (locale) => {
    const params = Promise.resolve({ locale });
    const zh = locale === "zh";
    const advisor = await advisorMetadata({ params });
    expect(advisor.title).toBe(zh ? "AI 风格顾问" : "AI Style Advisor");
    expect(advisor.alternates?.canonical).toContain(`/${locale}/style-advisor`);
    const contact = renderToStaticMarkup(await ContactPage({ params }));
    const metadata = await generateMetadata({ params });
    expect(metadata.title).toBe(zh ? "联系与支持" : "Contact & Support");
    expect(metadata.alternates?.canonical).toContain(`/${locale}/contact`);
    expect(contact).toContain(zh ? "联系与支持" : "Contact &amp; Support");
    expect(contact).toContain(zh ? "通过公开渠道" : "public channels");

    const recipes = renderToStaticMarkup(await RecipesPage({ params }));
    expect(recipes).toContain(zh ? "设计配方" : "Design Recipes");
    expect(recipes).toContain(zh ? "视觉风格、布局和动效组合" : "Curated combinations");
    expect(recipes).toContain(`href="/${locale}"`);
  });
});
