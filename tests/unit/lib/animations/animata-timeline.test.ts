import { describe, expect, it } from "vitest";
import { animatedTimeline, computeTimelineDelays } from "@/lib/animations/animated-timeline";
import { cardSpread } from "@/lib/animations/card-spread";

const ANIMATA_MIT_LICENSE = `MIT License

Copyright (c) Animata

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

describe("Animata copied snippets", () => {
  it("includes the copyright and complete MIT permission notice", () => {
    for (const animation of [cardSpread, animatedTimeline]) {
      expect(animation.codeSnippets[0]?.code, animation.slug).toContain(ANIMATA_MIT_LICENSE);
    }
  });
});

describe("computeTimelineDelays", () => {
  it("starts with no active item or transition delays", () => {
    expect(computeTimelineDelays(0, null, null)).toEqual({ dotDelay: 0, lineDelay: 0 });
    expect(computeTimelineDelays(3, null, null)).toEqual({ dotDelay: 0, lineDelay: 0 });
  });

  it("cascades forward from the top when the initial frontier appears", () => {
    expect(computeTimelineDelays(0, 2, null)).toEqual({ dotDelay: 0, lineDelay: 40 });
    expect(computeTimelineDelays(1, 2, null)).toEqual({ dotDelay: 80, lineDelay: 120 });
    expect(computeTimelineDelays(2, 2, null)).toEqual({ dotDelay: 160, lineDelay: 200 });
  });

  it("extends only beyond the previous frontier", () => {
    expect(computeTimelineDelays(0, 3, 1)).toEqual({ dotDelay: 0, lineDelay: 0 });
    expect(computeTimelineDelays(1, 3, 1)).toEqual({ dotDelay: 0, lineDelay: 0 });
    expect(computeTimelineDelays(2, 3, 1)).toEqual({ dotDelay: 80, lineDelay: 120 });
    expect(computeTimelineDelays(3, 3, 1)).toEqual({ dotDelay: 160, lineDelay: 200 });
  });

  it("retracts from the bottom toward the new frontier", () => {
    expect(computeTimelineDelays(3, 1, 3)).toEqual({ dotDelay: 0, lineDelay: 0 });
    expect(computeTimelineDelays(2, 1, 3)).toEqual({ dotDelay: 80, lineDelay: 40 });
    expect(computeTimelineDelays(1, 1, 3)).toEqual({ dotDelay: 0, lineDelay: 120 });
    expect(computeTimelineDelays(0, 1, 3)).toEqual({ dotDelay: 0, lineDelay: 0 });
  });

  it("collapses every item in reverse when the active item clears", () => {
    expect(computeTimelineDelays(2, null, 2)).toEqual({ dotDelay: 0, lineDelay: 0 });
    expect(computeTimelineDelays(1, null, 2)).toEqual({ dotDelay: 80, lineDelay: 40 });
    expect(computeTimelineDelays(0, null, 2)).toEqual({ dotDelay: 160, lineDelay: 120 });
  });
});
