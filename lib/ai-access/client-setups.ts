import { AI_ACCESS_ENDPOINT } from "@/lib/ai-access";
import { getCanonicalDesignDocumentUrl } from "./design-document-url";

/** One server, different client settings. Only the selected setup is shown. */
export const AI_CLIENT_SETUPS = [
  { id: "http", icon: "mcp", name: "MCP", format: "url" },
  { id: "claude-code", icon: "claudecode", name: "Claude Code", format: "command" },
  { id: "codex-cli", icon: "codex", name: "Codex CLI", format: "command" },
  { id: "cursor", icon: "cursor", name: "Cursor", format: "json" },
  { id: "vscode", icon: "vscode", name: "VS Code", format: "json" },
  { id: "chatgpt-web", icon: "openai", name: "ChatGPT", format: "url" },
  { id: "claude", icon: "claude", name: "Claude", format: "url" },
  { id: "gemini-cli", icon: "gemini", name: "Gemini CLI", format: "command" },
  { id: "copilot-cli", icon: "githubcopilot", name: "GitHub Copilot CLI", format: "command" },
  { id: "antigravity", icon: "antigravity", name: "Antigravity CLI", format: "command" },
  { id: "opencode", icon: "opencode", name: "OpenCode", format: "json" },
  { id: "windsurf", icon: "windsurf", name: "Windsurf", format: "json" },
  { id: "cline", icon: "cline", name: "Cline", format: "url" },
  { id: "kiro", icon: "kiro", name: "Kiro", format: "json" },
  { id: "openclaw", icon: "openclaw", name: "OpenClaw", format: "json" },
  { id: "devin", icon: "devin", name: "Devin CLI", format: "command" },
] as const;

export type AiClientSetupId = (typeof AI_CLIENT_SETUPS)[number]["id"];

export function getAiClientSetupContent(id: AiClientSetupId): string {
  const url = AI_ACCESS_ENDPOINT;
  switch (id) {
    case "claude-code":
      return `claude mcp add --scope user --transport http stylekit ${url}`;
    case "codex-cli":
      return `codex mcp add stylekit --url ${url}`;
    case "gemini-cli":
      return `gemini mcp add --scope user --transport http stylekit ${url}`;
    case "copilot-cli":
      return `copilot mcp add --transport http stylekit ${url}`;
    case "antigravity":
      return `agy mcp add --type http stylekit ${url}`;
    case "devin":
      return `devin mcp add -s user stylekit ${url}`;
    case "cursor":
    case "kiro":
      return JSON.stringify({ mcpServers: { stylekit: { url } } }, null, 2);
    case "vscode":
      return JSON.stringify({ servers: { stylekit: { type: "http", url } } }, null, 2);
    case "windsurf":
      return JSON.stringify({ mcpServers: { stylekit: { serverUrl: url } } }, null, 2);
    case "opencode":
      return JSON.stringify({ mcp: { stylekit: { type: "remote", url } } }, null, 2);
    case "openclaw":
      return JSON.stringify({ mcp: { servers: { stylekit: { url, transport: "streamable-http" } } } }, null, 2);
    case "http":
    case "chatgpt-web":
    case "claude":
    case "cline":
      return url;
  }
}

/** These destinations always leave review and approval to the user. */
export function getClientSetupLink(id: AiClientSetupId): string | undefined {
  const url = AI_ACCESS_ENDPOINT;
  switch (id) {
    case "cursor": {
      const config = btoa(JSON.stringify({ url }));
      return `cursor://anysphere.cursor-deeplink/mcp/install?name=stylekit&config=${encodeURIComponent(config)}`;
    }
    case "vscode":
      return `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: "stylekit", type: "http", url }))}`;
    case "chatgpt-web":
      return "https://chatgpt.com/plugins";
    case "claude":
      return "https://claude.ai/customize/connectors";
  }
}

export interface AiStyleHandoff {
  slug: string;
  name: string;
  locale: "en" | "zh";
  markdown: string;
}

export interface AiStyleHandoffText {
  instruction: string;
  designDocumentUrl: string;
  designDocumentMarkdown: string | null;
}

/** Point AI clients at this locale's one canonical style document. */
export function buildAiStyleHandoff({
  slug,
  name,
  locale,
  markdown,
}: AiStyleHandoff): AiStyleHandoffText {
  const designDocumentUrl = getCanonicalDesignDocumentUrl(AI_ACCESS_ENDPOINT, slug, locale);
  const instruction = locale === "zh"
    ? `请用 StyleKit 的「${name}」（${slug}）改造当前页面，保留现有功能。按完整风格规范完成适配和验收：${designDocumentUrl}`
    : `Apply the StyleKit ${name} style (${slug}) to this page without changing its behavior. Follow the design guide for project fit and verification: ${designDocumentUrl}`;
  return {
    instruction,
    designDocumentUrl,
    designDocumentMarkdown: markdown.trim() ? markdown : null,
  };
}
