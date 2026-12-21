// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const {
  initMock,
  captureExceptionMock,
  captureMessageMock,
  captureRouterTransitionStartMock,
} = vi.hoisted(() => ({
  initMock: vi.fn(),
  captureExceptionMock: vi.fn(),
  captureMessageMock: vi.fn(),
  captureRouterTransitionStartMock: vi.fn(),
}));

vi.mock("@sentry/nextjs", () => ({
  init: initMock,
  captureException: captureExceptionMock,
  captureMessage: captureMessageMock,
  captureRouterTransitionStart: captureRouterTransitionStartMock,
}));

// The bootstrap module has import-time side effects keyed on NODE_ENV, so each
// case re-evaluates it under a fresh module registry.
async function loadConfig() {
  vi.resetModules();
  return import("../../../instrumentation-client");
}

describe("sentry client bootstrap", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    initMock.mockReset();
    captureExceptionMock.mockReset();
    captureMessageMock.mockReset();
    captureRouterTransitionStartMock.mockReset();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://example@sentry.test/1");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("initialises after load, not during module evaluation", async () => {
    await loadConfig();
    expect(initMock).not.toHaveBeenCalled();

    window.dispatchEvent(new Event("load"));
    await vi.advanceTimersByTimeAsync(3_000);
    await vi.waitFor(() => expect(initMock).toHaveBeenCalledTimes(1));
  });

  it("captures navigations after the lazy SDK bootstrap", async () => {
    const { onRouterTransitionStart } = await loadConfig();

    window.dispatchEvent(new Event("load"));
    await vi.advanceTimersByTimeAsync(3_000);
    await vi.waitFor(() => expect(initMock).toHaveBeenCalledTimes(1));

    onRouterTransitionStart("/en/styles", "push");

    expect(captureRouterTransitionStartMock).toHaveBeenCalledWith("/en/styles", "push");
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
    vi.stubEnv("NODE_ENV", "development");
    await loadConfig();

    window.dispatchEvent(new Event("load"));
    await vi.advanceTimersByTimeAsync(5_000);
    expect(initMock).not.toHaveBeenCalled();
  });
});
