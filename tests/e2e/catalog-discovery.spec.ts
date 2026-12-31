import { expect, test, type Page } from "@playwright/test";

async function expectNoPageOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
}

test("home keeps the published heading, glow, quick links and navigation", async ({ page, isMobile }) => {
  await page.goto("/zh");
  const hero = page.locator("#home-hero");
  await expect(hero.locator("h1")).toHaveText(/让 AI 生成的\s*网站更加\s*好看/);
  await expect(hero.locator('[class~="bg-accent/10"][class~="blur-3xl"]')).toBeVisible();
  await expect(hero.getByRole("link", { name: "风格库", exact: true })).toHaveAttribute("href", "/zh/styles");
  await expect(hero.getByRole("button", { name: "支持维护" })).toBeVisible();
  if (isMobile) {
    const tabs = page.getByRole("navigation", { name: "移动导航" });
    await expect(tabs.getByRole("link")).toHaveText(["首页", "风格", "模板"]);
    await expect(tabs.getByRole("button", { name: "搜索" })).toBeVisible();
  } else {
    const quick = hero.getByRole("navigation", { name: "快速跳转" });
    await expect(quick.getByRole("link")).toHaveText(["风格目录", "热门风格"]);
    await expect(page.locator("header nav").getByRole("link", { name: "风格库" })).toBeVisible();
  }
  await expectNoPageOverflow(page);
});

test("the hero carousel uses the published lift-and-fade slide transition", async ({ page }) => {
  await page.goto("/zh");
  const carousel = page.getByRole("region", { name: "精选风格轮播" });
  const next = carousel.getByRole("button", { name: "下一个精选风格" });
  await expect(carousel.getByRole("group", { name: "精选风格分页" }).getByRole("button")).toHaveCount(8);
  await carousel.hover();
  const activeSlide = carousel.locator('button[aria-pressed="true"]');
  const activeLabel = await activeSlide.getAttribute("aria-label");
  await next.click();
  await expect.poll(() => activeSlide.getAttribute("aria-label")).not.toBe(activeLabel);
  await expect(carousel.locator('a > div').first()).toHaveCSS("animation-name", "home-reveal-up-subtle");
  await expect(carousel.locator('a > div').first()).toHaveCSS("animation-duration", "0.32s");
  await expect(carousel.locator(".home-style-wipe-edge")).toHaveCount(0);
  await expectNoPageOverflow(page);
});

test("the homepage shows the original style catalog followed by valid rankings", async ({ page, isMobile }) => {
  await page.route("**/api/analytics?top=8", (route) => route.fulfill({
    json: { top: [{ slug: "missing", total: 99 }, { slug: "corporate-clean", total: 42 }] },
  }));
  await page.goto("/zh");
  const catalog = page.locator("#home-style-catalog");
  await catalog.scrollIntoViewIfNeeded();
  const cards = catalog.locator("[data-catalog-style-slug]:visible");
  await expect(cards).toHaveCount(isMobile ? 4 : 8);
  await expect(cards.first().locator('[data-preview-ready="true"]')).toBeVisible();
  await expect(cards.first().getByRole("link")).toHaveAttribute("href", "/zh/styles/neo-brutalist");
  await expect(cards.last().getByRole("link")).toHaveAttribute("href", isMobile ? "/zh/styles/bento-grid" : "/zh/styles/natural-organic");
  const ranking = page.locator("#home-trending");
  await ranking.scrollIntoViewIfNeeded();
  const headings = page.getByRole("heading", { level: 2, name: /^(风格目录|热门风格|按场景搭配)$/ });
  await expect(headings).toHaveText(["风格目录", "热门风格"]);
  const first = ranking.locator('[data-catalog-style-rank="1"]');
  await expect(first).toHaveAttribute("href", "/zh/styles/corporate-clean");
  await expect(first).toContainText("42");
  await expectNoPageOverflow(page);
});

test("the scenario strip links to the advertised number of matching visual styles", async ({ page }) => {
  await page.goto("/zh");
  const strip = page.getByRole("navigation", { name: "按场景浏览" });
  const dashboard = strip.locator('a[href="/zh/styles?scenario=dashboard"]');
  const count = (await dashboard.innerText()).match(/(\d+)\s*$/)?.[1];
  expect(Number(count)).toBeGreaterThan(0);
  await dashboard.click();
  await expect(page).toHaveURL(/\/zh\/styles\?scenario=dashboard/);
  await expect(page.locator('main p[aria-live="polite"]')).toContainText(count + " 个结果");
  await expect(page.locator("#styles-catalog-grid [data-catalog-style-slug]")).toHaveCount(Number(count));
  await expectNoPageOverflow(page);
});

test("layout filtering remains in the styles catalog across a reload", async ({ page, isMobile }) => {
  await page.goto("/zh/styles");
  const main = page.locator("main").first();
  const cards = main.locator("#styles-catalog-grid [data-catalog-style-slug]");
  await expect(cards.first()).toHaveAttribute("data-catalog-style-slug", "quantized-line-field");
  await expect(cards.nth(1)).toHaveAttribute("data-catalog-style-slug", "neo-brutalist");
  await expect(cards.nth(2)).toHaveAttribute("data-catalog-style-slug", "editorial");
  if (isMobile) await main.getByRole("button", { name: "筛选", exact: true }).click();
  await main.locator("#styles-type-filter").getByRole("button", { name: "布局模式" }).click();
  await expect(page).toHaveURL(/type=layout/);
  const field = main.locator("#styles-search");
  await field.fill("便当盒");
  await expect(page).toHaveURL(/q=/);
  await page.reload();
  await expect(field).toHaveValue("便当盒");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toHaveAttribute("data-catalog-style-slug", "bento-grid");
  await expectNoPageOverflow(page);
});

test("animation search filters and recovers from an empty result", async ({ page }) => {
  await page.goto("/en/animations");
  const main = page.locator("main").first();
  const input = main.getByPlaceholder("Search animations...");
  const cards = main.locator('#animations-results-top a[href^="/en/animations/"]');
  await expect(cards.first()).toBeVisible();
  const all = await cards.count();
  await expect(main.getByText(all + " animations", { exact: true })).toBeVisible();
  await input.fill("Fade In Up");
  await expect(main.locator('a[href="/en/animations/fade-in-up"]').first()).toBeVisible();
  await input.fill("no-such-animation-xyz");
  await expect(main.getByText("No matching animations found.")).toBeVisible();
  await input.clear();
  await expect(cards).toHaveCount(all);
  await expect(main.locator('a[href="/en/animations/fade-in-up"]').first()).toBeVisible();
  await expectNoPageOverflow(page);
});

test("global search opens a bilingual catalog result with the active locale", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Search", exact: true }).first().click();
  const field = page.getByRole("combobox");
  await field.fill("便当盒布局");
  await expect(page.getByRole("option", { selected: true })).toContainText("Bento Grid");
  await field.press("Enter");
  await expect(page).toHaveURL(/\/en\/styles\/bento-grid/);
  await expect(page.locator("h1").first()).toContainText(/Bento Grid/i);
});

test("style search clears on Escape and returns to the visual catalog", async ({ page }) => {
  await page.goto("/zh/styles");
  const main = page.locator("main").first();
  const field = main.locator("#styles-search");
  await field.fill("neo-brutalist");
  await expect(page).toHaveURL(/q=neo-brutalist/);
  await expect(main.locator('[data-catalog-style-slug="neo-brutalist"]')).toBeVisible();
  await field.press("Escape");
  await expect(field).toHaveValue("");
  await expect(page).toHaveURL(/\/zh\/styles$/);
  await expect(main.locator("#styles-catalog-grid [data-catalog-style-slug]")).toHaveCount(24);
  await expectNoPageOverflow(page);
});
