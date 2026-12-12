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

describe("AI setup", () => {
  it("shows only the chosen remote configuration and copies the selected command", async () => {
    state.locale = "en";
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<DevelopersPage />);
    const setup = within(screen.getByRole("region", { name: /Choose your client/ }));
    fireEvent.click(setup.getByRole("button", { name: "Codex CLI" }));
    expect(setup.queryByText(/claude mcp add/)).not.toBeInTheDocument();
    fireEvent.click(setup.getByRole("button", { name: "Copy command" }));
    expect(writeText).toHaveBeenCalledWith("codex mcp add stylekit --url https://www.stylekit.top/mcp");
    expect(await setup.findByText("Copied")).toBeVisible();
    fireEvent.click(setup.getByRole("button", { name: "Cursor" }));
    expect(setup.queryByText("Copied")).not.toBeInTheDocument();
    expect(setup.getByRole("link", { name: /Review and add/ })).toHaveAttribute("href", expect.stringMatching(/^cursor:/));
    fireEvent.click(setup.getByRole("button", { name: "VS Code" }));
    expect(setup.getByText(/"servers"/)).toHaveTextContent('"type": "http"');
    expect(setup.queryByText(/"mcpServers"/)).not.toBeInTheDocument();
  });

  it("keeps the failing copy selectable in Chinese and clears it when switching clients", async () => {
    state.locale = "zh";
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    render(<DevelopersPage />);
    fireEvent.click(screen.getByRole("button", { name: "复制命令" }));
    expect(await screen.findByRole("textbox")).toHaveValue("claude mcp add --transport http stylekit https://www.stylekit.top/mcp");
    fireEvent.click(screen.getByRole("button", { name: "ChatGPT" }));
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByText("https://www.stylekit.top/mcp")).toBeVisible();
    expect(screen.getByText(/瀑布流布局/)).toBeVisible();
  });
});
