// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ConnectAiButton } from "@/components/ai/connect-ai-button";
import { translations, type Locale, type TranslationKey } from "@/lib/i18n/translations";

const state = vi.hoisted(() => ({ locale: "en" as Locale, trackEvent: vi.fn() }));
vi.mock("@/lib/analytics/events", () => ({ trackEvent: state.trackEvent }));
vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({
    locale: state.locale,
    t: (key: TranslationKey) => translations[state.locale][key],
  }),
}));

const writeText = vi.fn<(text: string) => Promise<void>>();
beforeEach(() => {
  state.locale = "en";
  state.trackEvent.mockClear();
  writeText.mockReset().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("one StyleKit connection", () => {
  it("offers a single remote URL without displaying a vendor list or a package install", async () => {
    render(<ConnectAiButton />);
    fireEvent.click(screen.getByRole("button", { name: "Connect StyleKit" }));
    const dialog = within(await screen.findByRole("dialog"));
    const picker = dialog.getByRole("group", { name: "Choose an agent" });
    expect(picker.textContent).toBe("");
    expect(within(picker).getAllByRole("button", { pressed: false })).toHaveLength(3);
    expect(within(picker).getByRole("button", { name: "More agents" })).toHaveAttribute("aria-expanded", "false");
    expect(within(picker).getByRole("button", { name: "Universal MCP", pressed: true })).toBeVisible();
    expect(dialog.queryByText(/npx |npm install/)).not.toBeInTheDocument();
    fireEvent.click(dialog.getByRole("button", { name: "Copy URL" }));
    expect(writeText).toHaveBeenCalledWith("https://www.stylekit.top/mcp");
    expect(await dialog.findByRole("status")).toHaveTextContent("Copied");
    expect(state.trackEvent).toHaveBeenCalledWith("cta_click", { label: "connect_ai", location: "home_hero" });
  });

  it("keeps the matching command selectable if copy fails and discards it when switching", async () => {
    writeText.mockRejectedValueOnce(new Error("clipboard unavailable"));
    render(<ConnectAiButton />);
    fireEvent.click(screen.getByRole("button", { name: "Connect StyleKit" }));
    const dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(dialog.getByRole("button", { name: "Claude Code" }));
    fireEvent.click(dialog.getByRole("button", { name: "Copy command" }));
    expect(await dialog.findByRole("status")).toHaveTextContent("Clipboard access failed");
    const fallback = dialog.getByRole("textbox", { name: "Code to copy manually" }) as HTMLTextAreaElement;
    expect(fallback.value).toContain("claude mcp add --scope user --transport http stylekit https://www.stylekit.top/mcp");
    fallback.focus();
    expect(fallback.selectionStart).toBe(0);
    expect(fallback.selectionEnd).toBe(fallback.value.length);
    fireEvent.click(dialog.getByRole("button", { name: "Codex CLI" }));
    expect(dialog.queryByRole("textbox")).not.toBeInTheDocument();
    expect(dialog.queryByRole("status")).not.toBeInTheDocument();
  });

  it("hands off a style without making a returning user reconfigure the agent", async () => {
    const style = { slug: "editorial", name: "Editorial", locale: "en" as const, markdown: "# Private design.md" };
    render(<ConnectAiButton styleContext={style} />);
    fireEvent.click(screen.getByRole("button", { name: "Use in agent" }));
    const dialog = within(await screen.findByRole("dialog"));
    expect(dialog.getByRole("heading", { name: "Editorial" })).toBeVisible();
    expect(dialog.getByText("First time? Connect StyleKit").closest("details")).not.toHaveAttribute("open");
    fireEvent.click(dialog.getByRole("button", { name: "Copy for agent" }));
    const text = writeText.mock.calls[0][0];
    expect(text).toContain("editorial");
    expect(text).toContain("/api/design/editorial/design.md?locale=en");
    expect(text).not.toContain(style.markdown);
    expect(text).not.toMatch(/npx |mcp add/);
    fireEvent.click(dialog.getByText("First time? Connect StyleKit"));
    expect(dialog.getByRole("button", { name: "Cursor" })).toBeVisible();
  });

  it("copies just the selected animation as a Chinese chat request", async () => {
    state.locale = "zh";
    render(<ConnectAiButton animation={{ name: "悬停上浮", slug: "hover-lift" }} />);
    fireEvent.click(screen.getByRole("button", { name: "在 Agent 中使用" }));
    const dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(dialog.getByRole("button", { name: "复制给 Agent" }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("悬停上浮」（hover-lift）"));
    expect(writeText.mock.calls[0][0]).not.toMatch(/install|mcp add|npx |安装/);
  });

  it("returns keyboard focus to the trigger on Escape", async () => {
    render(<ConnectAiButton />);
    const trigger = screen.getByRole("button", { name: "Connect StyleKit" });
    trigger.focus();
    fireEvent.click(trigger);
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).queryByRole("tooltip")).not.toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });
});
