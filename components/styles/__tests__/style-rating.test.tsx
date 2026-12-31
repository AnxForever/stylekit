// @vitest-environment happy-dom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { StyleRating } from "../style-rating";

vi.mock("@/lib/swr", () => ({ useStyleRating: () => ({ mutate: vi.fn() }) }));
vi.mock("@/lib/auth/use-user", () => ({ useUser: () => ({ user: { id: "creator" } }) }));
vi.mock("next/navigation", () => ({ usePathname: () => "/zh/styles/aurora" }));
vi.mock("@/lib/i18n/context", () => ({
  useI18n: () => ({ locale: "zh", t: (key: string) => key }),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  [429, "评分操作过于频繁"],
  [503, "评分服务暂不可用"],
  [500, "评分提交失败"],
] as const)("localizes rating error %i", async (status, message) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ error: "Try again later." }, { status })));
  render(<StyleRating slug="aurora" />);
  fireEvent.click(screen.getByRole("button", { name: "评 5 星" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(message);
});
