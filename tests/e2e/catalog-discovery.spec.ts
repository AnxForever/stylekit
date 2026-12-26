import { expect, test, type Page } from "@playwright/test";

async function expectNoPageOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
}

test("home switches among live samples, interactive motion and layout comparisons", async ({ page }) => {
  await page.goto("/zh");
  const chooser = page.getByRole("group", { name: "切换预览类别" });
  const stage = page.locator("#library-preview");
  await expect(chooser.getByRole("button", { name: /风格/, pressed: true })).toBeVisible();
  await expect(stage.getByRole("group", { name: "精选风格分页" }).getByRole("button")).toHaveCount(8);
  await expect(stage.locator('a[href="/zh/styles/neo-brutalist"] [data-preview-ready="true"]')).toBeVisible();
  await chooser.getByRole("button", { name: /动效/ }).click();
  await stage.getByRole("button", { name: /View schedule/ }).click();
  const schedule = page.getByRole("dialog", { name: /In Bloom/ });
  await expect(schedule).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(schedule).toBeHidden();
  await stage.getByRole("button", { name: "下一个示例" }).click();
  await expect(stage.getByRole("slider")).toBeVisible();
  await chooser.getByRole("button", { name: /布局/ }).click();
  await stage.getByRole("button", { name: "实例", exact: true }).click();
  await expect(stage.getByRole("button", { name: "实例", pressed: true })).toBeVisible();
  await expect(stage.locator('a[href="/zh/styles/bento-grid"]').first()).toBeVisible();
  await chooser.getByRole("button", { name: /动效/ }).click();
  await expect(stage.getByRole("slider")).toBeVisible();
  await expect(page.getByRole("link", { name: "浏览全部动效" })).toHaveAttribute("href", "/zh/animations");
  await expectNoPageOverflow(page);
});

test("the hero carousel uses the published lift-and-fade slide transition", async ({ page }) => {
  await page.goto("/zh");
  const carousel = page.locator('#home-hero [role="region"]');
  const next = carousel.getByRole("button", { name: "下一个精选风格" });
  await expect(carousel).toHaveAttribute("aria-label", "风格预览");
  await carousel.hover();
  const activeSlide = carousel.locator('button[aria-pressed="true"]');
  const activeLabel = await activeSlide.getAttribute("aria-label");
  await next.click();
  await expect.poll(() => carousel.locator('button[aria-pressed="true"]').getAttribute("aria-label")).not.toBe(activeLabel);
  await expect.poll(() => carousel.locator("a > div").first().evaluate((element) => ({
    animationName: getComputedStyle(element).animationName,
    transform: getComputedStyle(element).transform,
  }))).toMatchObject({
    animationName: "home-reveal-up-subtle",
  });
  await expect(carousel.locator(".home-style-wipe-edge")).toHaveCount(0);
  await expectNoPageOverflow(page);
});

test("the homepage shows the live style catalog and rankings before the scenario picker", async ({ page, isMobile }) => {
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
  await expect(headings).toHaveText(["风格目录", "热门风格", "按场景搭配"]);
  const first = ranking.locator('[data-catalog-style-rank="1"]');
  await expect(first).toHaveAttribute("href", "/zh/styles/corporate-clean");
  await expect(first).toContainText("42");
  await expectNoPageOverflow(page);
});

test("a scenario opens a matching visual catalog and saves the three distinct kit types", async ({ page }) => {
  await page.goto("/zh");
  const section = page.locator("#home-scenarios");
  const poster = section.getByRole("button", { name: /View schedule/ });
  await poster.click();
  const dialog = section.getByRole("dialog", { name: /In Bloom/ });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(poster).toBeFocused();

  await section.getByRole("button", { name: "作品集", exact: true }).press("ArrowRight");
  await expect(section.getByRole("button", { name: "数据看板", pressed: true })).toBeFocused();
  await expect(section.locator('a[href="/zh/styles/corporate-clean"]')).toHaveCount(1);
  await expect(section.locator('a[href="/zh/animations/image-compare"]')).toHaveCount(1);
  await expect(section.locator('a[href="/zh/styles/dashboard-layout"]')).toHaveCount(1);
  const slider = section.getByRole("slider");
  await expect(slider).toHaveValue("50");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("51");
  await section.getByRole("button", { name: "整套加入工具箱" }).click();
  const kit = section.getByRole("link", { name: /查看工具箱/ });
  await expect(kit).toBeVisible();
  await expect(page.locator("header").getByRole("link", { name: /工具箱.*3/ })).toBeVisible();

  const relatedStyles = section.locator('a[href*="scenario=dashboard"]');
  const count = (await relatedStyles.innerText()).match(/\d+/)?.[0];
  expect(count).toBeTruthy();
  await relatedStyles.click();
  await expect(page).toHaveURL(/\/zh\/styles\?scenario=dashboard/);
  await expect(page.getByRole("button", { name: "数据看板", pressed: true })).toBeVisible();
  await expect(page.locator('#styles-catalog-grid [data-catalog-style-slug]')).toHaveCount(Number(count));
  await page.goBack();
  await expect(page.locator("header").getByRole("link", { name: /工具箱.*3/ })).toBeVisible();
  await expectNoPageOverflow(page);
});

test("layout filters and mode survive reload and returning from a detail", async ({ page }) => {
  await page.goto("/zh/layouts?scenario=portfolio");
  const main = page.locator("main").first();
  await expect(main.getByRole("button", { name: "作品集", pressed: true })).toBeVisible();
  await main.getByRole("button", { name: "实例", exact: true }).click();
  await main.locator("#layouts-search").fill("Bento");
  await expect(main.getByRole("article")).toHaveCount(1);
  await expect(page).toHaveURL(/view=example/);
  await expect(page).toHaveURL(/q=Bento/);
  await page.reload();
  await expect(main.getByRole("button", { name: "实例", pressed: true })).toBeVisible();
  await expect(main.locator("#layouts-search")).toHaveValue("Bento");
  await main.getByRole("link", { name: "便当盒布局" }).click();
  await expect(page).toHaveURL(/\/zh\/styles\/bento-grid/);
  await expect(page.locator('nav a[aria-current="page"][href="/zh/layouts"]:visible').first()).toBeVisible();
  await page.getByRole("button", { name: "返回布局库" }).click();
  await expect(page).toHaveURL(/\/zh\/layouts\?.*q=Bento/);
  await expect(main.getByRole("article")).toHaveCount(1);
  await main.getByRole("button", { name: "重置", exact: true }).click();
  await expect(main.getByRole("article").nth(1)).toBeVisible();
  await expectNoPageOverflow(page);
});

test("catalog controls keep the page visible while filtering, clearing and choosing a source", async ({ page }) => {
  await page.goto("/en/animations");
  const main = page.locator("main").first();
  const input = main.locator("#animations-search");
  await expect(input).toBeVisible();
  await page.keyboard.press("/");
  await expect(input).toBeFocused();
  await input.fill("card-spread");
  await expect(main.locator('a[href="/en/animations/card-spread"]')).toBeVisible();
  await input.fill("no-such-animation-xyz");
  await expect(main.getByText("No matching animations found.")).toBeVisible();
  await input.press("Escape");
  await expect(input).toHaveValue("");
  await main.getByRole("button", { name: "Filters", exact: true }).click();
  await main.getByRole("button", { name: "UI Moments", exact: true }).click();
  await expect(page).toHaveURL(/source=UI\+Moments/);
  await expect(main.locator('a[href$="-loader"]').first()).toBeVisible();
  await main.getByRole("button", { name: "Reset", exact: true }).click();
  await main.getByRole("button", { name: "Browse by use case" }).click();
  await main.getByRole("button", { name: /Scroll narrative/ }).click();
  await expect(page).toHaveURL(/category=scroll/);
  await expect(main.getByRole("button", { name: "Scroll", exact: true, pressed: true })).toBeVisible();
  await expectNoPageOverflow(page);
});

test("global search distinguishes layouts from styles and navigates to animation details", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Search", exact: true }).first().click();
  const field = page.getByRole("combobox");
  await field.fill("便当盒");
  await expect(page.getByRole("group", { name: "Layouts" })).toContainText("Bento Grid");
  await field.fill("卡片展开");
  await expect(page.getByRole("option", { selected: true })).toContainText("Card Spread");
  await field.press("Enter");
  await expect(page).toHaveURL(/\/en\/animations\/card-spread/);
  await expect(page.locator("h1").first()).toContainText(/Card Spread/i);
});

test("style filters retain unrelated query parameters and reset without stale results", async ({ page }) => {
  await page.goto("/zh/styles?utm_source=demo");
  const main = page.locator("main").first();
  await main.getByRole("button", { name: "筛选", exact: true }).click();
  await main.getByRole("button", { name: "布局模式" }).click();
  await expect(page).toHaveURL(/type=layout/);
  await main.locator("#styles-search").fill("便当盒");
  await expect(page.locator("#styles-catalog-grid [data-catalog-style-slug]")).toHaveCount(1);
  await expect(page.locator('[data-catalog-style-slug="bento-grid"]')).toBeVisible();
  await main.getByRole("button", { name: "重置", exact: true }).click();
  await expect(page).toHaveURL(/\/zh\/styles\?utm_source=demo$/);
  await expect(page.locator("#styles-catalog-grid [data-catalog-style-slug]")).toHaveCount(24);
  await expectNoPageOverflow(page);
});
