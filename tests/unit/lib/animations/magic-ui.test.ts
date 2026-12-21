import { describe, expect, it } from "vitest";
import { animatedBeam, buildQuadraticPath } from "@/lib/animations/animated-beam";
import {
  addNotificationToWindow,
  animatedList,
  getNotificationWindow,
  MAX_VISIBLE_NOTIFICATIONS,
} from "@/lib/animations/animated-list";

const MIT_PERMISSION_NOTICE = `Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

describe("animated beam path", () => {
  const start = { x: 10, y: 80 };
  const end = { x: 110, y: 40 };

  it("places the quadratic control point above the source for positive curvature", () => {
    expect(buildQuadraticPath(start, end, 30)).toBe("M 10,80 Q 60,50 110,40");
  });

  it("supports negative and zero curvature", () => {
    expect(buildQuadraticPath(start, end, -30)).toBe("M 10,80 Q 60,110 110,40");
    expect(buildQuadraticPath(start, end)).toBe("M 10,80 Q 60,80 110,40");
  });

  it("reverses travel without changing the curve geometry", () => {
    expect(buildQuadraticPath(start, end, 30, true)).toBe("M 110,40 Q 60,50 10,80");
  });
});

describe("animated list windows", () => {
  const item = (id: number) => ({ id });

  it("returns an empty window for empty input", () => {
    expect(getNotificationWindow([], 3)).toEqual([]);
    expect(addNotificationToWindow([], item(1), 3)).toEqual([item(1)]);
  });

  it("preserves a single item and inserts the next item first", () => {
    const original = [item(1)];
    expect(getNotificationWindow(original, 3)).toEqual(original);
    expect(addNotificationToWindow(original, item(2), 3)).toEqual([item(2), item(1)]);
    expect(original).toEqual([item(1)]);
  });

  it("drops only the oldest item when the default window is full", () => {
    const original = [4, 3, 2, 1].map(item);
    const next = addNotificationToWindow(original, item(5));

    expect(MAX_VISIBLE_NOTIFICATIONS).toBe(4);
    expect(next).toEqual([5, 4, 3, 2].map(item));
    expect(next[1]).toBe(original[0]);
    expect(original).toEqual([4, 3, 2, 1].map(item));
  });

  it("honors smaller and zero-sized windows", () => {
    expect(getNotificationWindow([3, 2, 1].map(item), 2)).toEqual([3, 2].map(item));
    expect(addNotificationToWindow([item(1)], item(2), 0)).toEqual([]);
  });
});

describe("Magic UI copied snippet licensing", () => {
  for (const animation of [animatedBeam, animatedList]) {
    it(`${animation.slug} includes the copyright and complete MIT notice`, () => {
      const code = animation.codeSnippets[0].code;
      expect(code).toContain("MIT License");
      expect(code).toContain("Copyright (c) Magic UI");
      expect(code).toContain(MIT_PERMISSION_NOTICE);
    });
  }
});
