/** @vitest-environment jsdom */

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AnchorHTMLAttributes } from "react";
import { CodeBlock } from "@/components/style-preview/code-block";
import { AnimationCodeTabs } from "@/components/animations/animation-code-tabs";
import { AnimationCard } from "@/components/animations/animation-card";
import { animationsMeta } from "@/lib/animations/meta";
import { getAnimationBySlug } from "@/lib/animations";
import { trackEvent } from "@/lib/analytics/events";

const { writeTextMock } = vi.hoisted(() => ({ writeTextMock: vi.fn() }));

vi.mock("@/lib/analytics/events", () => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ locale: "en", t: (key: string) => key }),
}));
vi.mock("@/components/i18n/localized-link", () => ({
  LocalizedLink: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
}));
vi.mock("@/components/kit/add-to-kit-button", () => ({
  AddToKitButton: () => null,
}));
vi.mock("@/components/animations/mini-preview", () => ({
  MiniPreview: () => null,
  MiniPreviewStyles: () => null,
}));

beforeEach(() => {
  writeTextMock.mockReset();
  vi.mocked(trackEvent).mockReset();
  Object.defineProperty(window.navigator, "clipboard", {
    configurable: true,
    value: { writeText: writeTextMock },
  });
});

afterEach(cleanup);

describe("catalog clipboard feedback", () => {
  it("does not report or track style code success when clipboard access fails", async () => {
    writeTextMock.mockRejectedValue(new Error("denied"));
    const onCopySuccess = vi.fn();
    render(<CodeBlock code="const answer = 42;" slug="editorial" onCopySuccess={onCopySuccess} />);

    fireEvent.click(screen.getByRole("button", { name: "export.copyCode" }));

    const field = await screen.findByRole("textbox", { name: "Code to copy manually" });
    expect((field as HTMLTextAreaElement).value).toBe("const answer = 42;");
    expect(screen.getByRole("button", { name: "export.copyCode" })).toBeTruthy();
    expect(trackEvent).not.toHaveBeenCalled();
    expect(onCopySuccess).not.toHaveBeenCalled();
  });

  it("tracks style code only after a confirmed copy", async () => {
    writeTextMock.mockResolvedValue(undefined);
    render(<CodeBlock code="const answer = 42;" slug="editorial" />);

    fireEvent.click(screen.getByRole("button", { name: "export.copyCode" }));

    expect(await screen.findByRole("button", { name: "export.copied" })).toBeTruthy();
    expect(trackEvent).toHaveBeenCalledWith("code_copy", { slug: "editorial", language: "tsx" });
  });

  it("offers the active animation snippet for manual copying after failure", async () => {
    writeTextMock.mockRejectedValue(new Error("denied"));
    render(<AnimationCodeTabs snippets={[{ label: "React + CSS", language: "tsx", code: "export const Demo = () => null;" }]} />);

    fireEvent.click(screen.getByRole("button", { name: "animations.copyCode" }));

    const field = await screen.findByRole("textbox", { name: "Code to copy manually" });
    expect((field as HTMLTextAreaElement).value).toBe("export const Demo = () => null;");
    expect(screen.getByRole("button", { name: "animations.copyCode" })).toBeTruthy();
  });

  it("keeps animation card copy honest after the definition loads", async () => {
    writeTextMock.mockRejectedValue(new Error("denied"));
    const animation = animationsMeta.find((item) => item.slug === "fade-in-up");
    expect(animation).toBeDefined();
    const full = getAnimationBySlug("fade-in-up");
    const snippet = full?.codeSnippets.find((item) => item.language === "css") ?? full?.codeSnippets[0];
    render(<AnimationCard animation={animation!} />);

    fireEvent.click(screen.getByRole("button", { name: "animations.copyCode - Fade In Up" }));

    const field = await screen.findByRole("textbox", { name: "Code to copy manually" });
    expect((field as HTMLTextAreaElement).value).toBe(snippet?.code);
    expect(screen.getByRole("button", { name: "animations.copyCode - Fade In Up" })).toBeTruthy();
  });
});
