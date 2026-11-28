import { expect, test } from "@playwright/test";

// The bridge is the tool interface, not a fixture of the test: the same
// snapshot/act calls an agent would make are what the spec asserts on.
test("admin-panel demo runs its agent self-check and can be driven by label", async ({
  page,
}) => {
  await page.goto("/templates/admin-panel/users?agent-check=1");

  const panel = page.getByTestId("agent-check-panel");
  await expect(panel).toBeVisible();
  await expect(page.getByTestId("agent-check-status")).toHaveText("PASS");
  await expect(panel.getByText("关闭弹窗")).toBeVisible();

  const acted = await page.evaluate(async () => {
    const agent = (
      window as unknown as {
        __uiAgent?: {
          act: (input: {
            steps: { ref: string; action: string; args: unknown[] }[];
          }) => Promise<{ ok: boolean }>;
        };
      }
    ).__uiAgent;
    if (!agent) return false;
    const result = await agent.act({
      steps: [
        { ref: "Filter by status", action: "setValue", args: ["Suspended"] },
      ],
    });
    return result.ok;
  });

  expect(acted).toBe(true);
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await expect(
    page.getByRole("combobox", { name: "Filter by status" })
  ).toContainText("Suspended");
});

// The model is in the loop here: the page sends its bridge snapshot to the
// route, the route resolves the plan against that same snapshot, and the page
// executes it and checks the result. Only the live request is intercepted, so
// replay still exercises the real route even when reusing a developer server.
test.beforeEach(async ({ page }) => {
  await page.route("**/api/ai/agent-plan", async (route) => {
    if (route.request().method() === "POST" && route.request().postDataJSON()?.mode === "live") {
      await route.fulfill({
        status: 503,
        json: { error: "Live provider disabled for this test." },
      });
      return;
    }
    await route.continue();
  });
});
test("admin-panel demo executes a model plan through the bridge", async ({
  page,
}) => {
  await page.goto("/templates/admin-panel/users?agent-check=1");

  const panel = page.getByTestId("agent-check-panel");
  await expect(page.getByTestId("agent-check-status")).toHaveText("PASS");

  await page.getByTestId("agent-ai-run").click();

  await expect(page.getByTestId("agent-ai-status")).toHaveText("PASS");
  await expect(
    panel.getByText(/replay \/ fixture · AI 1 步 \/ 人写 5 步/)
  ).toBeVisible();
  await expect(panel.getByText(/Replay plan/)).toBeVisible();

  // The plan ran, was verified, and the page was restored afterwards.
  await expect(page.locator("tbody tr")).toHaveCount(6);
  await expect(
    page.getByRole("combobox", { name: "Filter by status" })
  ).toContainText("All");
});

test("admin-panel reports a failed restoration instead of PASS", async ({ page }) => {
  await page.goto("/templates/admin-panel/users?agent-check=1");
  await expect(page.getByTestId("agent-check-status")).toHaveText("PASS");
  await page.evaluate(() => {
    const agent = (window as unknown as {
      __uiAgent: {
        act: (input: { steps: { ref: string; action: string; args: unknown[] }[] }) => Promise<{ ok: boolean; error?: string }>;
      };
    }).__uiAgent;
    const originalAct = agent.act.bind(agent);
    agent.act = (input) => input.steps.some((step) => step.action === "setValue" && step.args[0] === "All")
      ? Promise.resolve({ ok: false, error: "Restoration rejected for this test" })
      : originalAct(input);
  });
  await page.getByTestId("agent-ai-run").click();
  await expect(page.getByTestId("agent-ai-status")).toHaveText("FAIL");
  await expect(page.getByText("恢复 All：Restoration rejected for this test")).toBeVisible();
});
