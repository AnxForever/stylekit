import { describe, expect, it } from "vitest";
import {
  getDeveloperToolkitCapability,
  getDeveloperToolkitSetupSnippet,
  listDeveloperToolkitCapabilities,
} from "@/lib/developer-toolkit";

describe("Developer Toolkit capability manifest", () => {
  it("uses installable packages for the first read-only CLI task and the SDK", () => {
    expect(getDeveloperToolkitCapability("cli").command).toMatch(/^npx -y https:.*\/stylekit-cli\.tgz prompt /);
    expect(getDeveloperToolkitCapability("core").command).toMatch(/^pnpm add https:.*\/stylekit-core\.tgz$/);
    expect(getDeveloperToolkitCapability("agent-skill").command).toContain("/tree/main/agent-skills/stylekit");
  });

  it("provides copy-ready MCP client JSON that matches the shell command", () => {
    const capability = getDeveloperToolkitCapability("mcp");
    const snippet = getDeveloperToolkitSetupSnippet("mcp");

    expect(snippet.format).toBe("json");
    expect(JSON.parse(snippet.content)).toEqual({
      mcpServers: {
        stylekit: {
          command: "npx",
          args: ["-y", expect.stringMatching(/^https:.*\/stylekit-mcp\.tgz$/)],
        },
      },
    });
    const parsed = JSON.parse(snippet.content) as {
      mcpServers: { stylekit: { args: string[] } };
    };
    expect(`npx ${parsed.mcpServers.stylekit.args.join(" ")}`).toBe(capability.command);
  });

  it("describes every delivery channel and the shared Core Package", () => {
    expect(
      listDeveloperToolkitCapabilities().map(({ id, state }) => ({ id, state })),
    ).toEqual([
      { id: "registry", state: "public-beta" },
      { id: "core", state: "public-beta" },
      { id: "cli", state: "public-beta" },
      { id: "mcp", state: "public-beta" },
      { id: "agent-skill", state: "public-beta" },
    ]);
  });
});
