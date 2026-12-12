/** Hosted Streamable HTTP endpoint. Every client uses this same read-only service. */
export const AI_ACCESS_ENDPOINT = "https://www.stylekit.top/mcp";

/** Alternative for clients that only launch a local stdio process. */
export const MCP_NPX_ARGS = ["-y", "stylekit-mcp@latest"] as const;
