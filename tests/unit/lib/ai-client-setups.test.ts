import { describe, expect, it } from "vitest";
import { AI_ACCESS_ENDPOINT as url } from "@/lib/ai-access";
import { buildAiStyleHandoff, getAiClientSetupContent, getClientSetupLink } from "@/lib/ai-access/client-setups";

describe("client-specific settings", () => {
  it("uses user scope instead of silently registering only the current project", () => {
    expect(getAiClientSetupContent("claude-code")).toBe(`claude mcp add --scope user --transport http stylekit ${url}`);
    expect(getAiClientSetupContent("gemini-cli")).toBe(`gemini mcp add --scope user --transport http stylekit ${url}`);
    expect(getAiClientSetupContent("devin")).toBe(`devin mcp add -s user stylekit ${url}`);
    expect(getAiClientSetupContent("codex-cli")).toBe(`codex mcp add stylekit --url ${url}`);
    expect(getAiClientSetupContent("copilot-cli")).toBe(`copilot mcp add --transport http stylekit ${url}`);
    expect(getAiClientSetupContent("antigravity")).toBe(`agy mcp add --type http stylekit ${url}`);
  });

  it("preserves each client’s remote server schema", () => {
    for (const id of ["cursor", "kiro"] as const) {
      expect(JSON.parse(getAiClientSetupContent(id))).toEqual({ mcpServers: { stylekit: { url } } });
    }
    expect(JSON.parse(getAiClientSetupContent("vscode"))).toEqual({ servers: { stylekit: { type: "http", url } } });
    expect(JSON.parse(getAiClientSetupContent("windsurf"))).toEqual({ mcpServers: { stylekit: { serverUrl: url } } });
    expect(JSON.parse(getAiClientSetupContent("opencode"))).toEqual({ mcp: { stylekit: { type: "remote", url } } });
    expect(JSON.parse(getAiClientSetupContent("openclaw"))).toEqual({ mcp: { servers: { stylekit: { url, transport: "streamable-http" } } } });
    for (const id of ["http", "chatgpt-web", "claude", "cline"] as const) expect(getAiClientSetupContent(id)).toBe(url);
  });

  it("never embeds executables or secrets in the editor review links", () => {
    const cursor = new URL(getClientSetupLink("cursor")!);
    expect(cursor.protocol).toBe("cursor:");
    expect(cursor.searchParams.get("name")).toBe("stylekit");
    expect(JSON.parse(atob(cursor.searchParams.get("config")!))).toEqual({ url });
    const vscode = new URL(getClientSetupLink("vscode")!);
    expect(vscode.protocol).toBe("vscode:");
    expect(JSON.parse(decodeURIComponent(vscode.search.slice(1)))).toEqual({ name: "stylekit", type: "http", url });
  });

  it.each(["zh", "en"] as const)("hands off the selected style and its localized reference in %s", (locale) => {
    const markdown = "# Editorial — Style Reference";
    const handoff = buildAiStyleHandoff({ slug: "style with spaces", name: "Editorial", locale, markdown });
    expect(handoff.designDocumentUrl).toBe(`https://www.stylekit.top/api/design/style%20with%20spaces/design.md?locale=${locale}`);
    expect(handoff.instruction).toContain(handoff.designDocumentUrl);
    expect(handoff.instruction).toContain("Editorial");
    expect(handoff.instruction).not.toMatch(/mcp add|npx |npm install/);
    expect(handoff.designDocumentMarkdown).toBe(markdown);
  });
});
