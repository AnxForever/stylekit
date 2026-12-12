import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { DevelopersContent } from "@/components/developers/developers-content";
import { getDeveloperToolkitCapability, getDeveloperToolkitSetupSnippet } from "@/lib/developer-toolkit";

const resources = (["mcp", "cli", "agent-skill", "registry", "core"] as const).map((id) => ({
  name: { mcp: "MCP · stdio", cli: "CLI", "agent-skill": "Agent Skill", registry: "shadcn", core: "Core SDK" }[id],
  docsUrl: getDeveloperToolkitCapability(id).docsUrl,
}));

export const metadata: Metadata = {
  title: "StyleKit MCP Setup for AI Coding Agents",
  description: "One MCP connection for design styles, responsive layouts, animations and interactions. No separate installs or API key.",
};

export default function DevelopersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <DevelopersContent localConfig={getDeveloperToolkitSetupSnippet("mcp").content} resources={resources} />
      <Footer />
    </div>
  );
}
