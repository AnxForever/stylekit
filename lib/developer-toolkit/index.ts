import { MCP_NPX_ARGS } from "@/lib/ai-access";
import { stylesMeta } from "@/lib/styles/meta";
import corePackage from "@/packages/core/package.json";
import cliPackage from "@/packages/cli/package.json";
import mcpPackage from "@/packages/mcp/package.json";
import skillRelease from "@/agent-skills/stylekit/scripts/release-manifest.json";

export type DeveloperToolkitState =
  | "repository-preview"
  | "public-beta"
  | "supported"
  | "stable"
  | "deprecated";

export type DeveloperToolkitCapabilityId =
  | "registry"
  | "core"
  | "cli"
  | "mcp"
  | "agent-skill";

export interface DeveloperToolkitCapability {
  id: DeveloperToolkitCapabilityId;
  state: DeveloperToolkitState;
  publicVersion: string | null;
  repositoryVersion: string | null;
  command: string;
  docsUrl: string;
  verifiedAt: string;
  evidence: string;
  clientConfiguration?: {
    mcpServers: {
      stylekit: {
        command: string;
        args: readonly string[];
      };
    };
  };
}

export interface DeveloperToolkitManifest {
  schemaVersion: 1;
  catalogCount: number;
  capabilities: readonly DeveloperToolkitCapability[];
}

export const developerToolkitManifest = Object.freeze({
  schemaVersion: 1,
  // Read from the registry rather than written down. This field held 146 for
  // two styles' worth of releases: adding a style updates no string, and a
  // number that describes the catalogue should not be able to disagree with it.
  catalogCount: stylesMeta.length,
  capabilities: Object.freeze([
    {
      id: "registry",
      state: "public-beta",
      publicVersion: null,
      repositoryVersion: null,
      command:
        "npx shadcn add https://www.stylekit.top/r/glassmorphism.json",
      docsUrl:
        "https://github.com/AnxForever/stylekit/blob/main/docs/registry.md",
      verifiedAt: "2026-10-02",
      evidence: "Live glassmorphism registry JSON returns registry:theme with 2 CSS variables",
    },
    {
      id: "core",
      state: "public-beta",
      publicVersion: "1.0.0-beta.8",
      repositoryVersion: corePackage.version,
      command: "pnpm add stylekit-core@beta",
      docsUrl:
        "https://github.com/AnxForever/stylekit/tree/main/packages/core#readme",
      verifiedAt: "2026-12-12",
      evidence: "The npm beta channel provides Core with bilingual prompts for SDK integrations.",
    },
    {
      id: "cli",
      state: "public-beta",
      publicVersion: "0.4.0",
      repositoryVersion: cliPackage.version,
      command: 'npx -y stylekit-cli@latest prompt "kanban, drag to reorder"',
      docsUrl:
        "https://github.com/AnxForever/stylekit/tree/main/packages/cli#readme",
      verifiedAt: "2026-12-12",
      evidence: "The optional CLI can generate a prompt without changing the current project.",
    },
    {
      id: "mcp",
      state: "public-beta",
      publicVersion: "0.7.0",
      repositoryVersion: mcpPackage.version,
      command: `npx ${MCP_NPX_ARGS.join(" ")}`,
      docsUrl:
        "https://github.com/AnxForever/stylekit/tree/main/packages/mcp#readme",
      verifiedAt: "2026-12-12",
      evidence: "Clients without remote HTTP support can run the same StyleKit tools via local stdio.",
      clientConfiguration: Object.freeze({
        mcpServers: Object.freeze({
          stylekit: Object.freeze({
            command: "npx",
            args: MCP_NPX_ARGS,
          }),
        }),
      }),
    },
    {
      id: "agent-skill",
      state: "public-beta",
      publicVersion: "0.8.0",
      repositoryVersion: skillRelease.version,
      command: `npx skills@latest add https://github.com/${skillRelease.repository}/tree/${skillRelease.branch}/agent-skills/stylekit`,
      docsUrl: "https://github.com/AnxForever/stylekit/tree/main/agent-skills/stylekit",
      verifiedAt: "2026-10-07",
      evidence: "The standalone release is 0.8.0. The monorepo Skill supports scoped design prompts and nested MCP style briefs.",
    },
  ]),
} satisfies DeveloperToolkitManifest);

const CAPABILITIES_BY_ID = new Map(
  developerToolkitManifest.capabilities.map((capability) => [
    capability.id,
    capability,
  ]),
);

export function listDeveloperToolkitCapabilities(): readonly DeveloperToolkitCapability[] {
  return developerToolkitManifest.capabilities;
}

export function getDeveloperToolkitCapability(
  id: DeveloperToolkitCapabilityId,
): DeveloperToolkitCapability {
  const capability = CAPABILITIES_BY_ID.get(id);
  if (capability) return capability;

  throw new Error(`Unknown Developer Toolkit capability: ${String(id)}`);
}

export function getDeveloperToolkitSetupSnippet(
  id: DeveloperToolkitCapabilityId,
): { format: "bash" | "json"; content: string } {
  const capability = getDeveloperToolkitCapability(id);

  if (capability.clientConfiguration) {
    return {
      format: "json",
      content: JSON.stringify(capability.clientConfiguration, null, 2),
    };
  }

  return { format: "bash", content: capability.command };
}
