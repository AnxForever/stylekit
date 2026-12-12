import { expect, test, type Page } from "@playwright/test";

const projectId = "11111111-1111-4111-8111-111111111111";
const project = {
  id: projectId,
  name: "客户数据后台",
  description: "面向运营团队的 B2B SaaS",
  project_type: "dashboard",
  stack: ["nextjs", "typescript", "tailwind"],
  brief: {
    audience: "运营团队",
    primaryGoal: "查看收入和账户风险",
    requiredPages: ["概览", "账户"],
    requiredStates: ["loading", "empty", "error", "success"],
    brandPersonality: ["专业", "可信"],
    antiReferences: ["不要紫色渐变"],
    notes: "",
  },
  selected_style_slug: "neo-brutalist",
  status: "active",
  current_revision_number: 2,
  created_at: "2026-07-11T00:00:00.000Z",
  updated_at: "2026-07-11T01:00:00.000Z",
};

async function mockPreview(page: Page) {
  await page.route(new RegExp(`/api/workspace/projects/${projectId}/preview`), async (route) => {
    const request = route.request();
    const posted =
      request.method() === "POST"
        ? (request.postDataJSON() as {
            styleSlug?: string | null;
            content?: Record<string, Record<string, string>>;
          })
        : null;
    const styleSlug =
      posted?.styleSlug ??
      new URL(request.url()).searchParams.get("style") ??
      project.selected_style_slug;
    const heading = posted?.content?.kpi?.sectionTitle ?? project.name;
    const unsavedContent = Boolean(posted?.content && Object.keys(posted.content).length > 0);
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        preview: {
          html: `<!DOCTYPE html><html><head><title>${project.name}</title></head><body><h1>${heading}</h1><p data-style="${styleSlug}">${styleSlug}</p></body></html>`,
          styleSlug,
          templateType: "dashboard",
          unsavedStyle: styleSlug !== project.selected_style_slug,
          unsavedContent,
          revisionNumber: project.current_revision_number,
        },
      }),
    });
  });
}

async function mockWorkspace(page: Page) {
  await mockPreview(page);
  await page.route("**/api/workspace/projects", async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ success: true, project }) });
      return;
    }
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, projects: [project] }) });
  });
  await page.route(`**/api/workspace/projects/${projectId}`, async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, project }) });
  });
  await page.route(`**/api/workspace/projects/${projectId}/revisions`, async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, revisions: [
      { id: "22222222-2222-4222-8222-222222222222", revision_number: 2, source: "generation", change_summary: "生成 nextjs 工程（20 个文件）", created_at: "2026-07-11T01:00:00.000Z", content_sha256: `sha256:${"a".repeat(64)}` },
      { id: "33333333-3333-4333-8333-333333333333", revision_number: 1, source: "manual_save", change_summary: "初始项目", created_at: "2026-07-11T00:30:00.000Z", content_sha256: `sha256:${"b".repeat(64)}` },
    ] }) });
  });
  await page.route(`**/api/workspace/projects/${projectId}/exports`, async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, exports: [] }) });
  });
}

async function mockWorkspaceLifecycle(page: Page) {
  await mockPreview(page);
  let currentRevision = 2;
  const exportId = "44444444-4444-4444-8444-444444444444";
  const revisions = [
    { id: "22222222-2222-4222-8222-222222222222", revision_number: 2, source: "manual_save", change_summary: "补充页面", created_at: "2026-07-11T01:00:00.000Z", content_sha256: `sha256:${"a".repeat(64)}` },
    { id: "33333333-3333-4333-8333-333333333333", revision_number: 1, source: "manual_save", change_summary: "创建项目", created_at: "2026-07-11T00:30:00.000Z", content_sha256: `sha256:${"b".repeat(64)}` },
  ];
  await page.route(`**/api/workspace/projects/${projectId}`, async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, project: { ...project, current_revision_number: currentRevision } }) });
  });
  await page.route(`**/api/workspace/projects/${projectId}/revisions`, async (route) => {
    if (route.request().method() === "POST") {
      currentRevision += 1;
      revisions.unshift({ id: crypto.randomUUID(), revision_number: currentRevision, source: "manual_save", change_summary: "浏览器保存", created_at: new Date().toISOString(), content_sha256: `sha256:${"c".repeat(64)}` });
      await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ success: true, revision: { revisionNumber: currentRevision } }) });
      return;
    }
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, revisions }) });
  });
  await page.route(`**/api/workspace/projects/${projectId}/restore`, async (route) => {
    const input = route.request().postDataJSON() as { revisionNumber: number };
    currentRevision += 1;
    revisions.unshift({ id: crypto.randomUUID(), revision_number: currentRevision, source: "restore", change_summary: `从 v${input.revisionNumber} 恢复`, created_at: new Date().toISOString(), content_sha256: `sha256:${"d".repeat(64)}` });
    await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ success: true, revision: { revisionNumber: currentRevision } }) });
  });
  await page.route(`**/api/workspace/projects/${projectId}/generate`, async (route) => {
    currentRevision += 1;
    revisions.unshift({ id: crypto.randomUUID(), revision_number: currentRevision, source: "generation", change_summary: "生成 nextjs 工程（20 个文件）", created_at: new Date().toISOString(), content_sha256: `sha256:${"e".repeat(64)}` });
    await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ success: true, revision: { revisionNumber: currentRevision }, generation: { target: "nextjs", fileCount: 20, warningCount: 0 } }) });
  });
  await page.route(`**/api/workspace/projects/${projectId}/exports`, async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ success: true, export: { id: exportId, artifact_sha256: `sha256:${"f".repeat(64)}` }, downloadUrl: `/api/workspace/exports/${exportId}/download` }) });
      return;
    }
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, exports: [] }) });
  });
  await page.route(`**/api/workspace/exports/${exportId}/download`, async (route) => {
    await route.fulfill({
      status: 200,
      headers: {
        "content-type": "application/zip",
        "content-disposition": 'attachment; filename="customer-dashboard-nextjs.zip"',
        "x-content-sha256": `sha256:${"f".repeat(64)}`,
      },
      body: "PK\u0003\u0004stylekit-test-zip",
    });
  });
}

test.describe("StyleKit authenticated workspace", () => {
  test("marks every workspace API response as private and non-cacheable", async ({ request }) => {
    const response = await request.get("/api/workspace/projects");
    expect(response.headers()["cache-control"]).toContain("private");
    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(response.headers()["pragma"]).toBe("no-cache");
  });

  test("lists real persisted projects without public-site chrome", async ({ page }) => {
    await mockWorkspace(page);
    await page.goto("/workspace");
    await expect(page.getByRole("heading", { name: "项目工作区" })).toBeVisible();
    await expect(page.getByRole("link", { name: "客户数据后台" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
    await expect(page.locator("[data-site-announcement]")).toHaveCount(0);
  });

  test("shows delivery readiness, immutable history, generation and export actions", async ({ page }) => {
    await mockWorkspace(page);
    await page.goto(`/workspace/${projectId}`);
    await expect(page.getByRole("heading", { name: "客户数据后台" })).toBeVisible();
    const readiness = page.getByLabel("交付准备轨");
    for (const label of ["目标与受众", "技术栈", "页面清单", "必要状态", "风格方向"]) {
      await expect(readiness.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(page.getByRole("button", { name: "生成 Next.js 工程" })).toBeEnabled();
    await expect(page.getByRole("button", { name: "恢复为新版本" })).toHaveCount(2);
    await expect(page.getByRole("button", { name: "创建并下载 ZIP" })).toBeVisible();
    await expect(page.getByRole("link", { name: "查看原 Showcase" })).toHaveAttribute("href", "/styles/neo-brutalist/showcase");
  });

  test("renders the saved project in a sandboxed preview the user can resize", async ({ page }) => {
    await mockWorkspace(page);
    await page.goto(`/workspace/${projectId}`);

    const preview = page.getByTestId("workspace-preview");
    const frame = page.frameLocator('[data-testid="workspace-preview"]');
    await expect(frame.getByRole("heading", { name: "客户数据后台" })).toBeVisible();
    await expect(page.getByTestId("workspace-preview-meta")).toContainText("neo-brutalist");
    await expect(preview).toHaveAttribute("sandbox", "");

    const widths = page.getByRole("group", { name: "预览宽度" });
    await expect(widths.getByRole("button", { name: "桌面" })).toHaveAttribute("aria-pressed", "true");
    await widths.getByRole("button", { name: "手机" }).click();
    await expect(widths.getByRole("button", { name: "手机" })).toHaveAttribute("aria-pressed", "true");
    await expect.poll(async () => (await preview.boundingBox())?.width ?? 0).toBe(390);
    await page.setViewportSize({ width: 500, height: 800 });
    await widths.getByRole("button", { name: "平板" }).click();
    await expect.poll(async () => (await preview.boundingBox())?.width ?? 0).toBe(768);
    const scrollRegion = page.getByRole("region", { name: "界面预览滚动区域" });
    expect(await scrollRegion.evaluate((element) => {
      const iframe = element.querySelector("iframe")!;
      return iframe.getBoundingClientRect().left >= element.getBoundingClientRect().left;
    })).toBe(true);
    expect(await scrollRegion.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
    await widths.getByRole("button", { name: "桌面" }).click();
    await expect.poll(async () => (await preview.boundingBox())?.width ?? 0).toBeLessThan(500);
  });

  test("writes AI copy into the preview and the saved revision snapshot", async ({ page }) => {
    const aiContent = {
      sidebar: { appName: "收入控制台" },
      kpi: { sectionTitle: "本季度收入概览" },
    };
    const aiSummary = [
      { sectionId: "sidebar", sectionName: "侧边导航", fieldId: "appName", label: "应用名称", value: "收入控制台" },
      { sectionId: "kpi", sectionName: "KPI 指标", fieldId: "sectionTitle", label: "区块标题", value: "本季度收入概览" },
    ];
    await mockWorkspace(page);
    const savedBodies: string[] = [];
    page.on("request", (request) => {
      if (request.method() === "POST" && request.url().endsWith("/revisions")) {
        savedBodies.push(request.postData() ?? "");
      }
    });
    await page.route(`**/api/workspace/projects/${projectId}/content`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          source: "replay",
          model: "fixture",
          content: aiContent,
          fieldCount: 2,
          summary: aiSummary,
          note: "Replay plan",
        }),
      });
    });
    await page.route(`**/api/workspace/projects/${projectId}/revisions`, async (route) => {
      if (route.request().method() === "POST") {
        await route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({ success: true, revision: { revisionNumber: 3 } }),
        });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, revisions: [] }),
      });
    });
    await page.goto(`/workspace/${projectId}`);
    // The preview meta is rendered by the client after hydration, and the
    // advisor panel above this card reflows when its request resolves. Waiting
    // for both keeps a click from landing during that reflow.
    await expect(page.getByTestId("workspace-preview-meta")).toBeVisible();
    await page.waitForLoadState("networkidle");

    await expect(async () => {
      await page.getByRole("button", { name: "AI 填充内容" }).click();
      await expect(page.getByText(/AI 已生成 2 项界面文案/)).toBeVisible({ timeout: 3_000 });
    }).toPass({ timeout: 20_000 });
    await expect(page.getByText(/AI 已生成 2 项界面文案/)).toBeVisible();
    await expect(page.getByTestId("workspace-preview-unsaved-content")).toBeVisible();
    await expect(
      page
        .frameLocator('[data-testid="workspace-preview"]')
        .getByRole("heading", { name: "本季度收入概览" })
    ).toBeVisible();

    await page.getByText("查看 AI 文案（2 项）").click();
    await expect(
      page.getByTestId("workspace-content-summary").getByText("本季度收入概览")
    ).toBeVisible();

    await page.getByRole("button", { name: "保存新版本" }).click();
    await expect(page.getByText("版本 v3 已保存")).toBeVisible();
    await expect
      .poll(() => {
        const saved = savedBodies.at(-1);
        if (!saved) return null;
        const snapshot = (JSON.parse(saved) as {
          snapshot?: { content?: Record<string, Record<string, string>> };
        }).snapshot;
        return snapshot?.content?.kpi?.sectionTitle ?? null;
      })
      .toBe("本季度收入概览");
  });

  test("saves and restores by creating new immutable revision numbers", async ({ page }) => {
    await mockWorkspaceLifecycle(page);
    await page.goto(`/workspace/${projectId}`);

    await page.getByLabel("本次修改说明（可选）").fill("浏览器保存");
    await page.getByRole("button", { name: "保存新版本" }).click();
    await expect(page.getByText("版本 v3 已保存")).toBeVisible();
    await expect(page.getByText("当前 v3")).toBeVisible();

    page.on("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "恢复为新版本" }).last().click();
    await expect(page.getByText("已从 v1 创建恢复版本 v4")).toBeVisible();
    await expect(page.getByText("当前 v4")).toBeVisible();
    await expect(page.getByText("v1", { exact: true })).toBeVisible();
  });

  test("generates a new revision and downloads its recorded ZIP export", async ({ page }) => {
    await mockWorkspaceLifecycle(page);
    await page.goto(`/workspace/${projectId}`);

    await page.getByRole("button", { name: "生成 Next.js 工程" }).click();
    await expect(page.getByText("已生成 v3：20 个 Next.js 文件")).toBeVisible();
    await expect(page.getByText("当前 v3")).toBeVisible();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "创建并下载 ZIP" }).first().click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("customer-dashboard-nextjs.zip");
  });
});
