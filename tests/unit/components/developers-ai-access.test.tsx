// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import DevelopersPage from "@/app/developers/page";
import { translations, type Locale, type TranslationKey } from "@/lib/i18n/translations";

const state = vi.hoisted(() => ({ locale: "en" as Locale }));
vi.mock("@/components/layout/header", () => ({ Header: () => null }));
vi.mock("@/components/layout/footer", () => ({ Footer: () => null }));
vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ locale: state.locale, t: (key: TranslationKey) => translations[state.locale][key] }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("StyleKit connection guide", () => {
  it("uses icon-only choices and copies the active client’s global command", async () => {
    state.locale = "en";
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<DevelopersPage />);
    const group = screen.getByRole("group", { name: "Choose an agent" });
    expect(group.textContent).toBe("");
    for (const option of within(group).getAllByRole("button")) expect(option).toHaveAccessibleName();
    fireEvent.click(within(group).getByRole("button", { name: "Codex CLI" }));
    fireEvent.click(screen.getByRole("button", { name: "Copy command" }));
    expect(writeText).toHaveBeenCalledWith("codex mcp add stylekit --url https://www.stylekit.top/mcp");
    expect(await screen.findByRole("status")).toHaveTextContent("Copied");
    fireEvent.click(within(group).getByRole("button", { name: "Cursor" }));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open and review" })).toHaveAttribute("href", expect.stringMatching(/^cursor:/));
    const more = within(group).getByRole("button", { name: "More agents" });
    expect(within(group).queryByRole("button", { name: "VS Code" })).not.toBeInTheDocument();
    fireEvent.click(more);
    const choices = within(await screen.findByRole("dialog", { name: "More agents" }));
    fireEvent.click(choices.getByRole("button", { name: "VS Code" }));
    expect(more).toHaveAttribute("aria-expanded", "false");
    expect(within(group).getByRole("button", { name: "VS Code", pressed: true })).toBeVisible();
    expect(screen.getByRole("link", { name: "Open and review" })).toHaveAttribute("href", expect.stringMatching(/^vscode:/));
    expect(screen.getByText(/"servers"/)).toHaveTextContent('"type": "http"');
    expect(screen.queryByText(/codex mcp add/)).not.toBeInTheDocument();
    fireEvent.click(more);
    const reopened = await screen.findByRole("dialog", { name: "More agents" });
    expect(within(reopened).getByRole("button", { name: "Cursor" })).toBeVisible();
    fireEvent.keyDown(reopened, { key: "Escape" });
    expect(more).toHaveAttribute("aria-expanded", "false");
    expect(within(group).getByRole("button", { name: "VS Code", pressed: true })).toBeVisible();
  });

  it("provides the same public URL to unlisted clients and web connectors", async () => {
    state.locale = "zh";
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    render(<DevelopersPage />);
    const endpoint = "https://www.stylekit.top/mcp";
    fireEvent.click(screen.getByRole("button", { name: "复制地址" }));
    expect(await screen.findByRole("textbox")).toHaveValue(endpoint);
    fireEvent.click(screen.getByRole("button", { name: "更多 Agent" }));
    fireEvent.click(screen.getByRole("button", { name: "ChatGPT" }));
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "打开连接设置" })).toHaveAttribute("href", "https://chatgpt.com/plugins");
    expect(screen.getByText(endpoint)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "通用 MCP" }));
    expect(screen.getByText(/Streamable HTTP/)).toBeVisible();
    expect(screen.getByText(/瀑布流布局/)).toBeVisible();
  });
});
