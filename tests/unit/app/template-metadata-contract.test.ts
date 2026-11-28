import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { shouldBypassLocale } from "@/lib/i18n/routing";

function routeFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? routeFiles(filename) : /^(page|layout)\.tsx$/.test(entry.name) ? [filename] : [];
  });
}

describe("shared template metadata contract", () => {
  it("keeps request headers available for localized canonical metadata", () => {
    const root = path.join(process.cwd(), "app/templates");
    const forcedStatic = routeFiles(root).filter((filename) => {
      const directory = path.relative(root, path.dirname(filename)).replaceAll(path.sep, "/");
      if (shouldBypassLocale(`/templates${directory ? `/${directory}` : ""}`)) return false;
      return /export\s+const\s+dynamic\s*=\s*["']force-static["']/.test(readFileSync(filename, "utf8"));
    });
    expect(forcedStatic.map((filename) => path.relative(root, filename))).toEqual([]);
  });
});
