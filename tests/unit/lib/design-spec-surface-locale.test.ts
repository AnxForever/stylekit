import { describe, expect, it } from "vitest";
import { renderDesignMd, renderDtcg } from "@/lib/design-spec";
import { listDesignSpecs } from "@/lib/design-spec/registry";

describe("surface purpose translations", () => {
  it("renders every published purpose in the requested language", () => {
    for (const spec of listDesignSpecs()) {
      if (!spec.surfaces.length) continue;
      for (const locale of ["zh", "en"] as const) {
        const section = renderDesignMd(spec, { locale }).split("## Surfaces\n")[1]?.split("\n## ")[0];
        const rows = section?.trim().split("\n").slice(2) ?? [];
        expect(rows, spec.slug).toHaveLength(spec.surfaces.length);
        for (const row of rows) {
          const purpose = row.split("|").at(-2)?.trim() ?? "";
          expect(purpose, spec.slug).not.toBe("");
          expect(/\p{Script=Han}/u.test(purpose), spec.slug + " " + purpose).toBe(locale === "zh");
        }
      }
      const { surface } = JSON.parse(renderDtcg(spec));
      expect(JSON.stringify(surface), spec.slug).not.toMatch(/\p{Script=Han}/u);
    }
  });
});
