import { describe, expect, it } from "vitest";
import { ean13, modules } from "@/app/styles/woven-label/showcase/barcode";
import { BLEND, CARE_DEFAULT, composition, total, warnings } from "@/app/styles/woven-label/showcase/care";
import { FOLDS, rollRadius, tapeLength } from "@/app/styles/woven-label/showcase/order";
import { longestFloat, WEAVES } from "@/app/styles/woven-label/showcase/weaves";

describe("Woven Label workshop", () => {
  it("draws each weave with its own float length", () => {
    const floats = Object.fromEntries(WEAVES.map((weave) => [weave.id, longestFloat(weave)]));
    expect(floats).toEqual({ plain: 1, twill: 2, denim: 3, herringbone: 2, satin: 7, hopsack: 2, oxford: 1, houndstooth: 2 });
  });

  it("lists fibres by share and starts from a complete blend", () => {
    expect(total(BLEND)).toBe(100);
    expect(composition({ ...BLEND, cotton: 20, polyester: 78 }).map(({ id }) => id)).toEqual(["polyester", "cotton", "elastane"]);
  });

  it("warns about care that harms a fibre in the blend", () => {
    expect(warnings(BLEND, CARE_DEFAULT)).toEqual([]);
    expect(warnings(BLEND, { ...CARE_DEFAULT, iron: "high", bleach: "any" })).toHaveLength(2);
    expect(warnings({ ...BLEND, cotton: 0, wool: 98 }, { ...CARE_DEFAULT, wash: "40" })).toHaveLength(1);
    expect(warnings({ ...BLEND, cotton: 100, elastane: 0 }, { ...CARE_DEFAULT, wash: "60", iron: "high", bleach: "any" })).toEqual([]);
  });

  it("encodes EAN-13", () => {
    expect(ean13("400638133393")).toBe("4006381333931");
    const bars = modules("4006381333931");
    expect(bars).toHaveLength(95);
    expect(bars.slice(0, 10)).toBe("1010001101");
    expect(bars.slice(45, 50)).toBe("01010");
    expect(bars.slice(-10)).toBe("1100110101");
  });

  it("works out tape and roll size", () => {
    expect(tapeLength(1000, FOLDS[1])).toBe(64);
    expect(rollRadius(0)).toBe(20);
    expect(rollRadius(64)).toBeCloseTo(86.8, 1);
  });
});
