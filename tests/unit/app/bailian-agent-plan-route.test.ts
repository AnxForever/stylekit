import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/ai/agent-plan/route";

const FAKE_API_KEY = "test-key";
const URL = "http://localhost/api/ai/agent-plan";
const snapshot = [
  {
    ref: "Filter by status",
    component: "select",
    label: "Status",
    value: "All",
    actions: ["setValue", "clear"],
  },
];
const replayBody = { goal: "show suspended users", snapshot, mode: "replay" };
const liveBody = { ...replayBody, mode: "live" };
let clientIndex = 0;
let trustedIp: string;

function request(headers: Record<string, string> = {}) {
  return new Request(URL, { headers: { "x-real-ip": trustedIp, ...headers } });
}

function post(body: unknown, headers: Record<string, string> = {}) {
  return POST(new Request(URL, {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": "application/json", "x-real-ip": trustedIp, ...headers },
  }));
}

function mockPlan(steps = [{ ref: "Filter by status", action: "setValue", args: ["Suspended"] }]) {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({
    choices: [{ message: { content: JSON.stringify({ steps }) } }],
  }), { status: 200, headers: { "content-type": "application/json" } }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => {
  clientIndex += 1;
  trustedIp = `192.0.2.${clientIndex}`;
  vi.stubEnv("STYLE_ADVISOR_PROVIDER", "dashscope");
  vi.stubEnv("DASHSCOPE_API_KEY", undefined);
  vi.stubEnv("TRUSTED_CLIENT_IP_HEADER", "x-real-ip");
  vi.stubEnv("CSRF_TRUSTED_ORIGINS", "");
  vi.stubEnv("NEXT_PUBLIC_BASE_URL", "http://localhost");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("/api/ai/agent-plan", () => {
  it("exposes readiness only with a key and trusted IP, without revealing the key", async () => {
    vi.stubEnv("DASHSCOPE_API_KEY", FAKE_API_KEY);
    const response = await GET(request());
    expect(response.status).toBe(200);
    const payload = await response.json();
    expect(payload).toMatchObject({ provider: "dashscope", liveAvailable: true, replayAvailable: true });
    expect(payload.actions).toContain("setValue");
    expect(JSON.stringify(payload)).not.toContain(FAKE_API_KEY);
  });

  it("reports live mode as unavailable without a key", async () => {
    expect(await (await GET(request())).json()).toMatchObject({ liveAvailable: false });
  });

  it("does not infer readiness from untrusted forwarded headers", async () => {
    vi.stubEnv("DASHSCOPE_API_KEY", FAKE_API_KEY);
    vi.stubEnv("TRUSTED_CLIENT_IP_HEADER", undefined);
    expect(await (await GET(request({ "x-forwarded-for": "198.51.100.1" }))).json())
      .toMatchObject({ liveAvailable: false, replayAvailable: true });
  });

  it("requires the configured trusted header on the readiness request", async () => {
    vi.stubEnv("DASHSCOPE_API_KEY", FAKE_API_KEY);
    expect(await (await GET(request({ "x-real-ip": "", "x-forwarded-for": "198.51.100.1" }))).json())
      .toMatchObject({ liveAvailable: false });
  });

  it("returns deterministic replay without a key or trusted IP", async () => {
    vi.stubEnv("TRUSTED_CLIENT_IP_HEADER", undefined);
    const fetchMock = mockPlan();
    const response = await post(replayBody);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      source: "replay", model: "fixture",
      plan: { steps: [{ ref: "Filter by status", action: "setValue", args: ["Suspended"] }] },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("retains replay rate limiting separately from live requests", async () => {
    for (let index = 0; index < 20; index += 1) {
      expect((await post(replayBody)).status).toBe(200);
    }
    expect((await post(replayBody)).status).toBe(429);
    expect((await post(replayBody, { "x-real-ip": "198.51.100.21" })).status).toBe(200);
  });

  it("does not charge replay or invalid bodies against the 20 per 10 minute live quota", async () => {
    vi.stubEnv("DASHSCOPE_API_KEY", FAKE_API_KEY);
    const fetchMock = mockPlan();
    expect((await post(replayBody)).status).toBe(200);
    expect((await post({ ...liveBody, goal: "" })).status).toBe(400);
    for (let index = 0; index < 20; index += 1) {
      expect((await post(liveBody)).status).toBe(200);
    }
    const limited = await post(liveBody);
    expect(limited.status).toBe(429);
    expect(limited.headers.get("x-ratelimit-limit")).toBe("20");
    expect(limited.headers.get("retry-after")).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(20);
    expect((await post(replayBody)).status).toBe(200);
    expect((await post(liveBody, { "x-real-ip": "198.51.100.20" })).status).toBe(200);
    vi.useFakeTimers();
    vi.setSystemTime(Date.now() + 10 * 60 * 1000 + 1);
    expect((await post(liveBody)).status).toBe(200);
  });

  it.each([undefined, "", "x-real-ip"])("fails closed for unknown live IP with configuration %s", async (header) => {
    vi.stubEnv("DASHSCOPE_API_KEY", FAKE_API_KEY);
    vi.stubEnv("TRUSTED_CLIENT_IP_HEADER", header);
    const fetchMock = mockPlan();
    const response = await post(liveBody, { "x-real-ip": "", "x-forwarded-for": "198.51.100.1" });
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({ code: "CONFIGURATION_ERROR" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("retains origin, body-size and JSON limits for replay", async () => {
    expect((await post(replayBody, { origin: "https://untrusted.example" })).status).toBe(403);
    expect((await post({ ...replayBody, goal: "x".repeat(65 * 1024) })).status).toBe(413);
    expect((await POST(new Request(URL, {
      method: "POST", headers: { "content-type": "application/json" }, body: "{",
    }))).status).toBe(400);
  });

  it("refuses a plan that names a component the page did not report", async () => {
    const response = await post({
      ...replayBody,
      snapshot: [{ ref: "Notify on change", component: "switch", checked: false, actions: ["setChecked"] }],
    });
    expect(response.status).toBe(422);
    await expect(response.json()).resolves.toMatchObject({ code: "INVALID_MODEL_OUTPUT" });
  });

  it("refuses replay values outside snapshot options", async () => {
    const response = await post({ ...replayBody, snapshot: [{ ...snapshot[0], options: ["All", "Active"] }] });
    expect(response.status).toBe(422);
  });

  it("rejects extra request fields", async () => {
    expect((await post({ ...replayBody, allow: ["*"] })).status).toBe(400);
  });

  it("rejects a snapshot without component actions", async () => {
    expect((await post({ ...replayBody, snapshot: [{ ref: "Filter by status", component: "select" }] })).status).toBe(400);
  });

  it("returns a clear configuration response for live mode without a key", async () => {
    const response = await post(liveBody);
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({ error: expect.stringContaining("DASHSCOPE_API_KEY") });
  });

  it("rejects an invalid later model step instead of returning an executable prefix", async () => {
    vi.stubEnv("DASHSCOPE_API_KEY", FAKE_API_KEY);
    const fetchMock = mockPlan([
      { ref: "Filter by status", action: "setValue", args: ["Suspended"] },
      { ref: "Filter by status", action: "clear", args: ["unexpected"] },
    ]);
    const response = await post(liveBody);
    expect(response.status).toBe(422);
    const payload = await response.json();
    expect(payload).toMatchObject({ code: "INVALID_MODEL_OUTPUT", error: expect.stringContaining("第 2 步") });
    expect(payload).not.toHaveProperty("plan");
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
