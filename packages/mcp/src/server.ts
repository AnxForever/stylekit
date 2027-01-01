import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { RemoteOptions } from "stylekit-core/discovery";
import { registerStyleKitTools } from "./tools.js";

const instructions = [
  "Use stylekit_search_styles to find a style slug. Prefer stylekit_get_style for its profile, tokens, component recipe or implementation brief.",
  "Use stylekit_list_assets to find a kind/id pair, then stylekit_get_asset for an individual asset or template. For templates, start with listFiles: true and then request a listed file. Follow data.fileSelection.nextOffset as fileOffset for more chunks.",
  "Use stylekit_design_prompt for layout, motion and interaction guidance. Check generated code with stylekit_lint_code.",
  "For paginated searches, lists and prompt browsing, keep the same filters and pass nextOffset as offset while hasMore is true. source identifies live or bundled data. Check fallbackReason when present.",
].join("\n");

export function createStyleKitServer(version: string, remoteOptions: RemoteOptions) {
  const server = new McpServer({ name: "stylekit-mcp-server", version }, { instructions });
  registerStyleKitTools(server, remoteOptions);
  return server;
}
