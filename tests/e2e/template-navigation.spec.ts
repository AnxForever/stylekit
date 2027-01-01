import { expect, test } from "@playwright/test";

test("localized template cards navigate without a redirect", async ({ page }) => {
  await page.goto("/zh/templates");

  const templateLink = page.locator('a[href$="/templates/brutal-landing"]').first();
  await expect(templateLink).toHaveAttribute("href", "/zh/templates/brutal-landing");

  const unlocalizedRequests: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/templates/brutal-landing") {
      unlocalizedRequests.push(request.url());
    }
  });

  await templateLink.click();
  await expect(page).toHaveURL(/\/zh\/templates\/brutal-landing$/);
  await page.waitForLoadState("networkidle");
  expect(unlocalizedRequests).toEqual([]);
  await expect(page.locator('nav a[href="/zh/templates/brutal-landing"]')).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/zh\/templates\/brutal-landing$/);
});

test("narrow template controls do not overlap site navigation", async ({ page, isMobile }) => {
  await page.setViewportSize({ width: isMobile ? 390 : 375, height: 844 });
  await page.goto("/en/templates/brutal-landing");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("button", { name: "Close menu" }).click();
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");

  await page.goto("/en/templates/yohaku-blog");
  await expect(page.locator("[data-site-announcement]")).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
  await page.getByRole("button", { name: "Posts", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Posts", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "About", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Hi, I'm Yohaku" })).toBeVisible();
});

test("Yohaku adjacent post controls change the active article", async ({ page }) => {
  await page.goto("/en/templates/yohaku-blog");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/templates\/yohaku-blog$/);
  const first = "Design Tokens Are the New Design System";
  const second = "Why Spring Animations Feel Right";
  await page.getByRole("button", { name: new RegExp(first) }).click();
  await expect(page.getByRole("heading", { name: first })).toBeVisible();
  await page.getByRole("button", { name: new RegExp("Previous.*" + second) }).click();
  await expect(page.getByRole("heading", { name: second })).toBeVisible();
  await page.getByRole("button", { name: new RegExp("Next.*" + first) }).click();
  await expect(page.getByRole("heading", { name: first })).toBeVisible();
});

test("chat keeps sent messages in their own conversation and drops a stale draft", async ({ page, isMobile }) => {
  await page.goto("/en/templates/chat-messaging");
  const openChat = async (name: string) => {
    const back = page.getByRole("button", { name: "Back to chats" });
    if (isMobile && await back.isVisible()) await back.click();
    await page.locator("aside").getByRole("button", { name: new RegExp(name) }).click();
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  };
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  await page.getByRole("button", { name: "Close settings" }).click();
  await openChat("Design Team");
  const field = page.getByRole("textbox", { name: "Message", exact: true });
  const sent = "Design Team only";
  await field.fill(sent);
  await field.dispatchEvent("keydown", { key: "Enter", isComposing: true });
  await expect(field).toHaveValue(sent);
  await page.getByRole("button", { name: "Send message" }).click();
  const message = page.locator("main").getByText(sent, { exact: true });
  await expect(message).toBeVisible();
  await field.fill("Unsent draft");
  await openChat("Sarah Chen");
  await expect(field).toHaveValue("");
  await expect(message).toHaveCount(0);
  await openChat("Design Team");
  await expect(message).toBeVisible();
  await expect(field).toHaveValue("");
});
