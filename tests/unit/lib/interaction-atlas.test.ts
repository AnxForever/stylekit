import { describe, expect, it } from "vitest";
import ts from "typescript";
import { interactionGroups } from "@/lib/animations/interaction-atlas";
import { loaders } from "@/lib/animations/ui-moments/catalog";
import { motifs } from "@/lib/animations/ui-moments/motifs";
import { loaderSnippet } from "@/lib/animations/ui-moments/snippets";
import { getAnimationBySlug } from "@/lib/animations";
import { buildDesignPrompt } from "@/lib/prompts/design";
import { getPublicAsset } from "@/packages/core/src/assets";

describe("interaction atlas", () => {
  it("resolves the displayed names in either language, without an unrelated method", () => {
    for (const { items } of interactionGroups) {
      for (const item of items) {
        for (const locale of ["zh", "en"] as const) {
          const query = item[locale].name;
          const result = buildDesignPrompt({ query, locale });
          if ("error" in result) throw new Error(query + ": " + result.error);
          expect(result.methods.map((method) => method.id), query).toEqual([item.id]);
        }
        if (item.hasCode) expect(getAnimationBySlug(item.id)?.codeSnippets[0].code).toBeTruthy();
      }
    }
  });

  it("exports the current physical settings, reduced-motion rule and license without unresolved templates", () => {
    for (const { slug } of loaders) {
      const code = loaderSnippet(motifs[slug], { seconds: 3.25, size: 105, color: "#256789" });
      expect(code).toContain("3.25s");
      expect(code).toContain("105px");
      expect(code).toContain("#256789");
      expect(code).toContain("prefers-reduced-motion: reduce");
      expect(code).not.toContain("${");
      const parsed = ts.transpileModule(code, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX }, fileName: "Loader.tsx", reportDiagnostics: true });
      expect(parsed.diagnostics, slug).toEqual([]);
      const asset = getPublicAsset("animation", slug);
      expect(asset?.attribution).toMatchObject({ source: "UI Moments", license: "MIT" });
      expect(asset?.code?.[0]).toContain("Copyright (c) 2026 guanmo-ai");
    }
  });
});
