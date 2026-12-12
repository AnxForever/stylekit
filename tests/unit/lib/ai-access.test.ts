import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { AI_ACCESS_ENDPOINT, MCP_NPX_ARGS } from "@/lib/ai-access";
import { AI_CLIENT_SETUPS, getAiClientSetupContent } from "@/lib/ai-access/client-setups";
import { getDeveloperToolkitCapability } from "@/lib/developer-toolkit";

describe("unified MCP connection", () => {
  it("ships a distinct locally available mark and accessible name for every choice", async () => {
    const marks = new Set<string>();
    const names = new Set<string>();
    for (const { icon, name } of AI_CLIENT_SETUPS) {
      expect(name.trim()).toBeTruthy();
      expect(marks.has(icon), icon).toBe(false);
      expect(names.has(name), name).toBe(false);
      marks.add(icon);
      names.add(name);
      const svg = await readFile(`public/ai-clients/${icon}.svg`, "utf8");
      expect(svg).toMatch(/<svg\b/);
    }
  });

  it("uses the same hosted server for every choice; stdio is a separate fallback", () => {
    expect(AI_ACCESS_ENDPOINT).toBe("https://www.stylekit.top/mcp");
    for (const { id } of AI_CLIENT_SETUPS) {
      const setup = getAiClientSetupContent(id);
      expect(setup.split(AI_ACCESS_ENDPOINT)).toHaveLength(2);
      expect(setup).not.toMatch(/npx |stylekit-mcp@|npm install|\/styles\//);
    }
    expect(getDeveloperToolkitCapability("mcp").command).toBe(`npx ${MCP_NPX_ARGS.join(" ")}`);
  });
});
