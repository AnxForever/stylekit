import { beforeEach, expect, it, vi } from "vitest";
import { POST } from "../route";

const mocks = vi.hoisted(() => ({ allowed: true, createTransport: vi.fn() }));
vi.mock("nodemailer", () => ({ default: { createTransport: mocks.createTransport } }));
vi.mock("@/lib/security/rate-limit", () => ({
  checkRateLimit: () => ({ allowed: mocks.allowed }),
  createRateLimitHeaders: () => ({}),
  getRequestClientKey: () => "test",
}));
beforeEach(() => {
  mocks.allowed = true;
  mocks.createTransport.mockClear();
});

it.each([
  [{ message: " ", email: "" }, "MESSAGE_REQUIRED"],
  [{ message: "hello", email: "me@qq" }, "INVALID_EMAIL"],
  [{ message: "a".repeat(5001) }, "MESSAGE_TOO_LONG"],
  [{ message: "hello", contact: "a".repeat(201) }, "CONTACT_TOO_LONG"],
] as const)("returns a field-specific feedback validation code", async (body, code) => {
  const response = await POST(new Request("https://example.test/api/feedback", {
    method: "POST", body: JSON.stringify(body),
  }));
  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({ success: false, code });
  expect(mocks.createTransport).not.toHaveBeenCalled();
});

it("returns the rate limit code before sending mail", async () => {
  mocks.allowed = false;
  const response = await POST(new Request("https://example.test/api/feedback", { method: "POST" }));
  expect(response.status).toBe(429);
  expect(await response.json()).toMatchObject({ success: false, code: "RATE_LIMITED" });
  expect(mocks.createTransport).not.toHaveBeenCalled();
});
