// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { StylePreviewComponents } from "@/components/style-preview/types";

const { useI18nMock } = vi.hoisted(() => ({ useI18nMock: vi.fn() }));

vi.mock("@/lib/i18n/context", () => ({ useI18n: useI18nMock }));

// Real previews can load web fonts, which holds back the render in a test DOM.
vi.mock("@/components/style-preview/delivery", () => ({
  loadStylePreview: async (): Promise<StylePreviewComponents> => ({
    button: (context) => `button in ${context?.locale}`,
    card: (context) => `card in ${context?.locale}`,
    input: (context) => `input in ${context?.locale}`,
  }),
}));

import { StylePreviewSwitcher } from "@/components/style-preview-switcher";

describe("style preview switcher", () => {
  afterEach(cleanup);

  it.each([
    { locale: "zh", option: "箱唛" },
    { locale: "en", option: "Crate Stencil" },
  ])("renders every sample in the page language ($locale)", async ({ locale, option }) => {
    useI18nMock.mockReturnValue({ t: (key: string) => key, locale, setLocale: vi.fn() });
    render(<StylePreviewSwitcher />);

    fireEvent.click(screen.getByRole("button", { name: "previewSwitcher.title" }));
    fireEvent.click(screen.getByRole("option", { name: option }));

    for (const kind of ["button", "card", "input"]) {
      expect(await screen.findByText(`${kind} in ${locale}`)).toBeInTheDocument();
    }
  });
});
