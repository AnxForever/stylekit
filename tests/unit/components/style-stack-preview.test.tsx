// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StyleStackPreview } from "@/components/styles/style-stack-preview";
import {
  LAYOUT_STRUCTURE_BY_SLUG,
  getLayoutStructure,
} from "@/lib/styles/layout-preview";
import type { StackPreviewTokens } from "@/lib/styles/stack-preview";

const tokens: StackPreviewTokens = {
  surface: "bg-white",
  surfaceAlt: "bg-zinc-900",
  surfaceInk: "text-white",
  ink: "text-zinc-900",
  inkMuted: "text-zinc-500",
  border: "border border-zinc-900",
  borderColor: "border-zinc-900",
  radius: "rounded-none",
  shadow: "shadow-sm",
  heading: "font-black tracking-tight",
  body: "font-sans",
  button: "rounded-none",
  primaryHex: "#111111",
  secondaryHex: "#ffffff",
  accentHex: "#ff006e",
  accentInk: "#ffffff",
};

describe("StyleStackPreview", () => {
  it.each(Object.keys(LAYOUT_STRUCTURE_BY_SLUG))(
    "renders the %s structure",
    (layoutSlug) => {
      const { container, unmount } = render(
        <StyleStackPreview
          styleName="新野兽派"
          styleNameEn="Neo-Brutalist"
          cover="/styles/neo-brutalist.svg"
          tokens={tokens}
          layoutSlug={layoutSlug}
          packId="restrained"
          locale="zh"
        />,
      );

      expect(container.querySelector(".stack-preview")).toHaveAttribute(
        "data-layout",
        getLayoutStructure(layoutSlug),
      );
      unmount();
    },
  );

  it("marks the selected motion pack", () => {
    const { container } = render(
      <StyleStackPreview
        styleName="新野兽派"
        styleNameEn="Neo-Brutalist"
        cover="/styles/neo-brutalist.svg"
        tokens={tokens}
        layoutSlug="split-screen"
        packId="expressive"
        locale="zh"
      />,
    );

    expect(container.querySelector(".stack-preview")).toHaveAttribute(
      "data-motion",
      "expressive",
    );
  });
});
