import { describe, expect, it } from "vitest";
import {
  getDeveloperToolkitCapability,
  getDeveloperToolkitSetupSnippet,
  listDeveloperToolkitCapabilities,
} from "@/lib/developer-toolkit";

describe("Developer Toolkit capability manifest", () => {
  it("uses the intended distribution tags and gives a read-only first CLI task", () => {
    expect(getDeveloperToolkitCapability("cli").command).toContain("stylekit-cli@latest prompt");
    expect(getDeveloperToolkitCapability("core").command).toBe("npm install stylekit-core@beta");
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
          args: ["-y", "--prefer-online", "stylekit-mcp@latest"],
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
