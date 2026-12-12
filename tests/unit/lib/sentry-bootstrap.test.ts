// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { initMock, captureExceptionMock, captureMessageMock } = vi.hoisted(() => ({
  initMock: vi.fn(),
  captureExceptionMock: vi.fn(),
  captureMessageMock: vi.fn(),
}));

vi.mock("@sentry/nextjs", () => ({
  init: initMock,
  captureException: captureExceptionMock,
  captureMessage: captureMessageMock,
}));

// The bootstrap module has import-time side effects keyed on NODE_ENV, so each
// case re-evaluates it under a fresh module registry.
async function loadConfig() {
  vi.resetModules();
  await import("../../../sentry.client.config");
}

describe("sentry client bootstrap", () => {
  const originalNodeEnv = process.env.NODE_ENV;
  const originalDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

  beforeEach(() => {
    vi.useFakeTimers();
    initMock.mockReset();
    captureExceptionMock.mockReset();
    captureMessageMock.mockReset();
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_SENTRY_DSN = "https://example@sentry.test/1";
  });

  afterEach(() => {
    vi.useRealTimers();
    process.env.NODE_ENV = originalNodeEnv;
    if (originalDsn === undefined) delete process.env.NEXT_PUBLIC_SENTRY_DSN;
    else process.env.NEXT_PUBLIC_SENTRY_DSN = originalDsn;
  });

  it("initialises after load, not during module evaluation", async () => {
    await loadConfig();
    expect(initMock).not.toHaveBeenCalled();

    window.dispatchEvent(new Event("load"));
    await vi.advanceTimersByTimeAsync(3_000);
    await vi.waitFor(() => expect(initMock).toHaveBeenCalledTimes(1));
  });

  it("replays errors raised before the SDK boots", async () => {
    await loadConfig();
    const boom = new Error("boom");
    window.dispatchEvent(new ErrorEvent("error", { error: boom, message: "boom" }));

    window.dispatchEvent(new Event("load"));
    await vi.advanceTimersByTimeAsync(3_000);

    await vi.waitFor(() => expect(captureExceptionMock).toHaveBeenCalledWith(boom));
  });

  it("does not load the SDK outside production", async () => {
    process.env.NODE_ENV = "development";
    await loadConfig();

    window.dispatchEvent(new Event("load"));
    await vi.advanceTimersByTimeAsync(5_000);
    expect(initMock).not.toHaveBeenCalled();
  });
});
