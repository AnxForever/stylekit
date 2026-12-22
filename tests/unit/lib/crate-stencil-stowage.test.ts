import { describe, expect, it } from "vitest";
import { CASES, MORNING_LOAD } from "@/app/styles/crate-stencil/showcase/consignment";
import { balance, EMPTY, isCovered, plan, refuse, type Freight } from "@/app/styles/crate-stencil/showcase/stowage";

const light: Freight = { number: 1, gross: 30, handling: [] };
const heavy: Freight = { number: 2, gross: 60, handling: [] };
const fragile: Freight = { number: 3, gross: 80, handling: ["fragile"] };
const slung: Freight = { number: 4, gross: 20, handling: ["sling"] };
const freight = [light, heavy, fragile, slung];
const floor = (number: number) => [number, ...EMPTY.slice(1)];

describe("Crate Stencil container loading", () => {
  it("explains every refusal", () => {
    expect(refuse(floor(2), freight, light, 0)).toBe("taken");
    expect(refuse(EMPTY, freight, light, 4)).toBe("floating");
    expect(refuse(floor(3), freight, light, 4)).toBe("fragile-below");
    expect(refuse(floor(1), freight, heavy, 4)).toBe("heavier-above");
    expect(refuse(floor(2), freight, slung, 4)).toBe("floor-only");
    expect(refuse(floor(2), freight, light, 4)).toBeNull();
  });

  it("starts from a load that follows its own rules", () => {
    const below = CASES.find(({ number }) => number === MORNING_LOAD[0])!;
    const above = CASES.find(({ number }) => number === MORNING_LOAD[4])!;
    expect(refuse(floor(below.number), CASES, above, 4)).toBeNull();
    expect(isCovered(MORNING_LOAD, 0)).toBe(true);
  });

  it("stows the whole consignment within the rules and nearly level", () => {
    const load = plan(CASES);
    expect(load.filter((number) => number !== null).sort()).toEqual([1, 2, 3, 4, 5, 6]);
    load.forEach((number, place) => {
      if (number === null) return;
      const without = load.map((other, i) => (i === place ? null : other));
      expect(refuse(without, CASES, CASES[number - 1], place)).toBeNull();
    });
    const { front, doors } = balance(load, CASES);
    expect(front + doors).toBe(305);
    expect(Math.abs(front - doors)).toBeLessThanOrEqual(1);
  });

  it("puts floor-only cases underneath others of the same weight", () => {
    const even = CASES.map(({ number }) => ({ number, gross: 50, handling: number > 2 ? ["sling" as const] : [] }));
    expect(plan(even).filter((number) => number !== null)).toHaveLength(6);
  });

  it("leaves out what the rules cannot place", () => {
    const allFragile = CASES.map((item) => ({ ...item, handling: ["fragile" as const] }));
    expect(plan(allFragile).filter((number) => number !== null)).toHaveLength(4);
  });
});
