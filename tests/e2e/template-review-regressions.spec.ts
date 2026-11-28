import { expect, test } from "@playwright/test";

for (const locale of ["en", "zh"]) {
  test(`pending cover content fits compact containers in ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}/styles?visual-baseline=1`);
    await page.evaluate(() => document.fonts.ready);
    for (const slug of ["soft-utility", "pastel-ui", "mobile-editorial"]) {
      const cover = page.locator(`[data-catalog-style-slug="${slug}"] [data-preview-ready="true"]`);
      await expect(cover).toBeAttached();
      for (const [width, height] of [[320, 200], [160, 160]]) {
        const overflow = await cover.evaluate((element, size) => {
          const fixture = document.createElement("div");
          fixture.style.cssText = `position:fixed;left:0;top:0;width:${size.width}px;height:${size.height}px;z-index:99999`;
          const clone = element.cloneNode(true) as HTMLElement;
          fixture.append(clone);
          document.body.append(fixture);
          const bounds = fixture.getBoundingClientRect();
          const escapedText: string[] = [];
          const walker = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
          let node: Node | null;
          while ((node = walker.nextNode())) {
            if (!node.textContent?.trim() || node.parentElement?.closest("style")) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            for (const rect of range.getClientRects()) {
              if (rect.width && rect.height && (rect.left < bounds.left - 1 || rect.right > bounds.right + 1 || rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1)) {
                escapedText.push(node.textContent.trim());
              }
            }
          }
          fixture.remove();
          return escapedText;
        }, { width, height });
        expect(overflow, `${slug} ${width}x${height}`).toEqual([]);
      }
    }
  });
}

test("chat preserves sent messages across client-side conversation navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en/templates/chat-messaging/messages/design-team");
  const message = "Conversation persistence regression";
  await page.getByRole("textbox", { name: "Message", exact: true }).fill(message);
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByText(message, { exact: true })).toBeVisible();
  await page.getByRole("textbox", { name: "Message", exact: true }).fill("Unsent draft");
  await page.locator('aside a[href$="/messages/sarah-chen"]').click();
  await expect(page.getByRole("textbox", { name: "Message", exact: true })).toHaveValue("");
  await expect(page.getByText(message, { exact: true })).toHaveCount(0);
  await page.locator('aside a[href$="/messages/design-team"]').click();
  await expect(page.getByText(message, { exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Message", exact: true })).toHaveValue("");
});

for (const width of [375, 390]) {
  test(`Yohaku About navigation remains clickable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/en/templates/yohaku-blog");
    const about = page.locator('header a[href$="/yohaku-blog/about"]');
    await expect(about).toBeVisible();
    await expect(page.locator("[data-site-announcement]")).toHaveCount(0);
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
    await about.click();
    await expect(page).toHaveURL(/\/templates\/yohaku-blog\/about$/);
  });
}
