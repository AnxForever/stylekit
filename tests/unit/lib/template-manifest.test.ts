import { describe, expect, it, vi } from "vitest";
import path from "node:path";
import { getTemplateProject } from "@/lib/templates/project";

// Exercise a binary alongside transformed UTF-8 source without mutating a real template.
const { openFile } = vi.hoisted(() => ({ openFile: vi.fn() }));
vi.mock("node:fs/promises", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:fs/promises")>();
  return {
    ...actual,
    realpath: async (name: string) => name,
    readdir: async () => [{ name: "page.tsx" }, { name: "poster.png" }, { name: ".env" }],
    lstat: async (name: string) => ({
      isDirectory: () => name.endsWith("saas-landing"),
      isSymbolicLink: () => false,
      isFile: () => true,
      size: 17,
    }),
    open: openFile,
  };
});

describe("template manifest I/O", () => {
  it("uses the binary stat and measures text after stripping site-only components", async () => {
    openFile.mockResolvedValue({
      stat: async () => ({ isFile: () => true, size: 17 }),
      readFile: async () => Buffer.from("<TemplateBackButton />\n<div>中文</div>"),
      close: async () => {},
    });
    const manifest = await getTemplateProject("saas-landing", { listFiles: true });
    expect(openFile.mock.calls.map(([name]) => path.basename(name))).toEqual(["page.tsx"]);
    expect(manifest?.files).toContainEqual({
      path: "app/templates/saas-landing/page.tsx", size: Buffer.byteLength("<div>中文</div>"), binary: false,
    });
    expect(manifest?.files).toContainEqual({
      path: "app/templates/saas-landing/poster.png", size: 17, binary: true,
    });
    expect(JSON.stringify(manifest)).not.toMatch(/\.env|TemplateBackButton|<div>/);
  });
});
