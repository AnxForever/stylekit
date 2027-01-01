import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cp, mkdtemp, mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import ts from "typescript";
import { publishStyle } from "@/lib/style-publication";
import type { StyleScaffoldInput } from "@/lib/scaffold/style-scaffold";
import {
  STYLE_PUBLICATION_REGISTRIES,
  createStylePublicationPlan,
} from "@/lib/style-publication/plan";

const registryPaths = Object.values(STYLE_PUBLICATION_REGISTRIES);

const input: StyleScaffoldInput = {
  name: "架构测试风",
  nameEn: "Architecture Test Style",
  slug: "architecture-test-style",
  scenarios: ["dashboard", "saas"],
  description: "A style used to verify the publication boundary.",
  category: "modern",
  styleType: "visual",
  tags: ["responsive"],
  primaryColor: "#112233",
  secondaryColor: "#f8fafc",
  accentColors: ["#22c55e"],
  keywords: ["architecture", "test"],
  philosophy: "Keep publication behavior concentrated.",
  doList: ["Use one publication interface."],
  dontList: ["Do not patch stale registries."],
  buttonCode: "<button>Test</button>",
  cardCode: "<div>Card</div>",
  inputCode: "<input />",
  previewModule: `import type { StylePreviewComponents } from "../types";

const preview = {
  coverPreview: () => <div data-approved-preview="architecture-test-style" />,
} satisfies StylePreviewComponents;

export default preview;
`,
};

async function createRegistryCopy(): Promise<string> {
  const rootDir = await mkdtemp(path.join(os.tmpdir(), "stylekit-publication-module-"));
  await Promise.all(
    registryPaths.map(async (relativePath) => {
      const destination = path.join(rootDir, relativePath);
      await mkdir(path.dirname(destination), { recursive: true });
      await cp(path.join(process.cwd(), relativePath), destination);
    }),
  );
  return rootDir;
}

async function snapshotRegistries(rootDir: string): Promise<Map<string, string>> {
  const entries = await Promise.all(
    registryPaths.map(async (relativePath) => [
      relativePath,
      await readFile(path.join(rootDir, relativePath), "utf8"),
    ] as const),
  );
  return new Map(entries);
}

async function expectRegistriesToEqual(
  rootDir: string,
  snapshot: ReadonlyMap<string, string>,
): Promise<void> {
  for (const relativePath of registryPaths) {
    await expect(readFile(path.join(rootDir, relativePath), "utf8")).resolves.toBe(
      snapshot.get(relativePath),
    );
  }
}

describe("style publication public interface", () => {
  let rootDir: string;

  beforeEach(async () => {
    rootDir = await createRegistryCopy();
  });

  afterEach(async () => {
    await rm(rootDir, { recursive: true, force: true });
  });

  it("generates consistent localized metadata, keywords and compatible layouts from one input", async () => {
    const plan = await createStylePublicationPlan({
      ...input,
      description: "  用于测试新风格发布的一致性。 ",
      descriptionEn: " A bilingual release. ",
      compatibleWith: [" editorial ", "minimalist-flat"],
      keywords: [" ", " test "],
    }, rootDir);
    const source = plan.writes.find((write) => write.relativePath === `lib/styles/${input.slug}.ts`)!.content;
    const catalog = plan.writes.find((write) => write.relativePath === STYLE_PUBLICATION_REGISTRIES.meta)!.content;
    for (const text of [source, catalog]) {
      expect(text).toContain('"用于测试新风格发布的一致性。"');
      expect(text).toMatch(/"?descriptionEn"?: "A bilingual release\."/);
      expect(text).toMatch(/"?compatibleWith"?: \[\s*"editorial",\s*"minimalist-flat"\s*\]/);
      expect(text).toMatch(/"?keywords"?: \[\s*"test"\s*\]/);
    }
  });

  it("plans all generated files and registry projections without filesystem side effects", async () => {
    const before = await snapshotRegistries(rootDir);
    const plan = await createStylePublicationPlan(input, rootDir);

    expect(plan.slug).toBe(input.slug);
    const generated = plan.writes.filter((write) => write.kind === "generated");
    expect(generated).toHaveLength(7);
    expect(generated.some((write) => write.relativePath === "scaffold/REGISTER.md")).toBe(false);
    expect(plan.writes.filter((write) => write.kind === "registry").map((write) => write.relativePath)).toEqual(registryPaths);
    expect(plan.writes.filter((write) => write.kind === "registry").every((write) => write.previousContent)).toBe(
      true,
    );
    for (const write of plan.writes.filter((item) => /\.tsx?$/.test(item.relativePath))) {
      const transpiled = ts.transpileModule(write.content, {
        compilerOptions: {
          jsx: ts.JsxEmit.ReactJSX,
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
        },
        reportDiagnostics: true,
      });
      const syntaxErrors = (transpiled.diagnostics ?? []).filter(
        (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
      );
      expect(syntaxErrors, write.relativePath).toEqual([]);
    }
    await expectRegistriesToEqual(rootDir, before);
    await expect(
      stat(path.join(rootDir, "lib/styles/architecture-test-style.ts")),
    ).rejects.toMatchObject({ code: "ENOENT" });
  });

  it.each([
    { scenarios: undefined },
    { scenarios: [] },
    { scenarios: ["blog", "blog"] },
    { scenarios: ["saas", "docs", "marketing", "blog"] },
    { scenarios: ["unknown"] },
  ])("rejects invalid scenario selection $scenarios before writing", async ({ scenarios }) => {
    const result = await publishStyle({ ...input, scenarios: scenarios as StyleScaffoldInput["scenarios"] }, rootDir);
    expect(result.success).toBe(false);
    expect(result.errors[0]).toContain("distinct catalog scenarios");
    expect(result.filesWritten).toEqual([]);
  });

  it("preserves an existing unquoted scenario key instead of silently overriding it", async () => {
    const file = path.join(rootDir, STYLE_PUBLICATION_REGISTRIES.scenarios);
    await writeFile(file, 'const SCENARIO_ASSIGNMENTS = { editorialtest: ["docs"], };\n');
    const before = await snapshotRegistries(rootDir);
    const result = await publishStyle({ ...input, slug: "editorialtest" }, rootDir);
    expect(result.success).toBe(false);
    expect(result.errors[0]).toContain("style already registered: editorialtest");
    await expectRegistriesToEqual(rootDir, before);
  });

  it("rejects a missing registry projection before writing generated files", async () => {
    const before = await snapshotRegistries(rootDir);
    const stylesPath = path.join(rootDir, STYLE_PUBLICATION_REGISTRIES.styles);
    const styles = await readFile(stylesPath, "utf8");
    await writeFile(stylesPath, styles.replace("// 风格列表", "// marker removed"));
    const changedBefore = await snapshotRegistries(rootDir);

    const result = await publishStyle(input, rootDir);

    expect(result.success).toBe(false);
    expect(result.filesWritten).toEqual([]);
    expect(result.registriesPatched).toEqual([]);
    expect(result.errors[0]).toContain("insertion point not found");
    await expectRegistriesToEqual(rootDir, changedBefore);
    await expect(
      stat(path.join(rootDir, "lib/styles/architecture-test-style.ts")),
    ).rejects.toMatchObject({ code: "ENOENT" });
    expect(before.get(STYLE_PUBLICATION_REGISTRIES.meta)).toBe(
      changedBefore.get(STYLE_PUBLICATION_REGISTRIES.meta),
    );
  });

  it("rejects a duplicate slug from an existing registry projection", async () => {
    const stylesPath = path.join(rootDir, STYLE_PUBLICATION_REGISTRIES.styles);
    const styles = await readFile(stylesPath, "utf8");
    await writeFile(
      stylesPath,
      styles.replace(
        "// 风格列表",
        `import { architectureTestStyle } from "./architecture-test-style";\n// 风格列表`,
      ),
    );

    const result = await publishStyle(input, rootDir);

    expect(result.success).toBe(false);
    expect(result.errors[0]).toContain("style already registered");
    await expect(
      stat(path.join(rootDir, "lib/styles/architecture-test-style.ts")),
    ).rejects.toMatchObject({ code: "ENOENT" });
  });

  it("rolls back every completed write when commit fails", async () => {
    const before = await snapshotRegistries(rootDir);
    const failAfterScenarioRename: typeof rename = async (from, to) => {
      await rename(from, to);
      if (String(from).endsWith(".tmp") && to === path.join(rootDir, STYLE_PUBLICATION_REGISTRIES.scenarios)) {
        throw new Error("simulated failure after scenarios were replaced");
      }
    };

    const result = await publishStyle(input, rootDir, { rename: failAfterScenarioRename });

    expect(result.success).toBe(false);
    expect(result.outcome).toBe("rolled-back");
    expect(result.errors[0]).toContain("simulated failure after scenarios were replaced");
    expect(result.filesWritten).toEqual([]);
    expect(result.registriesPatched).toEqual([]);
    await expectRegistriesToEqual(rootDir, before);
    for (const relativePath of [
      "lib/styles/architecture-test-style.ts",
      "lib/styles/architecture-test-style-tokens.ts",
      "public/styles/architecture-test-style.svg",
      "lib/recipes/architecture-test-style.ts",
      "app/styles/architecture-test-style/showcase/page.tsx",
      "app/styles/architecture-test-style/showcase/_content.tsx",
      "components/style-preview/styles/architecture-test-style.tsx",
    ]) {
      await expect(stat(path.join(rootDir, relativePath))).rejects.toMatchObject({ code: "ENOENT" });
    }
  });
});
