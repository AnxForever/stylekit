import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { DevelopersContent } from "@/components/developers/developers-content";
import { getDeveloperToolkitCapability, getDeveloperToolkitSetupSnippet } from "@/lib/developer-toolkit";

const alternatives = (["mcp", "cli", "agent-skill", "registry", "core"] as const).map((id) => ({
  id,
  name: { mcp: "MCP · stdio", cli: "CLI", "agent-skill": "Agent Skill", registry: "shadcn", core: "Core SDK" }[id],
  content: getDeveloperToolkitSetupSnippet(id).content,
  docsUrl: getDeveloperToolkitCapability(id).docsUrl,
}));

export const metadata: Metadata = {
  title: "StyleKit for Developers",
  description:
    "Connect StyleKit to your AI client with MCP or use the CLI and Agent Skill to work with layouts, animations, interactions and visual styles.",
};

export default function DevelopersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <DevelopersContent alternatives={alternatives} />
      <Footer />
    </div>
  );
}
